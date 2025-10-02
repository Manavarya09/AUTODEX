import React from 'react';
import { motion } from 'framer-motion';
import { SparklesIcon, ArrowUpIcon } from 'lucide-react';
import { Car } from '../../context/GameContext';
import ProgressBar from '../ui/ProgressBar';
interface EvolutionCardProps {
  car: Car;
  onClick: () => void;
  isEvolving?: boolean;
}
const EvolutionCard: React.FC<EvolutionCardProps> = ({
  car,
  onClick,
  isEvolving = false
}) => {
  // Determine next rarity level
  const getNextRarity = () => {
    if (car.rarity === 'common') return 'uncommon';
    if (car.rarity === 'uncommon') return 'rare';
    if (car.rarity === 'rare') return 'epic';
    if (car.rarity === 'epic') return 'legendary';
    if (car.rarity === 'legendary') return 'holographic';
    return car.rarity;
  };
  const nextRarity = getNextRarity();
  return <motion.div className={`relative rounded-xl overflow-hidden bg-gray-800 shadow-md ${isEvolving ? 'transform-gpu' : ''}`} whileHover={{
    scale: 1.02
  }} onClick={onClick} animate={isEvolving ? {
    y: [0, -10, 0],
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatType: 'reverse'
    }
  } : {}}>
      {/* Car Image */}
      <div className="aspect-square relative">
        <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
        {/* Current Rarity Badge */}
        <div className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-bold ${car.rarity === 'common' ? 'bg-rarity-common text-white' : car.rarity === 'uncommon' ? 'bg-rarity-uncommon text-white' : car.rarity === 'rare' ? 'bg-rarity-rare text-white' : car.rarity === 'epic' ? 'bg-rarity-epic text-white' : car.rarity === 'legendary' ? 'bg-rarity-legendary text-gray-900' : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white'}`}>
          {car.rarity.toUpperCase()}
        </div>
        {/* Duplicate Count */}
        <div className="absolute top-2 right-2 bg-gray-900 bg-opacity-70 rounded-full px-2 py-0.5 text-xs text-white">
          x{(car.duplicateCount || 0) + 1}
        </div>
        {/* Evolution Arrow */}
        {isEvolving && <motion.div className="absolute inset-0 flex items-center justify-center" initial={{
        opacity: 0
      }} animate={{
        opacity: [0, 1, 0],
        scale: [0.5, 1.2, 0.5]
      }} transition={{
        duration: 2,
        repeat: Infinity
      }}>
            <div className="bg-black bg-opacity-50 rounded-full p-4">
              <ArrowUpIcon size={32} className="text-white" />
            </div>
          </motion.div>}
        {/* Sparkles for evolving cars */}
        {isEvolving && <motion.div className="absolute inset-0 pointer-events-none" animate={{
        opacity: [0.2, 1, 0.2]
      }} transition={{
        duration: 1.5,
        repeat: Infinity
      }}>
            <SparklesIcon size={24} className="absolute top-1/4 left-1/4 text-yellow-400" />
            <SparklesIcon size={24} className="absolute bottom-1/4 right-1/4 text-yellow-400" />
            <SparklesIcon size={24} className="absolute top-1/4 right-1/4 text-yellow-400" />
            <SparklesIcon size={24} className="absolute bottom-1/4 left-1/4 text-yellow-400" />
          </motion.div>}
      </div>
      {/* Car Details */}
      <div className="p-3">
        <h3 className="text-white font-bold font-heading">
          {car.make} {car.model}
        </h3>
        <div className="flex justify-between items-center mt-1">
          <span className="text-gray-400 text-sm">{car.year}</span>
          {car.serialNumber && <span className="text-gray-400 text-xs">{car.serialNumber}</span>}
        </div>
        {/* Evolution Progress */}
        <div className="mt-2">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-400">Evolution</span>
            <span className="text-white">
              {car.evolutionProgress || 0}/{car.evolutionThreshold || 100}
            </span>
          </div>
          <ProgressBar value={car.evolutionProgress || 0} max={car.evolutionThreshold || 100} color={car.rarity} height="sm" />
        </div>
        {/* Next Rarity Level */}
        {car.rarity !== 'holographic' && <div className="mt-2 flex items-center justify-between">
            <div className="text-xs text-gray-400">Next Level:</div>
            <div className={`text-xs font-bold px-2 py-0.5 rounded-full ${nextRarity === 'uncommon' ? 'bg-rarity-uncommon text-white' : nextRarity === 'rare' ? 'bg-rarity-rare text-white' : nextRarity === 'epic' ? 'bg-rarity-epic text-white' : nextRarity === 'legendary' ? 'bg-rarity-legendary text-gray-900' : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white'}`}>
              {nextRarity.toUpperCase()}
            </div>
          </div>}
      </div>
      {/* Ready to Evolve Indicator */}
      {(car.evolutionProgress || 0) >= (car.evolutionThreshold || 100) && car.rarity !== 'holographic' && <div className="absolute top-0 right-0 left-0 bg-gradient-to-r from-yellow-500 via-purple-500 to-pink-500 text-white text-center text-xs font-bold py-1">
            READY TO EVOLVE
          </div>}
    </motion.div>;
};
export default EvolutionCard;
