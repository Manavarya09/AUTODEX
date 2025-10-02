import { Car, Hotspot, LeaderboardEntry, Trade, Event, Achievement, CarClub } from '../context/GameContext';
// Mock car data
export const mockCars: Car[] = [{
  id: '1',
  make: 'Tesla',
  model: 'Model S',
  year: 2021,
  rarity: 'rare',
  image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399',
  captureDate: new Date(2023, 5, 15),
  captureLocation: {
    lat: 37.7749,
    lng: -122.4194,
    address: 'San Francisco, CA'
  },
  spotCount: 3
}, {
  id: '2',
  make: 'Porsche',
  model: '911',
  year: 2022,
  rarity: 'epic',
  image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333',
  captureDate: new Date(2023, 6, 20),
  captureLocation: {
    lat: 34.0522,
    lng: -118.2437,
    address: 'Los Angeles, CA'
  },
  spotCount: 1
}, {
  id: '3',
  make: 'Toyota',
  model: 'Corolla',
  year: 2020,
  rarity: 'common',
  image: 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a',
  captureDate: new Date(2023, 7, 10),
  captureLocation: {
    lat: 40.7128,
    lng: -74.006,
    address: 'New York, NY'
  },
  spotCount: 8
}, {
  id: '4',
  make: 'Lamborghini',
  model: 'Aventador',
  year: 2021,
  rarity: 'legendary',
  image: 'https://images.unsplash.com/photo-1612825173281-9a193378527e',
  captureDate: new Date(2023, 8, 5),
  captureLocation: {
    lat: 25.7617,
    lng: -80.1918,
    address: 'Miami, FL'
  },
  spotCount: 1
}, {
  id: '5',
  make: 'Honda',
  model: 'Civic',
  year: 2022,
  rarity: 'common',
  image: 'https://images.unsplash.com/photo-1590510696098-507dc9830ab3',
  captureDate: new Date(2023, 9, 12),
  captureLocation: {
    lat: 41.8781,
    lng: -87.6298,
    address: 'Chicago, IL'
  },
  spotCount: 12
},
// Add a holographic car for showcase
{
  id: '6',
  make: 'Ferrari',
  model: 'LaFerrari',
  year: 2023,
  rarity: 'holographic',
  image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae',
  captureDate: new Date(2023, 10, 5),
  captureLocation: {
    lat: 38.9072,
    lng: -77.0369,
    address: 'Washington, DC'
  },
  spotCount: 1,
  serialNumber: '#42/1000',
  isEvolved: true,
  duplicateCount: 0,
  evolutionProgress: 100,
  evolutionThreshold: 100,
  stats: {
    speed: 98,
    power: 95,
    handling: 90,
    popularity: 99,
    collectibility: 100
  },
  specialAbilities: ['Nitro Boost', 'Perfect Launch', 'Aerodynamic', 'Top Speed']
},
// Add more cars
{
  id: '7',
  make: 'McLaren',
  model: '720S',
  year: 2022,
  rarity: 'legendary',
  image: 'https://images.unsplash.com/photo-1621365857740-84b5f582b2f9',
  captureDate: new Date(2023, 10, 8),
  captureLocation: {
    lat: 34.0522,
    lng: -118.2437,
    address: 'Los Angeles, CA'
  },
  spotCount: 1,
  serialNumber: '#103/1000',
  stats: {
    speed: 96,
    power: 92,
    handling: 95,
    popularity: 90,
    collectibility: 93
  },
  specialAbilities: ['Aerodynamic', 'Quick Acceleration', 'Perfect Launch']
}, {
  id: '8',
  make: 'Audi',
  model: 'R8',
  year: 2023,
  rarity: 'epic',
  image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a',
  captureDate: new Date(2023, 10, 10),
  captureLocation: {
    lat: 52.52,
    lng: 13.405,
    address: 'Berlin, Germany'
  },
  spotCount: 2,
  stats: {
    speed: 88,
    power: 85,
    handling: 90,
    popularity: 82,
    collectibility: 80
  },
  specialAbilities: ['Drift Master', 'Quick Acceleration']
}, {
  id: '9',
  make: 'BMW',
  model: 'M4',
  year: 2023,
  rarity: 'rare',
  image: 'https://images.unsplash.com/photo-1607853554439-0069ec0f29b6',
  captureDate: new Date(2023, 10, 15),
  captureLocation: {
    lat: 48.8566,
    lng: 2.3522,
    address: 'Paris, France'
  },
  spotCount: 3,
  stats: {
    speed: 75,
    power: 78,
    handling: 82,
    popularity: 70,
    collectibility: 65
  },
  specialAbilities: ['Drift Master']
}, {
  id: '10',
  make: 'Ford',
  model: 'Mustang GT',
  year: 2022,
  rarity: 'uncommon',
  image: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd',
  captureDate: new Date(2023, 10, 18),
  captureLocation: {
    lat: 29.7604,
    lng: -95.3698,
    address: 'Houston, TX'
  },
  spotCount: 5,
  stats: {
    speed: 65,
    power: 70,
    handling: 60,
    popularity: 75,
    collectibility: 55
  }
}, {
  id: '11',
  make: 'Chevrolet',
  model: 'Corvette C8',
  year: 2022,
  rarity: 'epic',
  image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d',
  captureDate: new Date(2023, 10, 20),
  captureLocation: {
    lat: 33.749,
    lng: -84.388,
    address: 'Atlanta, GA'
  },
  spotCount: 2,
  stats: {
    speed: 85,
    power: 82,
    handling: 80,
    popularity: 78,
    collectibility: 75
  },
  specialAbilities: ['Top Speed', 'Quick Acceleration']
}, {
  id: '12',
  make: 'Bugatti',
  model: 'Chiron',
  year: 2023,
  rarity: 'holographic',
  image: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938',
  captureDate: new Date(2023, 10, 25),
  captureLocation: {
    lat: 48.8566,
    lng: 2.3522,
    address: 'Paris, France'
  },
  spotCount: 1,
  serialNumber: '#8/100',
  isEvolved: true,
  duplicateCount: 0,
  evolutionProgress: 100,
  evolutionThreshold: 100,
  stats: {
    speed: 100,
    power: 100,
    handling: 92,
    popularity: 95,
    collectibility: 100
  },
  specialAbilities: ['Nitro Boost', 'Top Speed', 'Quick Acceleration', 'Aerodynamic']
}, {
  id: '13',
  make: 'Nissan',
  model: 'GT-R',
  year: 2021,
  rarity: 'rare',
  image: 'https://images.unsplash.com/photo-1595527137281-b3193866193b',
  captureDate: new Date(2023, 11, 1),
  captureLocation: {
    lat: 35.6762,
    lng: 139.6503,
    address: 'Tokyo, Japan'
  },
  spotCount: 4,
  stats: {
    speed: 78,
    power: 80,
    handling: 75,
    popularity: 85,
    collectibility: 70
  },
  specialAbilities: ['Quick Acceleration']
}, {
  id: '14',
  make: 'Aston Martin',
  model: 'Vantage',
  year: 2023,
  rarity: 'epic',
  image: 'https://images.unsplash.com/photo-1626083273003-36db3f3555d6',
  captureDate: new Date(2023, 11, 5),
  captureLocation: {
    lat: 51.5074,
    lng: -0.1278,
    address: 'London, UK'
  },
  spotCount: 2,
  stats: {
    speed: 82,
    power: 80,
    handling: 85,
    popularity: 88,
    collectibility: 85
  },
  specialAbilities: ['Perfect Launch', 'Aerodynamic']
}, {
  id: '15',
  make: 'Rolls-Royce',
  model: 'Phantom',
  year: 2023,
  rarity: 'legendary',
  image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4',
  captureDate: new Date(2023, 11, 10),
  captureLocation: {
    lat: 25.2048,
    lng: 55.2708,
    address: 'Dubai, UAE'
  },
  spotCount: 1,
  serialNumber: '#54/1000',
  stats: {
    speed: 75,
    power: 80,
    handling: 70,
    popularity: 95,
    collectibility: 98
  },
  specialAbilities: ['Luxury Comfort', 'Status Symbol', 'Prestigious']
}];
// Mock hotspot data
export const mockHotspots: Hotspot[] = [{
  id: '1',
  name: 'Downtown Dealership Row',
  location: {
    lat: 37.7749,
    lng: -122.4194
  },
  carTypes: ['luxury', 'sports'],
  expiresAt: new Date(Date.now() + 3600000),
  // 1 hour from now
  rarity: 'epic',
  isSpecialLandmark: true,
  rarityBoost: 15
}, {
  id: '2',
  name: 'Mall Parking',
  location: {
    lat: 37.7849,
    lng: -122.4294
  },
  carTypes: ['common', 'family'],
  expiresAt: new Date(Date.now() + 7200000),
  // 2 hours from now
  rarity: 'common',
  isSpecialLandmark: false
}, {
  id: '3',
  name: 'Exotic Car Meet',
  location: {
    lat: 37.7649,
    lng: -122.4094
  },
  carTypes: ['exotic', 'luxury'],
  expiresAt: new Date(Date.now() + 5400000),
  // 1.5 hours from now
  rarity: 'legendary',
  isSpecialLandmark: true,
  rarityBoost: 25,
  eventId: 'event-1'
}];
// Mock leaderboard data
export const mockLeaderboard: LeaderboardEntry[] = [{
  id: '1',
  username: 'CarMaster99',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  level: 15,
  carCount: 87,
  legendaryCount: 5,
  score: 12500,
  battleWins: 45,
  battleLosses: 12,
  carClubId: 'club-1'
}, {
  id: '2',
  username: 'SpeedHunter',
  avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  level: 12,
  carCount: 63,
  legendaryCount: 3,
  score: 9800,
  battleWins: 32,
  battleLosses: 18,
  carClubId: 'club-2'
}, {
  id: '3',
  username: 'RareCatcher',
  avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
  level: 10,
  carCount: 52,
  legendaryCount: 2,
  score: 7600,
  battleWins: 28,
  battleLosses: 14,
  carClubId: 'club-1'
}, {
  id: '4',
  username: 'AutoSpotter',
  avatar: 'https://randomuser.me/api/portraits/women/22.jpg',
  level: 8,
  carCount: 41,
  legendaryCount: 1,
  score: 5900,
  battleWins: 15,
  battleLosses: 10,
  carClubId: 'club-3'
}, {
  id: '5',
  username: 'CarmonKing',
  avatar: 'https://randomuser.me/api/portraits/men/11.jpg',
  level: 7,
  carCount: 35,
  legendaryCount: 1,
  score: 4800,
  battleWins: 12,
  battleLosses: 8,
  carClubId: 'club-2'
}];
// Mock trade data
export const mockTrades: Trade[] = [{
  id: '1',
  senderId: '2',
  senderUsername: 'SpeedHunter',
  senderAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  receiverId: '1',
  receiverUsername: 'CarMaster99',
  receiverAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  offerCar: mockCars[1],
  // Porsche 911
  requestCar: mockCars[3],
  // Lamborghini Aventador
  status: 'pending',
  createdAt: new Date(2023, 9, 15)
}, {
  id: '2',
  senderId: '3',
  senderUsername: 'RareCatcher',
  senderAvatar: 'https://randomuser.me/api/portraits/men/67.jpg',
  receiverId: '1',
  receiverUsername: 'CarMaster99',
  receiverAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  offerCar: mockCars[0],
  // Tesla Model S
  requestCar: mockCars[2],
  // Toyota Corolla
  status: 'accepted',
  createdAt: new Date(2023, 9, 10)
}];
// New mock data for events
export const mockEvents: Event[] = [{
  id: 'event-1',
  title: 'Exotic Car Week',
  description: 'Rare and exotic cars are appearing all over the city! Capture as many as you can for special rewards.',
  startDate: new Date(Date.now() - 86400000),
  // Started yesterday
  endDate: new Date(Date.now() + 518400000),
  // Ends in 6 days
  type: 'weekly',
  rewards: {
    xp: 500,
    specialCars: [{
      id: 'special-1',
      make: 'Bugatti',
      model: 'Chiron',
      year: 2023,
      rarity: 'legendary',
      image: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938',
      captureDate: new Date(),
      captureLocation: {
        lat: 37.7749,
        lng: -122.4194,
        address: 'San Francisco, CA'
      },
      spotCount: 0,
      serialNumber: '#1/100',
      stats: {
        speed: 98,
        power: 99,
        handling: 92,
        popularity: 95,
        collectibility: 99
      }
    }]
  },
  isActive: true,
  image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a',
  participants: 1243
}, {
  id: 'event-2',
  title: 'San Francisco Hypercar Hunt',
  description: 'Legendary hypercars have been spotted around San Francisco landmarks. Find them before they disappear!',
  startDate: new Date(Date.now() + 172800000),
  // Starts in 2 days
  endDate: new Date(Date.now() + 604800000),
  // Ends in 7 days
  type: 'city',
  location: {
    city: 'San Francisco',
    lat: 37.7749,
    lng: -122.4194
  },
  rewards: {
    xp: 1000,
    specialCars: [{
      id: 'special-2',
      make: 'Koenigsegg',
      model: 'Jesko',
      year: 2023,
      rarity: 'legendary',
      image: 'https://images.unsplash.com/photo-1619019187211-afc122c56f87',
      captureDate: new Date(),
      captureLocation: {
        lat: 37.8199,
        lng: -122.4783,
        address: 'Golden Gate Bridge, San Francisco, CA'
      },
      spotCount: 0,
      serialNumber: '#7/50',
      stats: {
        speed: 100,
        power: 97,
        handling: 95,
        popularity: 90,
        collectibility: 98
      }
    }]
  },
  isActive: false,
  image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29',
  requiredLevel: 5
}, {
  id: 'event-3',
  title: 'Electric Revolution',
  description: 'Electric vehicles are the future! Collect electric cars to earn special rewards and help save the planet.',
  startDate: new Date(Date.now() + 259200000),
  // Starts in 3 days
  endDate: new Date(Date.now() + 864000000),
  // Ends in 10 days
  type: 'global',
  rewards: {
    xp: 750,
    specialCars: [{
      id: 'special-3',
      make: 'Rimac',
      model: 'Nevera',
      year: 2023,
      rarity: 'epic',
      image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a',
      captureDate: new Date(),
      captureLocation: {
        lat: 37.7749,
        lng: -122.4194,
        address: 'San Francisco, CA'
      },
      spotCount: 0,
      stats: {
        speed: 96,
        power: 98,
        handling: 90,
        popularity: 85,
        collectibility: 90
      }
    }]
  },
  isActive: false,
  image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399',
  participants: 0
}];
// Mock achievements data
export const mockAchievements: Achievement[] = [{
  id: 'achievement-1',
  title: 'Rookie Collector',
  description: 'Collect 5 cars of any type',
  image: 'https://images.unsplash.com/photo-1560009068-24da3facc5e2',
  requirement: {
    type: 'cars_collected',
    count: 5
  },
  reward: {
    xp: 100,
    badge: 'rookie_badge'
  },
  progress: 0,
  completed: false,
  badgeAnimation: 'pulse'
}, {
  id: 'achievement-2',
  title: 'Battle Champion',
  description: 'Win 10 car battles',
  image: 'https://images.unsplash.com/photo-1617503752587-97d2103a96ea',
  requirement: {
    type: 'battles_won',
    count: 10
  },
  reward: {
    xp: 250,
    badge: 'battle_badge'
  },
  progress: 0,
  completed: false,
  badgeAnimation: 'spin'
}, {
  id: 'achievement-3',
  title: 'Evolution Master',
  description: 'Evolve 3 cars to a higher rarity',
  image: 'https://images.unsplash.com/photo-1626289535731-ca57a4fb6e8f',
  requirement: {
    type: 'evolutions_completed',
    count: 3
  },
  reward: {
    xp: 300,
    badge: 'evolution_badge'
  },
  progress: 0,
  completed: false,
  badgeAnimation: 'sparkle'
}, {
  id: 'achievement-4',
  title: 'Legendary Hunter',
  description: 'Collect 2 legendary cars',
  image: 'https://images.unsplash.com/photo-1541348263662-e068662d82af',
  requirement: {
    type: 'legendary_cars',
    count: 2
  },
  reward: {
    xp: 500,
    badge: 'legendary_badge'
  },
  progress: 0,
  completed: false,
  badgeAnimation: 'glow'
}, {
  id: 'achievement-5',
  title: 'Event Enthusiast',
  description: 'Participate in 5 events',
  image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3',
  requirement: {
    type: 'events_participated',
    count: 5
  },
  reward: {
    xp: 200,
    badge: 'event_badge'
  },
  progress: 0,
  completed: false,
  badgeAnimation: 'bounce'
}];
// Mock car clubs data
export const mockCarClubs: CarClub[] = [{
  id: 'club-1',
  name: 'Speed Demons',
  description: 'We live for speed and rare supercars!',
  logo: 'https://images.unsplash.com/photo-1611566026373-c6c8da0ea861',
  members: [{
    userId: '1',
    username: 'CarMaster99',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    role: 'owner',
    joinedAt: new Date(2023, 1, 15)
  }, {
    userId: '3',
    username: 'RareCatcher',
    avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    role: 'admin',
    joinedAt: new Date(2023, 2, 10)
  }],
  level: 8,
  xp: 4500,
  specialties: ['Supercars', 'Exotic', 'Racing'],
  achievements: ['Most Legendary Cars', 'Highest Win Rate'],
  createdAt: new Date(2023, 1, 15)
}, {
  id: 'club-2',
  name: 'Vintage Enthusiasts',
  description: 'Appreciating the classics and vintage automobiles',
  logo: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf',
  members: [{
    userId: '2',
    username: 'SpeedHunter',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    role: 'owner',
    joinedAt: new Date(2023, 3, 5)
  }, {
    userId: '5',
    username: 'CarmonKing',
    avatar: 'https://randomuser.me/api/portraits/men/11.jpg',
    role: 'member',
    joinedAt: new Date(2023, 3, 20)
  }],
  level: 5,
  xp: 2200,
  specialties: ['Vintage', 'Classic', 'Restoration'],
  achievements: ['Most Vintage Cars', 'Best Collection'],
  createdAt: new Date(2023, 3, 5)
}, {
  id: 'club-3',
  name: 'Electric Future',
  description: 'Focused on electric vehicles and future mobility',
  logo: 'https://images.unsplash.com/photo-1617788138017-80ad40651399',
  members: [{
    userId: '4',
    username: 'AutoSpotter',
    avatar: 'https://randomuser.me/api/portraits/women/22.jpg',
    role: 'owner',
    joinedAt: new Date(2023, 4, 10)
  }],
  level: 3,
  xp: 1200,
  specialties: ['Electric', 'Hybrid', 'Tech'],
  achievements: ['Most Electric Cars'],
  createdAt: new Date(2023, 4, 10)
}];
// Mock API responses
export const mockCarIdentificationResponse = (imageUrl: string) => {
  // Simulate different car identifications based on random selection
  const carOptions = [{
    make: 'BMW',
    model: 'M3',
    year: 2023,
    rarity: 'epic' as const,
    image: 'https://images.unsplash.com/photo-1607853554439-0069ec0f29b6'
  }, {
    make: 'Ford',
    model: 'Mustang',
    year: 2022,
    rarity: 'rare' as const,
    image: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd'
  }, {
    make: 'Audi',
    model: 'R8',
    year: 2023,
    rarity: 'legendary' as const,
    image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a'
  }, {
    make: 'Honda',
    model: 'Accord',
    year: 2021,
    rarity: 'common' as const,
    image: 'https://images.unsplash.com/photo-1629897048514-3dd7414efc45'
  }, {
    make: 'Chevrolet',
    model: 'Corvette',
    year: 2022,
    rarity: 'epic' as const,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d'
  }, {
    make: 'Lamborghini',
    model: 'Huracan',
    year: 2023,
    rarity: 'legendary' as const,
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333'
  }, {
    make: 'Toyota',
    model: 'Supra',
    year: 2022,
    rarity: 'rare' as const,
    image: 'https://images.unsplash.com/photo-1626083273003-36db3f3555d6'
  }, {
    make: 'Mercedes-Benz',
    model: 'AMG GT',
    year: 2023,
    rarity: 'epic' as const,
    image: 'https://images.unsplash.com/photo-1617527421690-3a1458edfc1e'
  }, {
    make: 'Ferrari',
    model: '488',
    year: 2022,
    rarity: 'legendary' as const,
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae'
  }, {
    make: 'Nissan',
    model: 'GT-R',
    year: 2021,
    rarity: 'rare' as const,
    image: 'https://images.unsplash.com/photo-1595527137281-b3193866193b'
  }];
  const randomCar = carOptions[Math.floor(Math.random() * carOptions.length)];
  // Generate a unique ID
  const id = Math.random().toString(36).substr(2, 9);
  // Get user's "current" location (mock)
  const currentLocation = {
    lat: 37.7749 + (Math.random() * 0.02 - 0.01),
    lng: -122.4194 + (Math.random() * 0.02 - 0.01),
    address: 'Near San Francisco, CA'
  };
  // Generate car stats
  const stats = {
    speed: Math.floor(Math.random() * 50) + 50,
    power: Math.floor(Math.random() * 50) + 50,
    handling: Math.floor(Math.random() * 50) + 50,
    popularity: Math.floor(Math.random() * 50) + 50,
    collectibility: Math.floor(Math.random() * 50) + 50
  };
  // Generate serial number for legendary cars
  const serialNumber = randomCar.rarity === 'legendary' ? `#${Math.floor(Math.random() * 1000) + 1}/1000` : undefined;
  return {
    id,
    ...randomCar,
    captureDate: new Date(),
    captureLocation: currentLocation,
    spotCount: 1,
    stats,
    serialNumber,
    duplicateCount: 0,
    evolutionProgress: 0,
    evolutionThreshold: 100,
    isEvolved: false,
    capturedImage: imageUrl // Store the original captured image
  };
};
