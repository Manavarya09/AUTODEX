import React from 'react';
import { motion } from 'framer-motion';
import { Car } from '../../context/GameContext';
import ProgressBar from '../ui/ProgressBar';
interface BattleCardProps {
  car: Car;
  isSelected?: boolean;
  onClick?: () => void;
  showStats?: boolean;
  highlightStat?: keyof Car['stats'];
}
const BattleCard: React.FC<BattleCardProps> = ({
  car,
  isSelected = false,
  onClick,
  showStats = false,
  highlightStat
}) => {
  return <motion.div className={`relative overflow-hidden rounded-xl bg-gray-800 shadow-md ${isSelected ? 'ring-2 ring-primary' : ''}`} whileHover={{
    scale: 1.02
  }} onClick={onClick} initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.3
  }}>
      {/* Car Image */}
      <div className="aspect-square relative">
        <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
        {/* Rarity Badge */}
        <div className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-bold ${car.rarity === 'common' ? 'bg-rarity-common text-white' : car.rarity === 'uncommon' ? 'bg-rarity-uncommon text-white' : car.rarity === 'rare' ? 'bg-rarity-rare text-white' : car.rarity === 'epic' ? 'bg-rarity-epic text-white' : car.rarity === 'legendary' ? 'bg-rarity-legendary text-gray-900' : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white'}`}>
          {car.rarity.toUpperCase()}
        </div>
        {/* Selection Indicator */}
        {isSelected && <div className="absolute top-0 right-0 bottom-0 left-0 border-4 border-primary pointer-events-none"></div>}
        {/* Holographic effect for holographic cars */}
        {car.rarity === 'holographic' && <motion.div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-pink-500/30 mix-blend-overlay pointer-events-none" animate={{
        backgroundPosition: ['0% 0%', '100% 100%']
      }} transition={{
        duration: 3,
        repeat: Infinity,
        repeatType: 'reverse'
      }} />}
        {/* Serial number for legendary/holographic */}
        {car.serialNumber && <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 rounded-full px-2 py-0.5">
            <p className="text-white text-xs">{car.serialNumber}</p>
          </div>}
      </div>
      {/* Car Details */}
      <div className="p-3">
        <h3 className="text-white font-bold font-heading">
          {car.make} {car.model}
        </h3>
        <div className="flex justify-between items-center mt-1">
          <span className="text-gray-400 text-sm">{car.year}</span>
        </div>
        {/* Car Stats */}
        {showStats && car.stats && <div className="mt-3 space-y-2">
            {Object.entries(car.stats).map(([key, value]) => {
          const isHighlighted = key === highlightStat;
          return <div key={key} className={isHighlighted ? 'animate-pulse' : ''}>
                  <div className="flex justify-between items-center text-xs mb-1">
                    <span className={`${isHighlighted ? 'text-primary font-bold' : 'text-gray-400'} capitalize`}>
                      {key}
                    </span>
                    <span className={isHighlighted ? 'text-primary font-bold' : 'text-white'}>
                      {value}
                    </span>
                  </div>
                  <ProgressBar value={value} max={100} color={isHighlighted ? 'primary' : 'gray'} height="sm" />
                </div>;
        })}
          </div>}
        {/* Special Abilities */}
        {car.specialAbilities && car.specialAbilities.length > 0 && <div className="mt-3">
            <div className="text-xs text-gray-400 mb-1">Special Abilities:</div>
            <div className="flex flex-wrap gap-1">
              {car.specialAbilities.map((ability, index) => <span key={index} className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">
                  {ability}
                </span>)}
            </div>
          </div>}
      </div>
    </motion.div>;
};
export default BattleCard;
