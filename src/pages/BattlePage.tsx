import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, SwordIcon, TrophyIcon, ShieldIcon, UserIcon } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { Battle } from '../context/GameContext';
import BattleCard from '../components/battle/BattleCard';
import BattleArena from '../components/battle/BattleArena';
import Button from '../components/ui/Button';
const BattlePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cars,
    leaderboard,
    startBattle,
    userBattleStats,
    getBattleHistory
  } = useGame();
  const [selectedCarId, setSelectedCarId] = useState<string | null>(null);
  const [selectedOpponentId, setSelectedOpponentId] = useState<string | null>(null);
  const [battleMode, setBattleMode] = useState(false);
  const [battleHistory, setBattleHistory] = useState<Battle[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  // Get battle-ready cars (sort by rarity)
  const battleReadyCars = [...cars].sort((a, b) => {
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
  // Handle car selection
  const handleSelectCar = (carId: string) => {
    setSelectedCarId(carId);
  };
  // Handle opponent selection
  const handleSelectOpponent = (opponentId: string) => {
    setSelectedOpponentId(opponentId);
  };
  // Start a battle
  const handleStartBattle = async () => {
    if (!selectedCarId) return;
    setBattleMode(true);
  };
  // Handle battle completion
  const handleBattleComplete = (battle: Battle) => {
    // Add the battle to history
    setBattleHistory(prev => [battle, ...prev]);
    // Reset battle state
    setBattleMode(false);
    setSelectedCarId(null);
    setSelectedOpponentId(null);
  };
  // View battle history
  const handleViewHistory = () => {
    // Fetch battle history
    const history = getBattleHistory();
    setBattleHistory(history);
    setShowHistory(true);
  };
  // If in battle mode, show the battle arena
  if (battleMode && selectedCarId) {
    const playerCar = cars.find(car => car.id === selectedCarId)!;
    const opponent = selectedOpponentId ? leaderboard.find(entry => entry.id === selectedOpponentId) : leaderboard[Math.floor(Math.random() * leaderboard.length)];
    // Get a random opponent car (in a real app, this would be fetched from the opponent's garage)
    const opponentCar = cars[Math.floor(Math.random() * cars.length)];
    return <BattleArena playerCar={playerCar} opponentCar={opponentCar} onBattleComplete={handleBattleComplete} onCancel={() => setBattleMode(false)} />;
  }
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-r from-red-900 to-purple-900 p-4">
        <div className="flex items-center">
          <button onClick={() => navigate('/garage')} className="text-white mr-4">
            <ArrowLeftIcon size={24} />
          </button>
          <h1 className="text-white text-xl font-bold font-heading">
            Car Battles
          </h1>
        </div>
      </div>
      <div className="p-4">
        {/* Battle Stats */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} className="bg-gray-800 rounded-xl p-4 mb-6">
          <h2 className="text-white font-bold mb-3">Battle Stats</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-10 h-10 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-1">
                <TrophyIcon size={18} className="text-green-500" />
              </div>
              <div className="text-white text-lg font-bold">
                {userBattleStats.wins}
              </div>
              <div className="text-gray-400 text-xs">Wins</div>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-red-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-1">
                <ShieldIcon size={18} className="text-red-500" />
              </div>
              <div className="text-white text-lg font-bold">
                {userBattleStats.losses}
              </div>
              <div className="text-gray-400 text-xs">Losses</div>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-blue-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-1">
                <SwordIcon size={18} className="text-blue-500" />
              </div>
              <div className="text-white text-lg font-bold">
                {userBattleStats.rating}
              </div>
              <div className="text-gray-400 text-xs">Rating</div>
            </div>
          </div>
          <div className="mt-3 flex justify-between">
            <Button variant="ghost" className="text-sm" onClick={handleViewHistory}>
              Battle History
            </Button>
            {userBattleStats.winStreak > 1 && <div className="bg-yellow-500 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
                {userBattleStats.winStreak} Win Streak!
              </div>}
          </div>
        </motion.div>
        {showHistory ? <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-white text-lg font-bold font-heading">
                Battle History
              </h2>
              <Button variant="ghost" className="text-sm" onClick={() => setShowHistory(false)}>
                Back
              </Button>
            </div>
            {battleHistory.length > 0 ? <div className="space-y-4">
                {battleHistory.map((battle, index) => <motion.div key={battle.id} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: index * 0.1
          }} className="bg-gray-800 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div className="text-white font-bold">
                        {battle.winnerId === 'player1' ? 'Victory' : battle.winnerId === 'player2' ? 'Defeat' : 'Draw'}
                      </div>
                      <div className="text-gray-400 text-sm">
                        {new Date(battle.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-lg overflow-hidden">
                          <img src={battle.player1Car.image} alt={`${battle.player1Car.make} ${battle.player1Car.model}`} className="w-full h-full object-cover" />
                        </div>
                        <div className="ml-2">
                          <div className="text-white text-sm">
                            {battle.player1Car.make} {battle.player1Car.model}
                          </div>
                          <div className={`text-xs px-2 py-0.5 rounded-full inline-block mt-1 ${battle.player1Car.rarity === 'common' ? 'bg-rarity-common text-white' : battle.player1Car.rarity === 'uncommon' ? 'bg-rarity-uncommon text-white' : battle.player1Car.rarity === 'rare' ? 'bg-rarity-rare text-white' : battle.player1Car.rarity === 'epic' ? 'bg-rarity-epic text-white' : battle.player1Car.rarity === 'legendary' ? 'bg-rarity-legendary text-gray-900' : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white'}`}>
                            {battle.player1Car.rarity.toUpperCase()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center text-lg font-bold">
                        <span className={battle.winnerId === 'player1' ? 'text-green-500' : 'text-white'}>
                          {battle.stats.player1Score}
                        </span>
                        <span className="text-gray-500 mx-1">-</span>
                        <span className={battle.winnerId === 'player2' ? 'text-red-500' : 'text-white'}>
                          {battle.stats.player2Score}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <div className="mr-2 text-right">
                          <div className="text-white text-sm">
                            {battle.player2Car.make} {battle.player2Car.model}
                          </div>
                          <div className={`text-xs px-2 py-0.5 rounded-full inline-block mt-1 ${battle.player2Car.rarity === 'common' ? 'bg-rarity-common text-white' : battle.player2Car.rarity === 'uncommon' ? 'bg-rarity-uncommon text-white' : battle.player2Car.rarity === 'rare' ? 'bg-rarity-rare text-white' : battle.player2Car.rarity === 'epic' ? 'bg-rarity-epic text-white' : battle.player2Car.rarity === 'legendary' ? 'bg-rarity-legendary text-gray-900' : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white'}`}>
                            {battle.player2Car.rarity.toUpperCase()}
                          </div>
                        </div>
                        <div className="w-12 h-12 rounded-lg overflow-hidden">
                          <img src={battle.player2Car.image} alt={`${battle.player2Car.make} ${battle.player2Car.model}`} className="w-full h-full object-cover" />
                        </div>
                      </div>
                    </div>
                  </motion.div>)}
              </div> : <div className="text-center text-gray-400 py-8">
                No battle history yet. Start battling to build your record!
              </div>}
          </div> : <>
            {/* Select Your Car */}
            <div className="mb-6">
              <h2 className="text-white text-lg font-bold font-heading mb-3">
                Select Your Car
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {battleReadyCars.slice(0, 6).map(car => <BattleCard key={car.id} car={car} isSelected={selectedCarId === car.id} onClick={() => handleSelectCar(car.id)} showStats={selectedCarId === car.id} />)}
              </div>
            </div>
            {/* Select Opponent */}
            {selectedCarId && <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} className="mb-6">
                <h2 className="text-white text-lg font-bold font-heading mb-3">
                  Select Opponent
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {leaderboard.slice(0, 4).map(opponent => <motion.div key={opponent.id} className={`bg-gray-800 rounded-xl p-3 ${selectedOpponentId === opponent.id ? 'ring-2 ring-primary' : ''}`} whileHover={{
              scale: 1.02
            }} onClick={() => handleSelectOpponent(opponent.id)}>
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-full overflow-hidden">
                          <img src={opponent.avatar} alt={opponent.username} className="w-full h-full object-cover" />
                        </div>
                        <div className="ml-3">
                          <div className="text-white font-bold">
                            {opponent.username}
                          </div>
                          <div className="flex items-center text-gray-400 text-sm">
                            <UserIcon size={12} className="mr-1" />
                            Level {opponent.level}
                          </div>
                        </div>
                      </div>
                      {opponent.battleWins !== undefined && <div className="mt-2 flex justify-between text-xs text-gray-400">
                          <div>Wins: {opponent.battleWins}</div>
                          <div>Cars: {opponent.carCount}</div>
                        </div>}
                    </motion.div>)}
                  <motion.div className="bg-gray-800 rounded-xl p-3 flex items-center justify-center" whileHover={{
              scale: 1.02
            }} onClick={() => setSelectedOpponentId('random')}>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-2">
                        <SwordIcon size={20} className="text-primary" />
                      </div>
                      <div className="text-white font-bold">
                        Random Opponent
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>}
            {/* Battle Button */}
            {selectedCarId && <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }}>
                <Button variant="primary" className="w-full" onClick={handleStartBattle}>
                  Start Battle
                </Button>
              </motion.div>}
          </>}
      </div>
    </div>;
};
export default BattlePage;
