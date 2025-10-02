import React, { useEffect, useState, createContext, useContext } from 'react';
import { mockCars, mockHotspots, mockLeaderboard, mockTrades, mockEvents, mockAchievements, mockCarClubs } from '../utils/mockData';
import { getRandomHotspots, generateQuests } from '../utils/apiService';
// Car interface with enhanced properties for evolution and battles
export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'holographic';
  image: string;
  captureDate: Date;
  captureLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  spotCount: number;
  favorite?: boolean;
  // New properties
  duplicateCount?: number;
  evolutionProgress?: number;
  evolutionThreshold?: number;
  isEvolved?: boolean;
  serialNumber?: string;
  stats?: {
    speed: number;
    power: number;
    handling: number;
    popularity: number;
    collectibility: number;
  };
  arModel?: string;
  specialAbilities?: string[];
}
export interface Hotspot {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
  };
  carTypes: string[];
  expiresAt: Date;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  // New properties
  isSpecialLandmark?: boolean;
  rarityBoost?: number;
  eventId?: string;
}
export interface LeaderboardEntry {
  id: string;
  username: string;
  avatar: string;
  level: number;
  carCount: number;
  legendaryCount: number;
  score: number;
  // New properties
  battleWins?: number;
  battleLosses?: number;
  carClubId?: string;
}
export interface Trade {
  id: string;
  senderId: string;
  senderUsername: string;
  senderAvatar: string;
  receiverId: string;
  receiverUsername: string;
  receiverAvatar: string;
  offerCar: Car;
  requestCar: Car;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
  rarityBalance?: number; // 0-100, 50 is balanced
}
interface Quest {
  id: string;
  title: string;
  description: string;
  reward: number;
  type: 'daily' | 'weekly';
  target: {
    make?: string;
    type?: string;
    rarity?: string;
    count: number;
  };
  progress: number;
  completed: boolean;
  expiresAt: Date;
}
// New interfaces for the enhanced features
export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  type: 'weekly' | 'special' | 'city' | 'global';
  rewards: {
    xp: number;
    specialCars?: Car[];
    items?: any[];
  };
  location?: {
    city: string;
    lat?: number;
    lng?: number;
  };
  isActive: boolean;
  image: string;
  participants?: number;
  requiredLevel?: number;
  isJoined?: boolean;
}
export interface Battle {
  id: string;
  player1Id: string;
  player2Id: string;
  player1Car: Car;
  player2Car: Car;
  winnerId: string | null;
  date: Date;
  stats: {
    player1Score: number;
    player2Score: number;
    rounds: {
      type: 'speed' | 'power' | 'handling' | 'popularity' | 'collectibility';
      player1Value: number;
      player2Value: number;
      winner: 'player1' | 'player2' | 'tie';
    }[];
  };
}
export interface Achievement {
  id: string;
  title: string;
  description: string;
  image: string;
  requirement: {
    type: 'cars_collected' | 'battles_won' | 'evolutions_completed' | 'events_participated' | 'special_locations_visited' | 'legendary_cars';
    count: number;
  };
  reward: {
    xp: number;
    badge?: string;
    item?: any;
  };
  progress: number;
  completed: boolean;
  unlockedAt?: Date;
  badgeAnimation?: string;
}
export interface CarClub {
  id: string;
  name: string;
  description: string;
  logo: string;
  members: {
    userId: string;
    username: string;
    avatar: string;
    role: 'owner' | 'admin' | 'member';
    joinedAt: Date;
  }[];
  level: number;
  xp: number;
  specialties: string[];
  achievements: string[];
  createdAt: Date;
}
interface GameContextType {
  cars: Car[];
  hotspots: Hotspot[];
  leaderboard: LeaderboardEntry[];
  trades: Trade[];
  quests: Quest[];
  // New state
  events: Event[];
  battles: Battle[];
  achievements: Achievement[];
  carClubs: CarClub[];
  userBattleStats: {
    wins: number;
    losses: number;
    winStreak: number;
    rating: number;
  };
  // Existing methods
  addCar: (car: Car) => void;
  removeCar: (id: string) => void;
  getCar: (id: string) => Car | undefined;
  toggleFavorite: (id: string) => void;
  createTrade: (trade: Omit<Trade, 'id' | 'createdAt' | 'status' | 'rarityBalance'>) => void;
  acceptTrade: (id: string) => void;
  rejectTrade: (id: string) => void;
  completeQuest: (id: string) => void;
  refreshHotspots: () => Promise<void>;
  refreshQuests: () => void;
  isCapturing: boolean;
  setIsCapturing: (isCapturing: boolean) => void;
  capturedCar: Car | null;
  setCapturedCar: (car: Car | null) => void;
  // New methods
  evolveCar: (carId: string) => Promise<Car | null>;
  startBattle: (playerCarId: string, opponentId?: string) => Promise<Battle | null>;
  joinEvent: (eventId: string) => Promise<boolean>;
  completeAchievement: (id: string) => void;
  joinCarClub: (clubId: string) => Promise<boolean>;
  createCarClub: (club: Omit<CarClub, 'id' | 'level' | 'xp' | 'createdAt'>) => Promise<CarClub | null>;
  getActiveEvents: () => Event[];
  getCarsByRarity: (rarity: Car['rarity']) => Car[];
  getEvolutionCandidates: () => Car[];
  getBattleHistory: () => Battle[];
  getAchievementProgress: () => Achievement[];
  checkForEvolution: (carId: string) => boolean;
  getSerializedLegendaryCars: () => Car[];
}
const GameContext = createContext<GameContextType | undefined>(undefined);
// Add favorite property to mock cars and enhance with new properties
const enhancedMockCars = mockCars.map(car => ({
  ...car,
  favorite: false,
  duplicateCount: Math.floor(Math.random() * 3),
  evolutionProgress: Math.floor(Math.random() * 100),
  evolutionThreshold: 100,
  isEvolved: false,
  serialNumber: car.rarity === 'legendary' ? `#${Math.floor(Math.random() * 1000) + 1}/1000` : undefined,
  stats: {
    speed: Math.floor(Math.random() * 100) + 1,
    power: Math.floor(Math.random() * 100) + 1,
    handling: Math.floor(Math.random() * 100) + 1,
    popularity: Math.floor(Math.random() * 100) + 1,
    collectibility: Math.floor(Math.random() * 100) + 1
  },
  specialAbilities: car.rarity === 'legendary' || car.rarity === 'epic' ? ['Nitro Boost', 'Drift Master'].slice(0, Math.floor(Math.random() * 2) + 1) : undefined
}));
export const GameProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const [cars, setCars] = useState<Car[]>(enhancedMockCars);
  const [hotspots, setHotspots] = useState<Hotspot[]>(mockHotspots);
  const [leaderboard] = useState<LeaderboardEntry[]>(mockLeaderboard);
  const [trades, setTrades] = useState<Trade[]>(mockTrades);
  const [quests, setQuests] = useState<Quest[]>([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedCar, setCapturedCar] = useState<Car | null>(null);
  // New state for enhanced features
  const [events, setEvents] = useState<Event[]>(mockEvents || []);
  const [battles, setBattles] = useState<Battle[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>(mockAchievements || []);
  const [carClubs, setCarClubs] = useState<CarClub[]>(mockCarClubs || []);
  const [userBattleStats, setUserBattleStats] = useState({
    wins: 0,
    losses: 0,
    winStreak: 0,
    rating: 1000
  });
  // Initialize quests on first load
  useEffect(() => {
    if (quests.length === 0) {
      refreshQuests();
    }
  }, []);
  // Calculate rarity points for a car
  const calculateRarityPoints = (car: Car): number => {
    const rarityPoints = {
      common: 1,
      uncommon: 2,
      rare: 5,
      epic: 10,
      legendary: 25,
      holographic: 50
    };
    return rarityPoints[car.rarity];
  };
  const addCar = (car: Car) => {
    // Check if this is a duplicate car (same make, model, and year)
    const existingCarIndex = cars.findIndex(c => c.make === car.make && c.model === car.model && c.year === car.year);
    if (existingCarIndex >= 0) {
      // This is a duplicate, increment the duplicate count
      setCars(prevCars => {
        const updatedCars = [...prevCars];
        const existingCar = updatedCars[existingCarIndex];
        updatedCars[existingCarIndex] = {
          ...existingCar,
          duplicateCount: (existingCar.duplicateCount || 0) + 1,
          evolutionProgress: Math.min((existingCar.evolutionProgress || 0) + 25, existingCar.evolutionThreshold || 100),
          spotCount: existingCar.spotCount + 1
        };
        return updatedCars;
      });
      // Check if car can evolve
      const existingCar = cars[existingCarIndex];
      if ((existingCar.evolutionProgress || 0) + 25 >= (existingCar.evolutionThreshold || 100) && ['rare', 'epic'].includes(existingCar.rarity)) {
        // Auto-evolve the car
        evolveCar(existingCar.id);
      }
    } else {
      // This is a new car
      const enhancedCar: Car = {
        ...car,
        duplicateCount: 0,
        evolutionProgress: 0,
        evolutionThreshold: 100,
        isEvolved: false,
        serialNumber: car.rarity === 'legendary' ? generateSerialNumber() : undefined,
        stats: generateCarStats(car),
        specialAbilities: generateSpecialAbilities(car)
      };
      setCars(prevCars => [...prevCars, enhancedCar]);
    }
    // Update quests progress
    setQuests(prevQuests => prevQuests.map(quest => {
      if (quest.completed) return quest;
      let updatedProgress = quest.progress;
      // Check if car matches quest target
      if (quest.target.make && car.make.includes(quest.target.make)) {
        updatedProgress += 1;
      }
      if (quest.target.type && `${car.make} ${car.model}`.toLowerCase().includes(quest.target.type.toLowerCase())) {
        updatedProgress += 1;
      }
      if (quest.target.rarity && (car.rarity === quest.target.rarity || quest.target.rarity === 'rare' && ['rare', 'epic', 'legendary', 'holographic'].includes(car.rarity))) {
        updatedProgress += 1;
      }
      const completed = updatedProgress >= quest.target.count;
      return {
        ...quest,
        progress: updatedProgress,
        completed
      };
    }));
    // Check achievements
    checkAchievements();
  };
  // Generate a unique serial number for legendary cars
  const generateSerialNumber = (): string => {
    const randomNum = Math.floor(Math.random() * 1000) + 1;
    return `#${randomNum}/1000`;
  };
  // Generate car stats based on make, model, and rarity
  const generateCarStats = (car: Car) => {
    const rarityMultiplier = {
      common: 1,
      uncommon: 1.2,
      rare: 1.5,
      epic: 1.8,
      legendary: 2.2,
      holographic: 3.0
    }[car.rarity];
    // Seed a consistent random value based on car properties
    const seed = (car.make + car.model + car.year.toString()).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const baseSpeed = (seed % 50 + 30) * rarityMultiplier;
    const basePower = (seed % 40 + 40) * rarityMultiplier;
    const baseHandling = (seed % 60 + 20) * rarityMultiplier;
    const basePopularity = (seed % 70 + 15) * rarityMultiplier;
    const baseCollectibility = (seed % 30 + 50) * rarityMultiplier;
    return {
      speed: Math.min(100, Math.floor(baseSpeed)),
      power: Math.min(100, Math.floor(basePower)),
      handling: Math.min(100, Math.floor(baseHandling)),
      popularity: Math.min(100, Math.floor(basePopularity)),
      collectibility: Math.min(100, Math.floor(baseCollectibility))
    };
  };
  // Generate special abilities based on car rarity
  const generateSpecialAbilities = (car: Car): string[] | undefined => {
    const abilities = ['Nitro Boost', 'Drift Master', 'Perfect Launch', 'Aerodynamic', 'Off-Road King', 'Top Speed', 'Quick Acceleration', 'Fuel Efficiency'];
    if (car.rarity === 'common') return undefined;
    if (car.rarity === 'uncommon') return [abilities[Math.floor(Math.random() * abilities.length)]];
    if (car.rarity === 'rare') return abilities.slice(0, 2).sort(() => Math.random() - 0.5);
    if (car.rarity === 'epic') return abilities.slice(0, 3).sort(() => Math.random() - 0.5);
    if (car.rarity === 'legendary' || car.rarity === 'holographic') {
      return abilities.slice(0, 4).sort(() => Math.random() - 0.5);
    }
    return undefined;
  };
  const removeCar = (id: string) => {
    setCars(prevCars => prevCars.filter(car => car.id !== id));
  };
  const getCar = (id: string) => {
    return cars.find(car => car.id === id);
  };
  const toggleFavorite = (id: string) => {
    setCars(prevCars => prevCars.map(car => car.id === id ? {
      ...car,
      favorite: !car.favorite
    } : car));
  };
  // Evolve a car to the next rarity level
  const evolveCar = async (carId: string): Promise<Car | null> => {
    const carIndex = cars.findIndex(car => car.id === carId);
    if (carIndex === -1) return null;
    const car = cars[carIndex];
    // Check if car can be evolved
    if ((car.evolutionProgress || 0) < (car.evolutionThreshold || 100)) {
      return null;
    }
    // Determine new rarity
    let newRarity: Car['rarity'] = car.rarity;
    if (car.rarity === 'common') newRarity = 'uncommon';else if (car.rarity === 'uncommon') newRarity = 'rare';else if (car.rarity === 'rare') newRarity = 'epic';else if (car.rarity === 'epic') newRarity = 'legendary';else if (car.rarity === 'legendary') newRarity = 'holographic';
    // Create evolved car with enhanced stats
    const evolvedCar: Car = {
      ...car,
      rarity: newRarity,
      isEvolved: true,
      evolutionProgress: 0,
      serialNumber: newRarity === 'legendary' || newRarity === 'holographic' ? generateSerialNumber() : car.serialNumber,
      stats: {
        speed: Math.min(100, Math.floor((car.stats?.speed || 50) * 1.2)),
        power: Math.min(100, Math.floor((car.stats?.power || 50) * 1.2)),
        handling: Math.min(100, Math.floor((car.stats?.handling || 50) * 1.2)),
        popularity: Math.min(100, Math.floor((car.stats?.popularity || 50) * 1.2)),
        collectibility: Math.min(100, Math.floor((car.stats?.collectibility || 50) * 1.2))
      },
      specialAbilities: generateSpecialAbilities({
        ...car,
        rarity: newRarity
      })
    };
    // Update cars array
    setCars(prevCars => {
      const updatedCars = [...prevCars];
      updatedCars[carIndex] = evolvedCar;
      return updatedCars;
    });
    // Check achievements
    checkAchievements();
    return evolvedCar;
  };
  // Check if a car can be evolved
  const checkForEvolution = (carId: string): boolean => {
    const car = getCar(carId);
    if (!car) return false;
    return (car.evolutionProgress || 0) >= (car.evolutionThreshold || 100) && car.rarity !== 'holographic';
  };
  // Get all cars that can be evolved
  const getEvolutionCandidates = (): Car[] => {
    return cars.filter(car => (car.evolutionProgress || 0) >= (car.evolutionThreshold || 100) && car.rarity !== 'holographic');
  };
  // Start a battle with another player
  const startBattle = async (playerCarId: string, opponentId?: string): Promise<Battle | null> => {
    const playerCar = getCar(playerCarId);
    if (!playerCar || !playerCar.stats) return null;
    // If no opponent specified, pick a random one from leaderboard
    const opponent = opponentId ? leaderboard.find(entry => entry.id === opponentId) : leaderboard[Math.floor(Math.random() * leaderboard.length)];
    if (!opponent) return null;
    // Get a random car for the opponent
    const opponentCarIndex = Math.floor(Math.random() * cars.length);
    const opponentCar = {
      ...cars[opponentCarIndex]
    };
    // Battle rounds - compare different stats
    const rounds = [{
      type: 'speed' as const,
      stat: 'speed' as const
    }, {
      type: 'power' as const,
      stat: 'power' as const
    }, {
      type: 'handling' as const,
      stat: 'handling' as const
    }, {
      type: 'popularity' as const,
      stat: 'popularity' as const
    }, {
      type: 'collectibility' as const,
      stat: 'collectibility' as const
    }];
    const battleRounds = rounds.map(round => {
      const player1Value = playerCar.stats?.[round.stat] || 0;
      const player2Value = opponentCar.stats?.[round.stat] || 0;
      let winner: 'player1' | 'player2' | 'tie' = 'tie';
      if (player1Value > player2Value) winner = 'player1';else if (player2Value > player1Value) winner = 'player2';
      return {
        type: round.type,
        player1Value,
        player2Value,
        winner
      };
    });
    // Calculate final scores
    const player1Score = battleRounds.filter(r => r.winner === 'player1').length;
    const player2Score = battleRounds.filter(r => r.winner === 'player2').length;
    // Determine winner
    const winnerId = player1Score > player2Score ? 'player1' : player2Score > player1Score ? 'player2' : null;
    // Create battle record
    const battle: Battle = {
      id: `battle-${Date.now()}`,
      player1Id: 'player',
      player2Id: opponent.id,
      player1Car: playerCar,
      player2Car: opponentCar,
      winnerId,
      date: new Date(),
      stats: {
        player1Score,
        player2Score,
        rounds: battleRounds
      }
    };
    // Update battle history
    setBattles(prevBattles => [...prevBattles, battle]);
    // Update user battle stats
    if (winnerId === 'player1') {
      setUserBattleStats(prev => ({
        ...prev,
        wins: prev.wins + 1,
        winStreak: prev.winStreak + 1,
        rating: prev.rating + 15
      }));
    } else if (winnerId === 'player2') {
      setUserBattleStats(prev => ({
        ...prev,
        losses: prev.losses + 1,
        winStreak: 0,
        rating: Math.max(800, prev.rating - 10)
      }));
    }
    // Check achievements
    checkAchievements();
    return battle;
  };
  // Join an event
  const joinEvent = async (eventId: string): Promise<boolean> => {
    const event = events.find(e => e.id === eventId);
    if (!event || !event.isActive) return false;
    // Update event participants and mark as joined
    setEvents(prevEvents => prevEvents.map(e => e.id === eventId ? {
      ...e,
      participants: (e.participants || 0) + 1,
      isJoined: true
    } : e));
    return true;
  };
  // Get active events
  const getActiveEvents = (): Event[] => {
    const now = new Date();
    return events.filter(event => event.isActive && new Date(event.startDate) <= now && new Date(event.endDate) >= now);
  };
  // Get cars by rarity
  const getCarsByRarity = (rarity: Car['rarity']): Car[] => {
    return cars.filter(car => car.rarity === rarity);
  };
  // Get legendary cars with serial numbers
  const getSerializedLegendaryCars = (): Car[] => {
    return cars.filter(car => (car.rarity === 'legendary' || car.rarity === 'holographic') && car.serialNumber);
  };
  // Get battle history
  const getBattleHistory = (): Battle[] => {
    return [...battles].sort((a, b) => b.date.getTime() - a.date.getTime());
  };
  // Check achievements and update progress
  const checkAchievements = () => {
    setAchievements(prevAchievements => prevAchievements.map(achievement => {
      if (achievement.completed) return achievement;
      let progress = 0;
      switch (achievement.requirement.type) {
        case 'cars_collected':
          progress = cars.length;
          break;
        case 'battles_won':
          progress = userBattleStats.wins;
          break;
        case 'evolutions_completed':
          progress = cars.filter(car => car.isEvolved).length;
          break;
        case 'events_participated':
          // This would need to track event participation
          progress = achievement.progress;
          break;
        case 'special_locations_visited':
          // This would need location tracking
          progress = achievement.progress;
          break;
        case 'legendary_cars':
          progress = cars.filter(car => car.rarity === 'legendary' || car.rarity === 'holographic').length;
          break;
      }
      const completed = progress >= achievement.requirement.count;
      return {
        ...achievement,
        progress,
        completed,
        unlockedAt: completed ? new Date() : undefined
      };
    }));
  };
  // Complete an achievement manually
  const completeAchievement = (id: string) => {
    setAchievements(prevAchievements => prevAchievements.map(achievement => achievement.id === id ? {
      ...achievement,
      completed: true,
      unlockedAt: new Date(),
      progress: achievement.requirement.count
    } : achievement));
  };
  // Get achievement progress
  const getAchievementProgress = (): Achievement[] => {
    return [...achievements].sort((a, b) => {
      // Completed achievements at the bottom
      if (a.completed && !b.completed) return 1;
      if (!a.completed && b.completed) return -1;
      // Sort by progress percentage
      const aProgress = a.progress / a.requirement.count;
      const bProgress = b.progress / b.requirement.count;
      return bProgress - aProgress;
    });
  };
  // Join a car club
  const joinCarClub = async (clubId: string): Promise<boolean> => {
    const club = carClubs.find(c => c.id === clubId);
    if (!club) return false;
    // Add user to club members
    setCarClubs(prevClubs => prevClubs.map(c => c.id === clubId ? {
      ...c,
      members: [...c.members, {
        userId: 'currentUser',
        username: 'Current User',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        role: 'member',
        joinedAt: new Date()
      }]
    } : c));
    return true;
  };
  // Create a new car club
  const createCarClub = async (clubData: Omit<CarClub, 'id' | 'level' | 'xp' | 'createdAt'>): Promise<CarClub | null> => {
    const newClub: CarClub = {
      ...clubData,
      id: `club-${Date.now()}`,
      level: 1,
      xp: 0,
      createdAt: new Date()
    };
    setCarClubs(prevClubs => [...prevClubs, newClub]);
    return newClub;
  };
  const createTrade = (trade: Omit<Trade, 'id' | 'createdAt' | 'status' | 'rarityBalance'>) => {
    // Calculate rarity balance
    const offerPoints = calculateRarityPoints(trade.offerCar);
    const requestPoints = calculateRarityPoints(trade.requestCar);
    const totalPoints = offerPoints + requestPoints;
    // Calculate balance as percentage (0-100)
    // 50 means perfectly balanced, <50 means offer is worth less, >50 means offer is worth more
    const rarityBalance = totalPoints === 0 ? 50 : Math.round(requestPoints / totalPoints * 100);
    const newTrade: Trade = {
      ...trade,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      status: 'pending',
      rarityBalance
    };
    setTrades(prevTrades => [...prevTrades, newTrade]);
  };
  const acceptTrade = (id: string) => {
    setTrades(prevTrades => prevTrades.map(trade => trade.id === id ? {
      ...trade,
      status: 'accepted'
    } : trade));
    // In a real app, we would also update the cars array to reflect the trade
  };
  const rejectTrade = (id: string) => {
    setTrades(prevTrades => prevTrades.map(trade => trade.id === id ? {
      ...trade,
      status: 'rejected'
    } : trade));
  };
  const completeQuest = (id: string) => {
    setQuests(prevQuests => prevQuests.map(quest => quest.id === id ? {
      ...quest,
      completed: true
    } : quest));
    // In a real app, we would also update user experience/level
  };
  // Refresh hotspots with new random locations
  const refreshHotspots = async () => {
    try {
      // Use a default location if we can't get the user's location
      const defaultLocation = {
        lat: 37.7749,
        lng: -122.4194
      };
      // Try to get the user's current location
      let userLocation = defaultLocation;
      try {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });
        userLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
      } catch (error) {
        console.log('Could not get user location, using default');
      }
      // Get random hotspots near the user's location
      const newHotspots = await getRandomHotspots(userLocation.lat, userLocation.lng, 5);
      setHotspots(newHotspots);
    } catch (error) {
      console.error('Error refreshing hotspots:', error);
    }
  };
  // Refresh quests with new random quests
  const refreshQuests = () => {
    const newQuests = generateQuests();
    setQuests(newQuests);
  };
  return <GameContext.Provider value={{
    cars,
    hotspots,
    leaderboard,
    trades,
    quests,
    events,
    battles,
    achievements,
    carClubs,
    userBattleStats,
    addCar,
    removeCar,
    getCar,
    toggleFavorite,
    createTrade,
    acceptTrade,
    rejectTrade,
    completeQuest,
    refreshHotspots,
    refreshQuests,
    isCapturing,
    setIsCapturing,
    capturedCar,
    setCapturedCar,
    // New methods
    evolveCar,
    startBattle,
    joinEvent,
    completeAchievement,
    joinCarClub,
    createCarClub,
    getActiveEvents,
    getCarsByRarity,
    getEvolutionCandidates,
    getBattleHistory,
    getAchievementProgress,
    checkForEvolution,
    getSerializedLegendaryCars
  }}>
      {children}
    </GameContext.Provider>;
};
export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
