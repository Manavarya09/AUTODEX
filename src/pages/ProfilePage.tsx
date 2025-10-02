import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext';
import { LogOutIcon, TrophyIcon, BarChart3Icon, SettingsIcon, HelpCircleIcon, BellIcon, GemIcon, StarIcon, BadgeIcon, ZapIcon, SwordIcon, SparklesIcon, UsersIcon } from 'lucide-react';
import ProgressBar from '../components/ui/ProgressBar';
import Card from '../components/ui/Card';
const ProfilePage: React.FC = () => {
  const {
    currentUser,
    logout
  } = useAuth();
  const {
    cars,
    leaderboard
  } = useGame();
  const navigate = useNavigate();
  // Get user's rank from leaderboard
  const userRank = leaderboard.findIndex(entry => entry.id === '1') + 1;
  // Count cars by rarity
  const rarityCount = {
    common: cars.filter(car => car.rarity === 'common').length,
    uncommon: cars.filter(car => car.rarity === 'uncommon').length,
    rare: cars.filter(car => car.rarity === 'rare').length,
    epic: cars.filter(car => car.rarity === 'epic').length,
    legendary: cars.filter(car => car.rarity === 'legendary').length
  };
  // Get total car count
  const totalCars = cars.length;
  // Get highest rarity cars for showcase (up to 3)
  const showcaseCars = [...cars].sort((a, b) => {
    const rarityOrder = {
      legendary: 0,
      epic: 1,
      rare: 2,
      uncommon: 3,
      common: 4
    };
    return rarityOrder[a.rarity] - rarityOrder[b.rarity];
  }).slice(0, 3);
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  // Calculate level progress
  const currentLevel = currentUser?.level || 1;
  const currentXP = currentUser?.experience || 0;
  const xpToNextLevel = 1000; // In a real app, this would be calculated based on level
  const progressToNextLevel = currentXP % xpToNextLevel / xpToNextLevel * 100;
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-b from-primary-dark to-gray-900 pt-8 pb-24 px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-white text-xl font-bold font-heading">
            My Profile
          </h1>
          <button onClick={handleLogout} className="text-white bg-gray-800 bg-opacity-50 p-2 rounded-full">
            <LogOutIcon size={20} />
          </button>
        </div>
        <div className="flex flex-col items-center">
          <motion.div className="w-24 h-24 bg-gray-800 rounded-full overflow-hidden border-4 border-white mb-4 relative" initial={{
          scale: 0.8,
          opacity: 0
        }} animate={{
          scale: 1,
          opacity: 1
        }} transition={{
          duration: 0.5
        }}>
            <img src={currentUser?.avatar || 'https://randomuser.me/api/portraits/men/32.jpg'} alt="Profile" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 right-0 bg-primary rounded-full w-8 h-8 flex items-center justify-center border-2 border-white">
              <span className="text-white font-bold text-xs">
                {currentUser?.level || 1}
              </span>
            </div>
          </motion.div>
          <motion.h2 className="text-white text-2xl font-bold font-heading mb-1" initial={{
          y: 20,
          opacity: 0
        }} animate={{
          y: 0,
          opacity: 1
        }} transition={{
          duration: 0.5,
          delay: 0.1
        }}>
            {currentUser?.username || 'User'}
          </motion.h2>
          <motion.div className="w-full max-w-xs mb-4" initial={{
          y: 20,
          opacity: 0
        }} animate={{
          y: 0,
          opacity: 1
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            <div className="flex justify-between items-center text-xs text-gray-300 mb-1">
              <span>Level {currentUser?.level || 1}</span>
              <span>Level {(currentUser?.level || 1) + 1}</span>
            </div>
            <div className="w-full bg-gray-700 bg-opacity-50 rounded-full h-2 mb-1">
              <div className="bg-white h-2 rounded-full" style={{
              width: `${progressToNextLevel}%`
            }}></div>
            </div>
            <div className="text-center text-xs text-gray-300">
              {currentUser?.experience || 0} / {xpToNextLevel} XP
            </div>
          </motion.div>
          <motion.div className="flex justify-between w-full max-w-xs" initial={{
          y: 20,
          opacity: 0
        }} animate={{
          y: 0,
          opacity: 1
        }} transition={{
          duration: 0.5,
          delay: 0.3
        }}>
            <div className="text-center">
              <p className="text-white text-xl font-bold">{cars.length}</p>
              <p className="text-gray-300 text-sm">Cars</p>
            </div>
            <div className="text-center">
              <p className="text-white text-xl font-bold">#{userRank}</p>
              <p className="text-gray-300 text-sm">Rank</p>
            </div>
            <div className="text-center">
              <p className="text-white text-xl font-bold">
                {rarityCount.legendary}
              </p>
              <p className="text-gray-300 text-sm">Legendary</p>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="px-4 -mt-16">
        {/* Car showcase */}
        {showcaseCars.length > 0 && <motion.div initial={{
        y: 20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        duration: 0.5,
        delay: 0.4
      }} className="mb-6">
            <h3 className="text-white font-bold font-heading mb-3 flex items-center">
              <StarIcon className="text-rarity-legendary mr-2" size={18} />
              Rare Car Showcase
            </h3>
            <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
              {showcaseCars.map(car => <Link to={`/car/${car.id}`} key={car.id} className="flex-shrink-0 w-32">
                  <Card variant="rarity" rarity={car.rarity} className="h-full">
                    <div className="aspect-square">
                      <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-2">
                      <h4 className="text-white font-medium text-sm truncate">
                        {car.make} {car.model}
                      </h4>
                      <p className="text-gray-400 text-xs">{car.year}</p>
                    </div>
                  </Card>
                </Link>)}
            </div>
          </motion.div>}
        <motion.div initial={{
        y: 20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        duration: 0.5,
        delay: 0.5
      }} className="bg-gray-800 rounded-xl shadow-lg p-4 mb-6">
          <h3 className="text-white text-lg font-bold font-heading mb-3 flex items-center">
            <GemIcon className="text-primary mr-2" size={18} />
            Collection Stats
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400 text-sm">Common</span>
                <span className="text-gray-400 text-sm">
                  {rarityCount.common} cars
                </span>
              </div>
              <ProgressBar value={rarityCount.common} max={totalCars || 1} color="common" height="sm" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400 text-sm">Uncommon</span>
                <span className="text-gray-400 text-sm">
                  {rarityCount.uncommon} cars
                </span>
              </div>
              <ProgressBar value={rarityCount.uncommon} max={totalCars || 1} color="uncommon" height="sm" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400 text-sm">Rare</span>
                <span className="text-gray-400 text-sm">
                  {rarityCount.rare} cars
                </span>
              </div>
              <ProgressBar value={rarityCount.rare} max={totalCars || 1} color="rare" height="sm" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400 text-sm">Epic</span>
                <span className="text-gray-400 text-sm">
                  {rarityCount.epic} cars
                </span>
              </div>
              <ProgressBar value={rarityCount.epic} max={totalCars || 1} color="epic" height="sm" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400 text-sm">Legendary</span>
                <span className="text-gray-400 text-sm">
                  {rarityCount.legendary} cars
                </span>
              </div>
              <ProgressBar value={rarityCount.legendary} max={totalCars || 1} color="legendary" height="sm" />
            </div>
          </div>
        </motion.div>
        <motion.div initial={{
        y: 20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        duration: 0.5,
        delay: 0.6
      }} className="space-y-4">
          <Link to="/leaderboard" className="block w-full bg-gray-800 p-4 rounded-xl flex items-center shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mr-3">
              <TrophyIcon className="text-primary" size={20} />
            </div>
            <span className="text-white font-medium flex-1 text-left">
              Leaderboards
            </span>
            <span className="bg-primary text-white text-xs rounded-full px-2 py-1">
              #{userRank}
            </span>
          </Link>
          <Link to="/achievements" className="block w-full bg-gray-800 p-4 rounded-xl flex items-center shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-yellow-500 bg-opacity-20 rounded-full flex items-center justify-center mr-3">
              <BadgeIcon className="text-yellow-500" size={20} />
            </div>
            <span className="text-white font-medium flex-1 text-left">
              Achievements
            </span>
            <span className="bg-yellow-500 text-yellow-900 text-xs rounded-full px-2 py-1">
              New
            </span>
          </Link>
          <Link to="/evolution" className="block w-full bg-gray-800 p-4 rounded-xl flex items-center shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-purple-500 bg-opacity-20 rounded-full flex items-center justify-center mr-3">
              <SparklesIcon className="text-purple-500" size={20} />
            </div>
            <span className="text-white font-medium flex-1 text-left">
              Car Evolution
            </span>
          </Link>
          <Link to="/battle" className="block w-full bg-gray-800 p-4 rounded-xl flex items-center shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-red-500 bg-opacity-20 rounded-full flex items-center justify-center mr-3">
              <SwordIcon className="text-red-500" size={20} />
            </div>
            <span className="text-white font-medium flex-1 text-left">
              Battle Arena
            </span>
          </Link>
          <Link to="/events" className="block w-full bg-gray-800 p-4 rounded-xl flex items-center shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-blue-500 bg-opacity-20 rounded-full flex items-center justify-center mr-3">
              <ZapIcon className="text-blue-500" size={20} />
            </div>
            <span className="text-white font-medium flex-1 text-left">
              Events
            </span>
            <span className="bg-blue-500 text-white text-xs rounded-full px-2 py-1">
              3 Active
            </span>
          </Link>
          <div className="block w-full bg-gray-800 p-4 rounded-xl flex items-center shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mr-3">
              <UsersIcon className="text-green-500" size={20} />
            </div>
            <span className="text-white font-medium flex-1 text-left">
              Car Clubs
            </span>
            <span className="bg-gray-700 text-gray-300 text-xs rounded-full px-2 py-1">
              Coming Soon
            </span>
          </div>
          <button className="w-full bg-gray-800 p-4 rounded-xl flex items-center shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mr-3">
              <BellIcon className="text-primary" size={20} />
            </div>
            <span className="text-white font-medium flex-1 text-left">
              Notifications
            </span>
          </button>
          <button className="w-full bg-gray-800 p-4 rounded-xl flex items-center shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mr-3">
              <SettingsIcon className="text-primary" size={20} />
            </div>
            <span className="text-white font-medium flex-1 text-left">
              Settings
            </span>
          </button>
          <button className="w-full bg-gray-800 p-4 rounded-xl flex items-center shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mr-3">
              <HelpCircleIcon className="text-primary" size={20} />
            </div>
            <span className="text-white font-medium flex-1 text-left">
              Help & Support
            </span>
          </button>
        </motion.div>
      </div>
    </div>;
};
export default ProfilePage;
