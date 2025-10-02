import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, SparklesIcon, InfoIcon } from 'lucide-react';
import { useGame } from '../context/GameContext';
import EvolutionCard from '../components/evolution/EvolutionCard';
import EvolutionModal from '../components/evolution/EvolutionModal';
import Button from '../components/ui/Button';
const EvolutionPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cars,
    getEvolutionCandidates,
    evolveCar
  } = useGame();
  const [selectedCar, setSelectedCar] = useState<string | null>(null);
  const [evolvedCar, setEvolvedCar] = useState<any>(null);
  const [isEvolving, setIsEvolving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  // Get cars that can be evolved
  const evolutionCandidates = getEvolutionCandidates();
  // Get all cars grouped by make and model
  const carGroups = cars.reduce((groups, car) => {
    const key = `${car.make}-${car.model}`;
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(car);
    return groups;
  }, {} as Record<string, typeof cars>);
  // Sort car groups by evolution progress
  const sortedCarGroups = Object.values(carGroups).sort((a, b) => {
    const aProgress = Math.max(...a.map(car => (car.evolutionProgress || 0) / (car.evolutionThreshold || 100)));
    const bProgress = Math.max(...b.map(car => (car.evolutionProgress || 0) / (car.evolutionThreshold || 100)));
    return bProgress - aProgress;
  });
  // Handle car selection
  const handleSelectCar = (carId: string) => {
    const car = cars.find(c => c.id === carId);
    if (car && (car.evolutionProgress || 0) >= (car.evolutionThreshold || 100)) {
      setSelectedCar(carId);
      setShowModal(true);
    }
  };
  // Handle evolution
  const handleEvolve = async () => {
    if (!selectedCar) return;
    setShowModal(false);
    setIsEvolving(true);
    try {
      const result = await evolveCar(selectedCar);
      setEvolvedCar(result);
      // Show the modal again with the result
      setTimeout(() => {
        setShowModal(true);
      }, 3000);
    } catch (error) {
      console.error('Evolution failed:', error);
    }
  };
  // Close the modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedCar(null);
    setEvolvedCar(null);
    setIsEvolving(false);
  };
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 p-4">
        <div className="flex items-center">
          <button onClick={() => navigate('/garage')} className="text-white mr-4">
            <ArrowLeftIcon size={24} />
          </button>
          <h1 className="text-white text-xl font-bold font-heading">
            Car Evolution
          </h1>
        </div>
      </div>
      <div className="p-4">
        {/* Info card */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} className="bg-blue-900 bg-opacity-30 rounded-xl p-4 mb-6">
          <div className="flex items-start">
            <div className="bg-blue-500 rounded-full p-1 mr-3 mt-0.5">
              <InfoIcon size={18} className="text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold mb-1">How Evolution Works</h3>
              <p className="text-gray-300 text-sm">
                Collect duplicate cars to increase their evolution progress.
                Once a car reaches 100% evolution progress, it can evolve to a
                higher rarity level, gaining improved stats and special
                abilities.
              </p>
            </div>
          </div>
        </motion.div>
        {/* Evolution-ready cars */}
        {evolutionCandidates.length > 0 && <div className="mb-6">
            <h2 className="text-white text-lg font-bold font-heading mb-3 flex items-center">
              <SparklesIcon className="text-yellow-400 mr-2" size={20} />
              Ready to Evolve
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {evolutionCandidates.map(car => <EvolutionCard key={car.id} car={car} onClick={() => handleSelectCar(car.id)} isEvolving={isEvolving && selectedCar === car.id} />)}
            </div>
          </div>}
        {/* All car collections */}
        <div>
          <h2 className="text-white text-lg font-bold font-heading mb-3">
            Car Collections
          </h2>
          {sortedCarGroups.length > 0 ? sortedCarGroups.map((carGroup, index) => {
          // Sort cars by rarity (highest first)
          const sortedCars = [...carGroup].sort((a, b) => {
            const rarityOrder = {
              holographic: 0,
              legendary: 1,
              epic: 2,
              rare: 3,
              uncommon: 4,
              common: 5
            };
            return rarityOrder[a.rarity] - rarityOrder[b.rarity];
          });
          // Get the first car for display
          const displayCar = sortedCars[0];
          return <motion.div key={index} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: index * 0.1
          }} className="bg-gray-800 rounded-xl p-4 mb-4">
                  <div className="flex items-center mb-3">
                    <div className="w-14 h-14 rounded-lg overflow-hidden mr-3">
                      <img src={displayCar.image} alt={`${displayCar.make} ${displayCar.model}`} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-bold">
                        {displayCar.make} {displayCar.model}
                      </h3>
                      <div className="flex items-center mt-1">
                        <span className="text-gray-400 text-sm">
                          Owned: {sortedCars.length}{' '}
                          {sortedCars.length > 1 ? 'cars' : 'car'}
                        </span>
                        {sortedCars.some(car => (car.evolutionProgress || 0) >= (car.evolutionThreshold || 100)) && <span className="ml-2 bg-gradient-to-r from-yellow-500 via-purple-500 to-pink-500 text-white text-xs rounded-full px-2 py-0.5">
                            Ready to Evolve
                          </span>}
                      </div>
                    </div>
                    <Button variant="ghost" className="text-sm" onClick={() => {
                // Find the first car that can be evolved
                const evolvableCar = sortedCars.find(car => (car.evolutionProgress || 0) >= (car.evolutionThreshold || 100));
                if (evolvableCar) {
                  handleSelectCar(evolvableCar.id);
                }
              }} disabled={!sortedCars.some(car => (car.evolutionProgress || 0) >= (car.evolutionThreshold || 100))}>
                      View
                    </Button>
                  </div>
                  <div className="grid grid-cols-5 gap-1">
                    {sortedCars.map((car, carIndex) => <div key={carIndex} className={`h-2 rounded-full ${car.rarity === 'common' ? 'bg-rarity-common' : car.rarity === 'uncommon' ? 'bg-rarity-uncommon' : car.rarity === 'rare' ? 'bg-rarity-rare' : car.rarity === 'epic' ? 'bg-rarity-epic' : car.rarity === 'legendary' ? 'bg-rarity-legendary' : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500'}`}></div>)}
                    {/* Add empty slots to fill the grid */}
                    {Array.from({
                length: Math.max(0, 5 - sortedCars.length)
              }).map((_, i) => <div key={i} className="h-2 rounded-full bg-gray-700"></div>)}
                  </div>
                </motion.div>;
        }) : <div className="text-center text-gray-400 py-8">
              No car collections yet. Capture more cars to start evolving!
            </div>}
        </div>
      </div>
      {/* Evolution Modal */}
      {showModal && selectedCar && <EvolutionModal car={cars.find(c => c.id === selectedCar)!} evolvedCar={evolvedCar} onClose={handleCloseModal} onConfirm={evolvedCar ? handleCloseModal : handleEvolve} />}
    </div>;
};
export default EvolutionPage;
