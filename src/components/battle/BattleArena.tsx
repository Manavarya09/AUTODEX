import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeftIcon, SwordIcon, ShieldIcon, ZapIcon, TrophyIcon } from 'lucide-react';
import { Car, Battle } from '../../context/GameContext';
import BattleCard from './BattleCard';
import Button from '../ui/Button';
import ProgressBar from '../ui/ProgressBar';
import confetti from 'canvas-confetti';
interface BattleArenaProps {
  playerCar: Car;
  opponentCar: Car;
  onBattleComplete: (battle: Battle) => void;
  onCancel: () => void;
}
const BattleArena: React.FC<BattleArenaProps> = ({
  playerCar,
  opponentCar,
  onBattleComplete,
  onCancel
}) => {
  const [currentRound, setCurrentRound] = useState(0);
  const [rounds, setRounds] = useState<Battle['stats']['rounds']>([]);
  const [battleStarted, setBattleStarted] = useState(false);
  const [battleEnded, setBattleEnded] = useState(false);
  const [winner, setWinner] = useState<'player1' | 'player2' | 'tie' | null>(null);
  const [playerScore, setPlayerScore] = useState(0);
  const [opponentScore, setOpponentScore] = useState(0);
  const [currentStat, setCurrentStat] = useState<keyof Car['stats'] | null>(null);
  // Battle stats in order
  const battleStats: Array<{
    stat: keyof Car['stats'];
    label: string;
    icon: React.ReactNode;
  }> = [{
    stat: 'speed',
    label: 'Speed',
    icon: <ZapIcon size={16} className="text-blue-400" />
  }, {
    stat: 'power',
    label: 'Power',
    icon: <SwordIcon size={16} className="text-red-400" />
  }, {
    stat: 'handling',
    label: 'Handling',
    icon: <ShieldIcon size={16} className="text-green-400" />
  }, {
    stat: 'popularity',
    label: 'Popularity',
    icon: <TrophyIcon size={16} className="text-yellow-400" />
  }, {
    stat: 'collectibility',
    label: 'Collectibility',
    icon: <TrophyIcon size={16} className="text-purple-400" />
  }];
  // Start battle after initial animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setBattleStarted(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  // Process rounds
  useEffect(() => {
    if (!battleStarted || currentRound >= battleStats.length) return;
    const stat = battleStats[currentRound].stat;
    setCurrentStat(stat);
    const timer = setTimeout(() => {
      // Get stat values
      const player1Value = playerCar.stats?.[stat] || 0;
      const player2Value = opponentCar.stats?.[stat] || 0;
      // Determine winner of this round
      let roundWinner: 'player1' | 'player2' | 'tie' = 'tie';
      if (player1Value > player2Value) roundWinner = 'player1';else if (player2Value > player1Value) roundWinner = 'player2';
      // Update scores
      if (roundWinner === 'player1') setPlayerScore(prev => prev + 1);else if (roundWinner === 'player2') setOpponentScore(prev => prev + 1);
      // Add round to results
      const newRound = {
        type: stat,
        player1Value,
        player2Value,
        winner: roundWinner
      };
      setRounds(prev => [...prev, newRound]);
      // Move to next round or end battle
      if (currentRound < battleStats.length - 1) {
        setCurrentRound(prev => prev + 1);
      } else {
        // Battle ended, determine winner
        setTimeout(() => {
          const finalWinner = playerScore + (roundWinner === 'player1' ? 1 : 0) > opponentScore + (roundWinner === 'player2' ? 1 : 0) ? 'player1' : opponentScore + (roundWinner === 'player2' ? 1 : 0) > playerScore + (roundWinner === 'player1' ? 1 : 0) ? 'player2' : 'tie';
          setWinner(finalWinner);
          setBattleEnded(true);
          // Trigger confetti if player wins
          if (finalWinner === 'player1') {
            confetti({
              particleCount: 100,
              spread: 70,
              origin: {
                y: 0.6
              }
            });
          }
          // Create battle record
          const battle: Battle = {
            id: `battle-${Date.now()}`,
            player1Id: 'player',
            player2Id: 'opponent',
            player1Car: playerCar,
            player2Car: opponentCar,
            winnerId: finalWinner === 'tie' ? null : finalWinner,
            date: new Date(),
            stats: {
              player1Score: playerScore + (roundWinner === 'player1' ? 1 : 0),
              player2Score: opponentScore + (roundWinner === 'player2' ? 1 : 0),
              rounds: [...rounds, newRound]
            }
          };
          // Wait a bit before completing
          setTimeout(() => {
            onBattleComplete(battle);
          }, 3000);
        }, 1000);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [battleStarted, currentRound, playerCar, opponentCar, playerScore, opponentScore, rounds, battleStats, onBattleComplete]);
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-r from-red-900 to-purple-900 p-4">
        <div className="flex items-center">
          <button onClick={onCancel} className="text-white mr-4">
            <ArrowLeftIcon size={24} />
          </button>
          <h1 className="text-white text-xl font-bold font-heading">
            Battle Arena
          </h1>
        </div>
      </div>
      <div className="p-4">
        {/* Battle header with scores */}
        <div className="flex justify-between items-center mb-4">
          <div className="text-white font-bold text-lg">{playerScore}</div>
          <div className="text-center">
            <div className="bg-red-500 bg-opacity-20 text-red-400 px-3 py-1 rounded-full text-sm font-bold flex items-center">
              <SwordIcon size={16} className="mr-1" />
              {battleStarted ? battleStats[Math.min(currentRound, battleStats.length - 1)].label : 'Battle Starting'}
            </div>
          </div>
          <div className="text-white font-bold text-lg">{opponentScore}</div>
        </div>
        {/* Cars in battle */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="relative">
            <BattleCard car={playerCar} showStats={true} highlightStat={currentStat || undefined} />
            {rounds.map((round, index) => round.winner === 'player1' && <motion.div key={index} initial={{
            scale: 0,
            opacity: 0
          }} animate={{
            scale: 1,
            opacity: 1
          }} className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                    +1
                  </motion.div>)}
          </div>
          <div className="relative">
            <BattleCard car={opponentCar} showStats={true} highlightStat={currentStat || undefined} />
            {rounds.map((round, index) => round.winner === 'player2' && <motion.div key={index} initial={{
            scale: 0,
            opacity: 0
          }} animate={{
            scale: 1,
            opacity: 1
          }} className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                    +1
                  </motion.div>)}
          </div>
        </div>
        {/* Battle progress */}
        <div className="bg-gray-800 rounded-xl p-4 mb-6">
          <h3 className="text-white font-bold mb-3">Battle Progress</h3>
          {battleStats.map((statInfo, index) => {
          const round = rounds[index];
          const isCurrentRound = index === currentRound && battleStarted && !battleEnded;
          const isPastRound = index < currentRound;
          return <div key={index} className={`mb-3 ${isPastRound ? 'opacity-70' : ''}`}>
                <div className="flex items-center justify-between mb-1">
                  <div className={`flex items-center ${isCurrentRound ? 'text-primary font-bold' : 'text-white'}`}>
                    {statInfo.icon}
                    <span className="ml-1">{statInfo.label}</span>
                  </div>
                  {round && <div className={`text-xs font-bold px-2 py-0.5 rounded ${round.winner === 'player1' ? 'bg-green-500 bg-opacity-20 text-green-400' : round.winner === 'player2' ? 'bg-red-500 bg-opacity-20 text-red-400' : 'bg-gray-500 bg-opacity-20 text-gray-400'}`}>
                      {round.winner === 'player1' ? 'WIN' : round.winner === 'player2' ? 'LOSE' : 'TIE'}
                    </div>}
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-12 text-right text-white text-sm font-bold">
                    {round ? round.player1Value : playerCar.stats?.[statInfo.stat] || '?'}
                  </div>
                  <div className="flex-1">
                    <AnimatePresence>
                      {isCurrentRound && <motion.div initial={{
                    scaleX: 0
                  }} animate={{
                    scaleX: 1
                  }} transition={{
                    duration: 2
                  }} className="h-2 bg-primary rounded-full" />}
                    </AnimatePresence>
                    {!isCurrentRound && round && <div className="relative h-2 bg-gray-700 rounded-full">
                        <div className={`absolute left-0 top-0 h-2 rounded-full ${round.winner === 'player1' ? 'bg-green-500' : round.winner === 'player2' ? 'bg-red-500' : 'bg-gray-500'}`} style={{
                    width: `${Math.max(round.player1Value / (round.player1Value + round.player2Value) * 100, 10)}%`
                  }} />
                      </div>}
                    {!isCurrentRound && !round && <div className="h-2 bg-gray-700 rounded-full" />}
                  </div>
                  <div className="w-12 text-white text-sm font-bold">
                    {round ? round.player2Value : opponentCar.stats?.[statInfo.stat] || '?'}
                  </div>
                </div>
              </div>;
        })}
        </div>
        {/* Battle result */}
        <AnimatePresence>
          {battleEnded && <motion.div initial={{
          opacity: 0,
          scale: 0.8
        }} animate={{
          opacity: 1,
          scale: 1
        }} exit={{
          opacity: 0
        }} className={`bg-opacity-20 rounded-xl p-6 text-center ${winner === 'player1' ? 'bg-green-500 text-green-400' : winner === 'player2' ? 'bg-red-500 text-red-400' : 'bg-gray-500 text-gray-400'}`}>
              <h2 className="text-2xl font-bold mb-2">
                {winner === 'player1' ? 'VICTORY!' : winner === 'player2' ? 'DEFEAT!' : 'DRAW!'}
              </h2>
              <p className="text-white">
                {winner === 'player1' ? 'Your car won the battle!' : winner === 'player2' ? "Your opponent's car won this time." : 'The battle ended in a tie.'}
              </p>
              <div className="mt-4 text-xl font-bold">
                {playerScore} - {opponentScore}
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>
    </div>;
};
export default BattleArena;
