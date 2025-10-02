import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon, SparklesIcon } from 'lucide-react';
import { Car } from '../../context/GameContext';
import Button from '../ui/Button';
interface EvolutionModalProps {
  car: Car;
  evolvedCar: Car | null;
  onClose: () => void;
  onConfirm: () => void;
}
const EvolutionModal: React.FC<EvolutionModalProps> = ({
  car,
  evolvedCar,
  onClose,
  onConfirm
}) => {
  const [stage, setStage] = useState<'initial' | 'evolving' | 'result'>('initial');
  useEffect(() => {
    if (stage === 'evolving') {
      // Simulate evolution process
      const timer = setTimeout(() => {
        setStage('result');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [stage]);
  return <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-4" initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }}>
      <motion.div className="bg-gray-800 rounded-xl w-full max-w-md overflow-hidden" initial={{
      scale: 0.9,
      y: 20
    }} animate={{
      scale: 1,
      y: 0
    }} exit={{
      scale: 0.9,
      y: 20
    }}>
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 flex justify-between items-center">
          <h2 className="text-white font-bold text-xl">
            {stage === 'initial' ? 'Evolution Ready' : stage === 'evolving' ? 'Evolving...' : 'Evolution Complete!'}
          </h2>
          <button onClick={onClose} className="text-white hover:text-gray-200">
            <XIcon size={24} />
          </button>
        </div>
        <AnimatePresence mode="wait">
          {stage === 'initial' && <motion.div key="initial" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="p-6">
              <div className="text-center mb-6">
                <p className="text-white text-lg mb-2">
                  Your {car.make} {car.model} is ready to evolve!
                </p>
                <p className="text-gray-400">
                  Evolution will increase your car's rarity and stats.
                </p>
              </div>
              <div className="aspect-video relative rounded-lg overflow-hidden mb-6">
                <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`px-3 py-1 rounded-full text-sm font-bold ${car.rarity === 'common' ? 'bg-rarity-common text-white' : car.rarity === 'uncommon' ? 'bg-rarity-uncommon text-white' : car.rarity === 'rare' ? 'bg-rarity-rare text-white' : car.rarity === 'epic' ? 'bg-rarity-epic text-white' : car.rarity === 'legendary' ? 'bg-rarity-legendary text-gray-900' : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white'}`}>
                    {car.rarity.toUpperCase()}
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Current Rarity:</span>
                  <span className="text-white font-bold">
                    {car.rarity.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Duplicate Count:</span>
                  <span className="text-white font-bold">
                    {car.duplicateCount || 0}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Evolution Progress:</span>
                  <span className="text-white font-bold">
                    {car.evolutionProgress}/{car.evolutionThreshold}
                  </span>
                </div>
              </div>
              <div className="mt-6 flex space-x-4">
                <Button variant="ghost" className="flex-1" onClick={onClose}>
                  Cancel
                </Button>
                <Button variant="primary" className="flex-1" onClick={() => setStage('evolving')}>
                  Evolve
                </Button>
              </div>
            </motion.div>}
          {stage === 'evolving' && <motion.div key="evolving" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="p-6 text-center">
              <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden mb-6">
                <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover opacity-70" />
                {/* Animation effects */}
                <motion.div className="absolute inset-0 flex items-center justify-center" animate={{
              rotateY: [0, 360],
              filter: ['brightness(1)', 'brightness(1.5)', 'brightness(1)']
            }} transition={{
              duration: 3,
              times: [0, 0.5, 1],
              ease: 'easeInOut'
            }}>
                  <motion.div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-80 blur-md" animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 0.8, 0.5]
              }} transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse'
              }} />
                </motion.div>
                <motion.div className="absolute inset-0" animate={{
              opacity: [0, 1, 0]
            }} transition={{
              duration: 0.5,
              repeat: 6,
              repeatType: 'reverse'
            }}>
                  <SparklesIcon size={30} className="absolute top-1/4 left-1/4 text-yellow-400" />
                  <SparklesIcon size={30} className="absolute bottom-1/4 right-1/4 text-yellow-400" />
                  <SparklesIcon size={30} className="absolute top-1/4 right-1/4 text-pink-400" />
                  <SparklesIcon size={30} className="absolute bottom-1/4 left-1/4 text-pink-400" />
                </motion.div>
              </div>
              <motion.div animate={{
            scale: [1, 1.05, 1]
          }} transition={{
            duration: 1,
            repeat: Infinity,
            repeatType: 'reverse'
          }}>
                <p className="text-white text-xl font-bold mb-2">
                  Evolution in Progress
                </p>
                <p className="text-gray-400">Your car is transforming...</p>
              </motion.div>
            </motion.div>}
          {stage === 'result' && evolvedCar && <motion.div key="result" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="p-6">
              <div className="text-center mb-6">
                <motion.h3 className="text-white text-xl font-bold mb-2" initial={{
              scale: 0.8
            }} animate={{
              scale: 1
            }} transition={{
              type: 'spring',
              stiffness: 300
            }}>
                  Evolution Complete!
                </motion.h3>
                <p className="text-gray-400">
                  Your car has evolved to {evolvedCar.rarity.toUpperCase()}!
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Before */}
                <div className="text-center">
                  <div className="aspect-square relative rounded-lg overflow-hidden mb-2">
                    <img src={car.image} alt={`${car.make} ${car.model} before`} className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2">
                      <div className={`px-2 py-0.5 rounded-full text-xs font-bold ${car.rarity === 'common' ? 'bg-rarity-common text-white' : car.rarity === 'uncommon' ? 'bg-rarity-uncommon text-white' : car.rarity === 'rare' ? 'bg-rarity-rare text-white' : car.rarity === 'epic' ? 'bg-rarity-epic text-white' : car.rarity === 'legendary' ? 'bg-rarity-legendary text-gray-900' : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white'}`}>
                        {car.rarity.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">Before</p>
                </div>
                {/* After */}
                <div className="text-center">
                  <motion.div className="aspect-square relative rounded-lg overflow-hidden mb-2" initial={{
                x: 20,
                opacity: 0
              }} animate={{
                x: 0,
                opacity: 1
              }} transition={{
                delay: 0.3
              }}>
                    <img src={evolvedCar.image} alt={`${evolvedCar.make} ${evolvedCar.model} after`} className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2">
                      <motion.div className={`px-2 py-0.5 rounded-full text-xs font-bold ${evolvedCar.rarity === 'uncommon' ? 'bg-rarity-uncommon text-white' : evolvedCar.rarity === 'rare' ? 'bg-rarity-rare text-white' : evolvedCar.rarity === 'epic' ? 'bg-rarity-epic text-white' : evolvedCar.rarity === 'legendary' ? 'bg-rarity-legendary text-gray-900' : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white'}`} initial={{
                    scale: 0.8
                  }} animate={{
                    scale: 1
                  }} transition={{
                    type: 'spring',
                    stiffness: 300,
                    delay: 0.5
                  }}>
                        {evolvedCar.rarity.toUpperCase()}
                      </motion.div>
                    </div>
                    {/* Holographic effect for holographic cars */}
                    {evolvedCar.rarity === 'holographic' && <motion.div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-pink-500/30 mix-blend-overlay" animate={{
                  backgroundPosition: ['0% 0%', '100% 100%']
                }} transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: 'reverse'
                }} />}
                    {/* Serial number for legendary/holographic */}
                    {evolvedCar.serialNumber && <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 rounded-full px-2 py-0.5">
                        <p className="text-white text-xs">
                          {evolvedCar.serialNumber}
                        </p>
                      </div>}
                    {/* Sparkles */}
                    <motion.div className="absolute inset-0 pointer-events-none" animate={{
                  opacity: [0.2, 1, 0.2]
                }} transition={{
                  duration: 1.5,
                  repeat: Infinity
                }}>
                      <SparklesIcon size={16} className="absolute top-1/4 left-1/4 text-yellow-400" />
                      <SparklesIcon size={16} className="absolute bottom-1/4 right-1/4 text-yellow-400" />
                      <SparklesIcon size={16} className="absolute top-1/4 right-1/4 text-yellow-400" />
                      <SparklesIcon size={16} className="absolute bottom-1/4 left-1/4 text-yellow-400" />
                    </motion.div>
                  </motion.div>
                  <p className="text-gray-400 text-sm">After</p>
                </div>
              </div>
              {/* Stats comparison */}
              <motion.div className="bg-gray-700 rounded-lg p-4 mb-6" initial={{
            y: 20,
            opacity: 0
          }} animate={{
            y: 0,
            opacity: 1
          }} transition={{
            delay: 0.6
          }}>
                <h4 className="text-white font-bold mb-3">Stats Improved</h4>
                <div className="space-y-3">
                  {car.stats && evolvedCar.stats && Object.keys(car.stats).map(key => {
                const statKey = key as keyof typeof car.stats;
                const oldValue = car.stats?.[statKey] || 0;
                const newValue = evolvedCar.stats?.[statKey] || 0;
                const increase = newValue - oldValue;
                return <div key={key} className="flex items-center">
                          <div className="w-24 text-gray-400 text-sm capitalize">
                            {key}
                          </div>
                          <div className="flex-1 mx-2">
                            <div className="h-2 bg-gray-600 rounded-full overflow-hidden">
                              <div className="h-full bg-gray-400" style={{
                        width: `${oldValue}%`
                      }} />
                            </div>
                          </div>
                          <div className="w-12 text-right text-sm text-gray-400">
                            {oldValue}
                          </div>
                          <div className="w-6 flex justify-center">
                            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="text-green-400">
                              <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                          </div>
                          <div className="w-12 text-right text-sm text-green-400">
                            +{increase}
                          </div>
                        </div>;
              })}
                </div>
              </motion.div>
              <Button variant="primary" className="w-full" onClick={onConfirm}>
                Awesome!
              </Button>
            </motion.div>}
        </AnimatePresence>
      </motion.div>
    </motion.div>;
};
export default EvolutionModal;
