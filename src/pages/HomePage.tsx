import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext';
import { CameraIcon, MapPinIcon, TrophyIcon, SparklesIcon } from 'lucide-react';
import ProgressBar from '../components/ui/ProgressBar';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
const HomePage: React.FC = () => {
  const {
    currentUser
  } = useAuth();
  const {
    cars,
    quests,
    capturedCar,
    isCapturing,
    setCapturedCar,
    setIsCapturing
  } = useGame();
  // Get counts by rarity
  const rarityCount = {
    common: cars.filter(car => car.rarity === 'common').length,
    uncommon: cars.filter(car => car.rarity === 'uncommon').length,
    rare: cars.filter(car => car.rarity === 'rare').length,
    epic: cars.filter(car => car.rarity === 'epic').length,
    legendary: cars.filter(car => car.rarity === 'legendary').length
  };
  // Reset capture state when navigating away
  useEffect(() => {
    return () => {
      if (isCapturing) {
        setTimeout(() => {
          setIsCapturing(false);
          setCapturedCar(null);
        }, 2000);
      }
    };
  }, [isCapturing, setIsCapturing, setCapturedCar]);
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-b from-primary-dark via-primary-dark to-gray-900 pt-8 pb-16 px-4">
        <div className="flex items-center mb-6">
          <div className="w-16 h-16 bg-gray-800 rounded-full overflow-hidden border-2 border-white relative">
            <img src={currentUser?.avatar || 'https://randomuser.me/api/portraits/men/32.jpg'} alt="Profile" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 right-0 bg-primary rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
              <span className="text-white font-bold text-xs">
                {currentUser?.level || 1}
              </span>
            </div>
          </div>
          <div className="ml-4">
            <h2 className="text-white text-xl font-bold font-heading">
              {currentUser?.username || 'User'}
            </h2>
            <div className="flex items-center">
              <div className="bg-gray-800 bg-opacity-50 text-white font-bold rounded-full px-3 py-1 text-xs">
                Level {currentUser?.level || 1}
              </div>
              <div className="ml-2 text-xs text-gray-300">
                {currentUser?.experience || 0} XP
              </div>
            </div>
          </div>
        </div>
        <div className="w-full bg-gray-700 bg-opacity-50 rounded-full h-2 mb-6">
          <div className="bg-white h-2 rounded-full" style={{
          width: `${(currentUser?.experience || 0) % 1000 / 10}%`
        }}></div>
        </div>
        <div className="flex justify-between mb-4">
          <div className="text-white">
            <div className="text-3xl font-bold">{cars.length}</div>
            <div className="text-xs text-gray-300">Cars Spotted</div>
          </div>
          <div className="text-white">
            <div className="text-3xl font-bold">{rarityCount.legendary}</div>
            <div className="text-xs text-gray-300">Legendary</div>
          </div>
          <div className="text-white">
            <div className="text-3xl font-bold">
              {quests.filter(q => !q.completed).length}
            </div>
            <div className="text-xs text-gray-300">Active Quests</div>
          </div>
        </div>
      </div>
      <div className="px-4 -mt-10">
        {/* Car capture animation */}
        <AnimatePresence>
          {isCapturing && capturedCar && <motion.div initial={{
          scale: 0.8,
          opacity: 0
        }} animate={{
          scale: 1,
          opacity: 1
        }} exit={{
          scale: 1.2,
          opacity: 0
        }} transition={{
          duration: 0.5
        }} className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
              <motion.div initial={{
            y: 50,
            opacity: 0
          }} animate={{
            y: 0,
            opacity: 1
          }} transition={{
            delay: 0.3,
            duration: 0.5
          }} className="text-center mb-4">
                <h2 className="text-white text-2xl font-bold font-heading mb-2">
                  {capturedCar.make} {capturedCar.model} Captured!
                </h2>
                <p className="text-gray-300">
                  A {capturedCar.rarity} car has been added to your collection
                </p>
              </motion.div>
              <motion.div initial={{
            scale: 0.5,
            opacity: 0,
            rotate: -10
          }} animate={{
            scale: 1,
            opacity: 1,
            rotate: 0,
            transition: {
              type: 'spring',
              stiffness: 300,
              damping: 20,
              delay: 0.5
            }
          }} className="relative max-w-xs">
                <Card variant="rarity" rarity={capturedCar.rarity} className="w-64 mx-auto">
                  <div className="aspect-square relative">
                    <img src={capturedCar.image} alt={`${capturedCar.make} ${capturedCar.model}`} className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2">
                      <Badge variant="rarity" rarity={capturedCar.rarity}>
                        {capturedCar.rarity.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="text-white font-bold font-heading">
                      {capturedCar.make} {capturedCar.model}
                    </h3>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-gray-400 text-sm">
                        {capturedCar.year}
                      </span>
                    </div>
                  </div>
                </Card>
                {/* Sparkles for legendary/epic cars */}
                {(capturedCar.rarity === 'legendary' || capturedCar.rarity === 'epic') && <div className="absolute -inset-4 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-2 h-2 bg-white rounded-full animate-sparkle" style={{
                animationDelay: '0s'
              }}></div>
                    <div className="absolute top-1/4 right-0 w-3 h-3 bg-white rounded-full animate-sparkle" style={{
                animationDelay: '0.3s'
              }}></div>
                    <div className="absolute bottom-1/4 left-0 w-2 h-2 bg-white rounded-full animate-sparkle" style={{
                animationDelay: '0.6s'
              }}></div>
                    <div className="absolute bottom-0 right-1/4 w-3 h-3 bg-white rounded-full animate-sparkle" style={{
                animationDelay: '0.9s'
              }}></div>
                    <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full animate-sparkle" style={{
                animationDelay: '1.2s'
              }}></div>
                  </div>}
              </motion.div>
              <motion.button initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            delay: 1.5
          }} onClick={() => {
            setIsCapturing(false);
            setCapturedCar(null);
          }} className="absolute bottom-10 bg-primary text-white py-2 px-6 rounded-full font-medium mt-6">
                Awesome!
              </motion.button>
            </motion.div>}
        </AnimatePresence>
        <motion.div initial={{
        y: 20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        duration: 0.5
      }} className="bg-gray-800 rounded-xl shadow-lg p-4 mb-6">
          <h3 className="text-white text-lg font-bold font-heading mb-3 flex items-center">
            <SparklesIcon className="text-primary mr-2" size={18} />
            Daily Quests
          </h3>
          {quests.filter(quest => !quest.completed && quest.type === 'daily').slice(0, 2).map(quest => <div key={quest.id} className="bg-gray-700 rounded-lg p-3 mb-3">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white font-medium font-heading">
                    {quest.title}
                  </h4>
                  <div className="bg-primary px-2 py-1 rounded text-xs text-white">
                    +{quest.reward} XP
                  </div>
                </div>
                <p className="text-gray-300 text-sm mb-2">
                  {quest.description}
                </p>
                <ProgressBar value={quest.progress} max={quest.target.count} color="primary" height="sm" showLabel={true} labelPosition="right" />
              </div>)}
          {quests.filter(quest => !quest.completed && quest.type === 'daily').length === 0 && <div className="text-gray-400 text-center py-3">
              All daily quests completed! Check back tomorrow.
            </div>}
          <Link to="/map" className="block text-primary text-sm text-center mt-2">
            View All Quests
          </Link>
        </motion.div>
        <motion.div initial={{
        y: 20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        duration: 0.5,
        delay: 0.1
      }} className="grid grid-cols-3 gap-4 mb-6">
          <Link to="/camera" className="bg-gray-800 rounded-xl flex flex-col items-center justify-center p-4 shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-2">
              <CameraIcon className="text-primary" size={24} />
            </div>
            <span className="text-white text-sm">Capture</span>
          </Link>
          <Link to="/garage" className="bg-gray-800 rounded-xl flex flex-col items-center justify-center p-4 shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-2">
              <TrophyIcon className="text-primary" size={24} />
            </div>
            <span className="text-white text-sm">Garage</span>
          </Link>
          <Link to="/map" className="bg-gray-800 rounded-xl flex flex-col items-center justify-center p-4 shadow-md hover:bg-gray-700 transition-colors">
            <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-2">
              <MapPinIcon className="text-primary" size={24} />
            </div>
            <span className="text-white text-sm">Map</span>
          </Link>
        </motion.div>
        <motion.div initial={{
        y: 20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        duration: 0.5,
        delay: 0.2
      }} className="bg-gray-800 rounded-xl shadow-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-white text-lg font-bold font-heading">
              Recent Captures
            </h3>
            <Link to="/garage" className="text-primary text-sm">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {cars.slice(0, 3).map(car => <Link key={car.id} to={`/car/${car.id}`} className="flex items-center bg-gray-700 rounded-lg p-2 hover:bg-gray-600 transition-colors">
                <Card variant="rarity" rarity={car.rarity} className="w-16 h-16 flex-shrink-0">
                  <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
                </Card>
                <div className="ml-3 flex-1">
                  <h4 className="text-white font-medium font-heading">
                    {car.make} {car.model}
                  </h4>
                  <div className="flex justify-between">
                    <div className="text-gray-400 text-xs">{car.year}</div>
                    <Badge variant="rarity" rarity={car.rarity} size="sm">
                      {car.rarity.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </Link>)}
            {cars.length === 0 && <div className="text-gray-400 text-center py-6">
                No cars captured yet. Go out and start spotting!
              </div>}
          </div>
        </motion.div>
      </div>
    </div>;
};
export default HomePage;
