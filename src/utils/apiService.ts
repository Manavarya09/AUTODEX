import { Car } from '../context/GameContext';
import { mockCarIdentificationResponse } from './mockData';
// Interface for API responses
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
// Car recognition API options
type ApiProvider = 'google' | 'huggingface' | 'mock';
// Configuration for API services
// Note: To use real APIs, you would need to set these API keys
// For now, the app will use mock data by default
const API_CONFIG = {
  google: {
    url: 'https://vision.googleapis.com/v1/images:annotate',
    apiKey: '' // Set your Google Cloud Vision API key here
  },
  huggingface: {
    url: 'https://api-inference.huggingface.co/models/nateraw/vit-age-classifier',
    apiKey: '' // Set your HuggingFace API key here
  }
};
// Check if we're online
const isOnline = (): boolean => {
  return navigator.onLine;
};
// Check if API keys are configured
const isApiConfigured = (provider: ApiProvider): boolean => {
  if (provider === 'mock') return true;
  return !!API_CONFIG[provider]?.apiKey;
};
// Get preferred API provider based on configuration
const getPreferredProvider = (): ApiProvider => {
  if (isApiConfigured('google')) return 'google';
  if (isApiConfigured('huggingface')) return 'huggingface';
  return 'mock';
};
// Convert image to base64
const imageToBase64 = async (imageFile: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(imageFile);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};
// Google Cloud Vision API implementation
const recognizeCarWithGoogle = async (imageBase64: string): Promise<ApiResponse<Car>> => {
  try {
    // Remove the data:image/jpeg;base64, part
    const base64 = imageBase64.split(',')[1];
    const response = await fetch(`${API_CONFIG.google.url}?key=${API_CONFIG.google.apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        requests: [{
          image: {
            content: base64
          },
          features: [{
            type: 'OBJECT_LOCALIZATION',
            maxResults: 10
          }, {
            type: 'LABEL_DETECTION',
            maxResults: 10
          }]
        }]
      })
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error?.message || 'Error calling Google Vision API');
    }
    // Process the response to extract car details
    // This is a simplified example - in a real app, you'd do more sophisticated processing
    const carLabels = data.responses[0].labelAnnotations.filter((label: any) => label.description.toLowerCase().includes('car') || label.description.toLowerCase().includes('vehicle'));
    if (carLabels.length === 0) {
      return {
        success: false,
        error: 'No car detected in the image'
      };
    }
    // Get highest scoring car label
    const carLabel = carLabels[0];
    // Extract potential make/model from other labels
    const otherLabels = data.responses[0].labelAnnotations;
    const carMakes = ['toyota', 'honda', 'ford', 'bmw', 'mercedes', 'audi', 'tesla', 'chevrolet', 'porsche', 'lamborghini'];
    let detectedMake = '';
    let detectedModel = '';
    // Try to find car make
    for (const label of otherLabels) {
      const labelText = label.description.toLowerCase();
      const foundMake = carMakes.find(make => labelText.includes(make));
      if (foundMake) {
        detectedMake = foundMake.charAt(0).toUpperCase() + foundMake.slice(1);
        break;
      }
    }
    // If we couldn't detect a make, use a default
    if (!detectedMake) {
      detectedMake = 'Unknown Car';
    }
    // Determine rarity based on confidence score
    let rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
    const confidence = carLabel.score;
    if (confidence > 0.95) rarity = 'legendary';else if (confidence > 0.9) rarity = 'epic';else if (confidence > 0.8) rarity = 'rare';else if (confidence > 0.7) rarity = 'uncommon';else rarity = 'common';
    // Mock the rest of the car details
    const id = Math.random().toString(36).substr(2, 9);
    const currentYear = new Date().getFullYear();
    // Get user's location
    const position = await getCurrentPosition();
    const car: Car = {
      id,
      make: detectedMake,
      model: detectedModel || 'Model',
      year: Math.floor(Math.random() * 10) + (currentYear - 10),
      rarity,
      image: imageBase64,
      captureDate: new Date(),
      captureLocation: {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        address: 'Current Location' // In a real app, you would use reverse geocoding
      },
      spotCount: 1,
      favorite: false
    };
    return {
      success: true,
      data: car
    };
  } catch (error) {
    console.error('Error in Google Vision API:', error);
    return {
      success: false,
      error: 'Failed to process image with Google Vision API'
    };
  }
};
// HuggingFace API implementation
const recognizeCarWithHuggingFace = async (imageBase64: string): Promise<ApiResponse<Car>> => {
  try {
    // Remove the data:image/jpeg;base64, part if present
    const base64 = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
    const response = await fetch(API_CONFIG.huggingface.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${API_CONFIG.huggingface.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        inputs: imageBase64
      })
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Error calling HuggingFace API');
    }
    const data = await response.json();
    // Process the response to extract car details
    // This is a simplified example - in a real app, you'd use a car classification model
    // For now, we'll generate some random car data based on the confidence scores
    // Get the highest confidence classification
    const highestConfidence = data.sort((a: any, b: any) => b.score - a.score)[0];
    // Mock car makes and models
    const carMakes = ['Toyota', 'Honda', 'Ford', 'BMW', 'Mercedes', 'Audi', 'Tesla', 'Chevrolet', 'Porsche', 'Lamborghini'];
    const carModels = ['Sedan', 'SUV', 'Coupe', 'Truck', 'Convertible'];
    // Determine rarity based on confidence score
    let rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
    const confidence = highestConfidence.score;
    if (confidence > 0.95) rarity = 'legendary';else if (confidence > 0.9) rarity = 'epic';else if (confidence > 0.8) rarity = 'rare';else if (confidence > 0.7) rarity = 'uncommon';else rarity = 'common';
    // Generate a random car
    const randomMake = carMakes[Math.floor(Math.random() * carMakes.length)];
    const randomModel = carModels[Math.floor(Math.random() * carModels.length)];
    const id = Math.random().toString(36).substr(2, 9);
    const currentYear = new Date().getFullYear();
    // Get user's location
    const position = await getCurrentPosition();
    const car: Car = {
      id,
      make: randomMake,
      model: randomModel,
      year: Math.floor(Math.random() * 10) + (currentYear - 10),
      rarity,
      image: imageBase64,
      captureDate: new Date(),
      captureLocation: {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        address: 'Current Location' // In a real app, you would use reverse geocoding
      },
      spotCount: 1,
      favorite: false
    };
    return {
      success: true,
      data: car
    };
  } catch (error) {
    console.error('Error in HuggingFace API:', error);
    return {
      success: false,
      error: 'Failed to process image with HuggingFace API'
    };
  }
};
// Mock API implementation (fallback)
const recognizeCarWithMock = async (imageBase64: string): Promise<ApiResponse<Car>> => {
  try {
    // Add a delay to simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    // Use the mock data function
    const mockCar = mockCarIdentificationResponse(imageBase64);
    // Add favorite property
    const carWithFavorite = {
      ...mockCar,
      favorite: false
    };
    return {
      success: true,
      data: carWithFavorite
    };
  } catch (error) {
    console.error('Error in mock car recognition:', error);
    return {
      success: false,
      error: 'Failed to process image with mock API'
    };
  }
};
// Get current position with geolocation API
const getCurrentPosition = (): Promise<GeolocationPosition> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
};
// Main car recognition function
export const recognizeCar = async (imageFile: File): Promise<ApiResponse<Car>> => {
  try {
    // Convert image to base64
    const imageBase64 = await imageToBase64(imageFile);
    // Check if we're online
    if (!isOnline()) {
      console.log('Offline mode: using mock API');
      return recognizeCarWithMock(imageBase64);
    }
    // Get preferred API provider
    const provider = getPreferredProvider();
    console.log(`Using ${provider} API for car recognition`);
    // Call the appropriate API
    switch (provider) {
      case 'google':
        return recognizeCarWithGoogle(imageBase64);
      case 'huggingface':
        return recognizeCarWithHuggingFace(imageBase64);
      case 'mock':
      default:
        return recognizeCarWithMock(imageBase64);
    }
  } catch (error) {
    console.error('Error in car recognition:', error);
    return {
      success: false,
      error: 'Failed to process image'
    };
  }
};
// Get random hotspots near a location
export const getRandomHotspots = async (lat: number, lng: number, count: number = 5) => {
  // In a real app, you would call an API to get hotspots
  // For this demo, we'll generate random hotspots around the given location
  // Add a delay to simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  const hotspots = [];
  const rarities = ['common', 'uncommon', 'rare', 'epic', 'legendary'];
  const carTypes = ['luxury', 'sports', 'family', 'vintage', 'electric', 'exotic'];
  for (let i = 0; i < count; i++) {
    // Generate random offset (roughly within 2km)
    const latOffset = (Math.random() - 0.5) * 0.02;
    const lngOffset = (Math.random() - 0.5) * 0.02;
    // Random rarity with weighted distribution
    const rarityIndex = Math.floor(Math.pow(Math.random(), 2) * rarities.length);
    const rarity = rarities[rarityIndex] as 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
    // Random car types (1-3)
    const numTypes = Math.floor(Math.random() * 3) + 1;
    const shuffledTypes = [...carTypes].sort(() => 0.5 - Math.random());
    const selectedTypes = shuffledTypes.slice(0, numTypes);
    // Random expiration time (30min - 3 hours from now)
    const expiresInMinutes = Math.floor(Math.random() * 150) + 30;
    const expiresAt = new Date(Date.now() + expiresInMinutes * 60 * 1000);
    hotspots.push({
      id: `hotspot-${i}-${Date.now()}`,
      name: generateHotspotName(selectedTypes[0], rarity),
      location: {
        lat: lat + latOffset,
        lng: lng + lngOffset
      },
      carTypes: selectedTypes,
      expiresAt,
      rarity
    });
  }
  return hotspots;
};
// Generate a random hotspot name
const generateHotspotName = (carType: string, rarity: string) => {
  const locations = ['Dealership', 'Parking Lot', 'Car Meet', 'Showroom', 'Auto Shop', 'Garage', 'Highway', 'Plaza'];
  const adjectives = {
    common: ['Local', 'Neighborhood', 'Regular'],
    uncommon: ['Popular', 'Busy', 'Active'],
    rare: ['Premium', 'Exclusive', 'Select'],
    epic: ['Elite', 'Luxury', 'VIP'],
    legendary: ['Ultimate', 'Legendary', 'Mythic']
  };
  const randomLocation = locations[Math.floor(Math.random() * locations.length)];
  const rarityAdjectives = adjectives[rarity as keyof typeof adjectives] || adjectives.common;
  const randomAdjective = rarityAdjectives[Math.floor(Math.random() * rarityAdjectives.length)];
  return `${randomAdjective} ${carType.charAt(0).toUpperCase() + carType.slice(1)} ${randomLocation}`;
};
// Generate daily and weekly quests
// Types local to this module to avoid runtime circular deps
export type QuestType = 'daily' | 'weekly'
export interface GeneratedQuest {
  id: string
  title: string
  description: string
  reward: number
  type: QuestType
  target: {
    make?: string
    type?: string
    rarity?: string
    count: number
  }
  progress: number
  completed: boolean
  expiresAt: Date
}

export const generateQuests = (): GeneratedQuest[] => {
  const carMakes = ['German', 'Japanese', 'American', 'Italian', 'British', 'Korean']
  const carTypes = ['SUV', 'Sedan', 'Sports Car', 'Truck', 'Electric Car', 'Vintage Car']
  const rarities = ['common', 'uncommon', 'rare', 'epic', 'legendary']

  // Daily quests (3)
  const dailyQuests: GeneratedQuest[] = []
  for (let i = 0; i < 3; i++) {
    const questType = Math.random() > 0.5 ? 'make' : 'type'
    const isRarityQuest = Math.random() > 0.7
    let title: string, description: string, target: GeneratedQuest['target']
    if (isRarityQuest) {
      // Rarity-based quest
      const rarityIndex = Math.min(2, Math.floor(Math.random() * rarities.length))
      const rarity = rarities[rarityIndex]
      const count = rarityIndex === 0 ? 3 : rarityIndex === 1 ? 2 : 1
      title = `${rarity.charAt(0).toUpperCase() + rarity.slice(1)} Hunter`
      description = `Find and capture ${count} ${rarity} car${count > 1 ? 's' : ''}`
      target = {
        rarity,
        count,
      }
    } else if (questType === 'make') {
      // Make-based quest
      const make = carMakes[Math.floor(Math.random() * carMakes.length)]
      title = `${make} Spotter`
      description = `Find and capture a ${make} car`
      target = {
        make,
        count: 1,
      }
    } else {
      // Type-based quest
      const type = carTypes[Math.floor(Math.random() * carTypes.length)]
      title = `${type} Enthusiast`
      description = `Find and capture a ${type}`
      target = {
        type,
        count: 1,
      }
    }
    dailyQuests.push({
      id: `daily-${i}-${Date.now()}`,
      title,
      description,
      reward: 50 + (isRarityQuest ? rarities.indexOf(target.rarity as string) * 25 : 0),
      type: 'daily',
      target,
      progress: 0,
      completed: false,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    })
  }

  // Weekly quests (2)
  const weeklyQuests: GeneratedQuest[] = []
  for (let i = 0; i < 2; i++) {
    const isRarityQuest = Math.random() > 0.3
    let title: string, description: string, target: GeneratedQuest['target']
    if (isRarityQuest) {
      // Rarity-based quest
      const rarityIndex = Math.min(3, Math.floor(Math.random() * rarities.length))
      const rarity = rarities[rarityIndex]
      const count = 5 - rarityIndex // Higher rarity = lower count
      title = `Weekly ${rarity.charAt(0).toUpperCase() + rarity.slice(1)} Challenge`
      description = `Capture ${count} ${rarity} or higher rarity cars this week`
      target = {
        rarity,
        count,
      }
    } else {
      // Mixed quest
      const make = carMakes[Math.floor(Math.random() * carMakes.length)]
      const count = 3
      title = `${make} Collection`
      description = `Capture ${count} different ${make} cars this week`
      target = {
        make,
        count,
      }
    }
    weeklyQuests.push({
      id: `weekly-${i}-${Date.now()}`,
      title,
      description,
      reward: 150 + (isRarityQuest ? rarities.indexOf(target.rarity as string) * 50 : 0),
      type: 'weekly',
      target,
      progress: 0,
      completed: false,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    })
  }
  return [...dailyQuests, ...weeklyQuests]
}
