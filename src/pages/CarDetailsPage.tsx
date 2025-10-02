import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeftIcon, HeartIcon, MapPinIcon, CalendarIcon, BarChart3Icon, SparklesIcon, ZapIcon, SwordIcon, Share2Icon, ImageIcon, RefreshCwIcon, RepeatIcon } from 'lucide-react';
import { useGame } from '../context/GameContext';
import ProgressBar from '../components/ui/ProgressBar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
const CarDetailsPage: React.FC = () => {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const {
    getCar,
    toggleFavorite,
    checkForEvolution,
    evolveCar
  } = useGame();
  const [car, setCar] = useState(getCar(id || ''));
  const [showStats, setShowStats] = useState(false);
  const [showEvolutionAnimation, setShowEvolutionAnimation] = useState(false);
  const [evolvedCar, setEvolvedCar] = useState<any>(null);
  const [showCapturedImage, setShowCapturedImage] = useState(false);
  // Refresh car data when it changes
  useEffect(() => {
    setCar(getCar(id || ''));
  }, [id, getCar]);
  if (!car) {
    return <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-white">Loading car details...</p>
        </div>
      </div>;
  }
  const handleFavoriteToggle = () => {
    if (id) toggleFavorite(id);
    setCar(getCar(id || '')); // Refresh car data
  };
  const handleEvolveCar = async () => {
    if (!id) return;
    setShowEvolutionAnimation(true);
    try {
      const result = await evolveCar(id);
      if (result) {
        setEvolvedCar(result);
        // After animation completes, update the car state
        setTimeout(() => {
          setCar(getCar(id));
          setShowEvolutionAnimation(false);
          setEvolvedCar(null);
        }, 5000);
      }
    } catch (error) {
      console.error('Error evolving car:', error);
      setShowEvolutionAnimation(false);
    }
  };
  const canEvolve = id ? checkForEvolution(id) : false;
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="relative">
        {/* Car Image Header */}
        <div className="w-full h-64 bg-gray-800 relative overflow-hidden">
          <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
          {/* Captured image toggle button */}
          {car.capturedImage && <button className="absolute bottom-4 right-4 bg-black bg-opacity-50 p-2 rounded-full" onClick={() => setShowCapturedImage(!showCapturedImage)}>
              {showCapturedImage ? <RefreshCwIcon size={20} className="text-white" /> : <ImageIcon size={20} className="text-white" />}
            </button>}
          {/* Show captured image if available and selected */}
          {car.capturedImage && showCapturedImage && <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center z-10">
              <div className="relative w-full max-w-sm">
                <img src={car.capturedImage} alt="Original capture" className="w-full rounded-lg" />
                <div className="absolute top-2 left-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                  Your Original Capture
                </div>
              </div>
            </div>}
          {/* Rarity overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
          {/* Holographic effect for holographic cars */}
          {car.rarity === 'holographic' && <motion.div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-pink-500/30 mix-blend-overlay pointer-events-none" animate={{
          backgroundPosition: ['0% 0%', '100% 100%']
        }} transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: 'reverse'
        }} />}
          {/* Serial number for legendary/holographic */}
          {car.serialNumber && <div className="absolute top-4 right-4 bg-black bg-opacity-50 rounded-full px-3 py-1">
              <p className="text-white text-sm font-mono">{car.serialNumber}</p>
            </div>}
          <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
            <button onClick={() => navigate('/garage')} className="w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white">
              <ArrowLeftIcon size={20} />
            </button>
            <div className="flex space-x-2">
              <button onClick={handleFavoriteToggle} className="w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white">
                <HeartIcon size={20} fill={car.favorite ? '#ec4899' : 'none'} color={car.favorite ? '#ec4899' : 'white'} />
              </button>
              <button className="w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white">
                <Share2Icon size={20} />
              </button>
            </div>
          </div>
          <div className="absolute bottom-4 left-4">
            <Badge variant="rarity" rarity={car.rarity} size="lg">
              {car.rarity.toUpperCase()}
            </Badge>
          </div>
        </div>
        {/* Car Details */}
        <div className="p-4">
          <h1 className="text-white text-2xl font-bold font-heading">
            {car.make} {car.model}
          </h1>
          <p className="text-gray-400 text-lg">{car.year}</p>
          <div className="mt-4 flex items-center text-gray-400 text-sm">
            <CalendarIcon size={16} className="mr-1" />
            <span>
              Captured on {new Date(car.captureDate).toLocaleDateString()}
            </span>
          </div>
          <div className="mt-2 flex items-center text-gray-400 text-sm">
            <MapPinIcon size={16} className="mr-1" />
            <span>{car.captureLocation.address}</span>
          </div>
          <div className="mt-2 flex items-center text-gray-400 text-sm">
            <BarChart3Icon size={16} className="mr-1" />
            <span>
              Spotted {car.spotCount} {car.spotCount === 1 ? 'time' : 'times'}
            </span>
          </div>
          {/* Duplicate count & Evolution progress */}
          {car.duplicateCount !== undefined && <div className="mt-6 bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-white font-bold">Evolution Progress</h3>
                <span className="text-gray-400 text-sm">
                  {car.duplicateCount} duplicate
                  {car.duplicateCount !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-gray-400">Progress</span>
                <span className="text-white">
                  {car.evolutionProgress}/{car.evolutionThreshold}
                </span>
              </div>
              <ProgressBar value={car.evolutionProgress || 0} max={car.evolutionThreshold || 100} color={car.rarity === 'common' ? 'uncommon' : car.rarity === 'uncommon' ? 'rare' : car.rarity === 'rare' ? 'epic' : car.rarity === 'epic' ? 'legendary' : 'primary'} />
              {canEvolve && <Button variant="primary" className="w-full mt-3" onClick={handleEvolveCar}>
                  <SparklesIcon size={18} className="mr-2" />
                  Evolve Car
                </Button>}
              {car.isEvolved && <div className="mt-3 bg-indigo-900 bg-opacity-30 border border-indigo-500 rounded-lg p-2 flex items-center">
                  <SparklesIcon size={18} className="text-indigo-400 mr-2" />
                  <span className="text-indigo-300 text-sm">
                    This car has been evolved
                  </span>
                </div>}
            </div>}
          {/* Car Stats */}
          <div className="mt-6">
            <button className="flex items-center justify-between w-full bg-gray-800 rounded-xl p-4" onClick={() => setShowStats(!showStats)}>
              <h3 className="text-white font-bold">Car Stats</h3>
              <div className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center">
                {showStats ? <ArrowLeftIcon size={14} className="text-gray-400 rotate-90" /> : <ArrowLeftIcon size={14} className="text-gray-400 -rotate-90" />}
              </div>
            </button>
            <AnimatePresence>
              {showStats && car.stats && <motion.div initial={{
              height: 0,
              opacity: 0
            }} animate={{
              height: 'auto',
              opacity: 1
            }} exit={{
              height: 0,
              opacity: 0
            }} className="bg-gray-800 rounded-b-xl px-4 pb-4 overflow-hidden">
                  <div className="space-y-3 pt-2">
                    <div>
                      <div className="flex justify-between mb-1">
                        <div className="flex items-center">
                          <ZapIcon size={14} className="text-blue-400 mr-1" />
                          <span className="text-gray-400 text-sm">Speed</span>
                        </div>
                        <span className="text-white text-sm">
                          {car.stats.speed}
                        </span>
                      </div>
                      <ProgressBar value={car.stats.speed} max={100} color="blue" height="sm" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <div className="flex items-center">
                          <SwordIcon size={14} className="text-red-400 mr-1" />
                          <span className="text-gray-400 text-sm">Power</span>
                        </div>
                        <span className="text-white text-sm">
                          {car.stats.power}
                        </span>
                      </div>
                      <ProgressBar value={car.stats.power} max={100} color="red" height="sm" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-400 text-sm">Handling</span>
                        <span className="text-white text-sm">
                          {car.stats.handling}
                        </span>
                      </div>
                      <ProgressBar value={car.stats.handling} max={100} color="green" height="sm" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-400 text-sm">
                          Popularity
                        </span>
                        <span className="text-white text-sm">
                          {car.stats.popularity}
                        </span>
                      </div>
                      <ProgressBar value={car.stats.popularity} max={100} color="yellow" height="sm" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-400 text-sm">
                          Collectibility
                        </span>
                        <span className="text-white text-sm">
                          {car.stats.collectibility}
                        </span>
                      </div>
                      <ProgressBar value={car.stats.collectibility} max={100} color="purple" height="sm" />
                    </div>
                  </div>
                </motion.div>}
            </AnimatePresence>
          </div>
          {/* Special Abilities */}
          {car.specialAbilities && car.specialAbilities.length > 0 && <div className="mt-6 bg-gray-800 rounded-xl p-4">
              <h3 className="text-white font-bold mb-3">Special Abilities</h3>
              <div className="grid grid-cols-2 gap-2">
                {car.specialAbilities.map((ability, index) => <div key={index} className="bg-gray-700 rounded-lg p-2 flex items-center">
                    <div className="w-8 h-8 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mr-2">
                      <SparklesIcon size={16} className="text-primary" />
                    </div>
                    <span className="text-white text-sm">{ability}</span>
                  </div>)}
              </div>
            </div>}
          {/* Actions */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            <Link to="/battle">
              <Button variant="secondary" className="w-full">
                <SwordIcon size={18} className="mr-2" />
                Battle
              </Button>
            </Link>
            <Link to="/trades">
              <Button variant="primary" className="w-full">
                <RepeatIcon size={18} className="mr-2" />
                Trade
              </Button>
            </Link>
          </div>
        </div>
      </div>
      {/* Evolution Animation */}
      <AnimatePresence>
        {showEvolutionAnimation && evolvedCar && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
            <div className="text-center mb-8">
              <h2 className="text-white text-2xl font-bold">
                Evolution in Progress
              </h2>
              <p className="text-gray-300">
                Your car is evolving to a higher rarity!
              </p>
            </div>
            <div className="relative">
              <motion.div initial={{
            scale: 1,
            rotate: 0
          }} animate={{
            scale: [1, 1.1, 0.9, 1.2, 0],
            rotate: [0, 5, -5, 10, 0],
            opacity: [1, 1, 1, 1, 0]
          }} transition={{
            duration: 2.5
          }} className="relative z-10">
                <div className="w-64 h-64 rounded-xl overflow-hidden">
                  <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
                </div>
                <Badge variant="rarity" rarity={car.rarity} size="lg" className="absolute top-2 left-2">
                  {car.rarity.toUpperCase()}
                </Badge>
              </motion.div>
              <motion.div initial={{
            scale: 0,
            opacity: 0
          }} animate={{
            scale: [0, 0, 0, 0.8, 1],
            opacity: [0, 0, 0, 0.5, 1]
          }} transition={{
            duration: 3
          }} className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 rounded-xl overflow-hidden">
                  <img src={evolvedCar.image} alt={`${evolvedCar.make} ${evolvedCar.model}`} className="w-full h-full object-cover" />
                </div>
                <Badge variant="rarity" rarity={evolvedCar.rarity} size="lg" className="absolute top-2 left-2">
                  {evolvedCar.rarity.toUpperCase()}
                </Badge>
              </motion.div>
              <motion.div className="absolute inset-0 pointer-events-none" initial={{
            opacity: 0
          }} animate={{
            opacity: [0, 0.2, 0.5, 0.8, 0.2, 0]
          }} transition={{
            duration: 2.5,
            times: [0, 0.2, 0.4, 0.6, 0.8, 1]
          }}>
                {Array.from({
              length: 20
            }).map((_, i) => <motion.div key={i} className="absolute w-3 h-3 bg-white rounded-full" initial={{
              x: '50%',
              y: '50%',
              opacity: 0
            }} animate={{
              x: `${Math.random() * 100}%`,
              y: `${Math.random() * 100}%`,
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0]
            }} transition={{
              duration: 2,
              delay: Math.random() * 1.5,
              repeat: 1
            }} />)}
              </motion.div>
            </div>
            <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 3
        }} className="text-center mt-8">
              <h3 className="text-white text-xl font-bold mb-2">
                Evolution Complete!
              </h3>
              <p className="text-primary text-lg">
                {car.make} {car.model} evolved to{' '}
                {evolvedCar.rarity.toUpperCase()}!
              </p>
            </motion.div>
          </motion.div>}
      </AnimatePresence>
    </div>;
};
export default CarDetailsPage;
