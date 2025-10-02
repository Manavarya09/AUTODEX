import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { TrophyIcon, MapPinIcon, StarIcon, AwardIcon, CrownIcon } from 'lucide-react';
import ProgressBar from '../components/ui/ProgressBar';
import Badge from '../components/ui/Badge';
const LeaderboardPage: React.FC = () => {
  const {
    leaderboard
  } = useGame();
  const [activeTab, setActiveTab] = useState<'global' | 'local'>('global');
  // For demo, we'll use the same leaderboard for both global and local
  const displayLeaderboard = leaderboard;
  // Get rarity color class
  const getRarityColorClass = (level: number) => {
    if (level >= 15) return 'text-rarity-legendary';
    if (level >= 10) return 'text-rarity-epic';
    if (level >= 7) return 'text-rarity-rare';
    if (level >= 4) return 'text-rarity-uncommon';
    return 'text-rarity-common';
  };
  // Get badge for top players
  const getPositionBadge = (position: number) => {
    if (position === 1) {
      return <div className="absolute -top-1 -right-1 bg-rarity-legendary rounded-full p-1 shadow-glow-legendary">
          <CrownIcon size={14} className="text-gray-900" />
        </div>;
    }
    if (position === 2) {
      return <div className="absolute -top-1 -right-1 bg-rarity-epic rounded-full p-1 shadow-glow-epic">
          <AwardIcon size={14} className="text-white" />
        </div>;
    }
    if (position === 3) {
      return <div className="absolute -top-1 -right-1 bg-rarity-rare rounded-full p-1 shadow-glow-rare">
          <StarIcon size={14} className="text-white" />
        </div>;
    }
    return null;
  };
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-4">
        <h1 className="text-white text-xl font-bold font-heading mb-4">
          Leaderboards
        </h1>
        <div className="flex border-b border-gray-700">
          <button onClick={() => setActiveTab('global')} className={`flex-1 py-2 text-center font-medium text-sm ${activeTab === 'global' ? 'text-primary border-b-2 border-primary' : 'text-gray-400'}`}>
            <TrophyIcon size={16} className="inline mr-1" />
            Global
          </button>
          <button onClick={() => setActiveTab('local')} className={`flex-1 py-2 text-center font-medium text-sm ${activeTab === 'local' ? 'text-primary border-b-2 border-primary' : 'text-gray-400'}`}>
            <MapPinIcon size={16} className="inline mr-1" />
            Local
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-6 shadow-lg">
          {/* Top 3 podium */}
          <div className="bg-gradient-to-b from-gray-700 to-gray-800 p-6">
            <div className="flex items-end justify-center">
              {displayLeaderboard.slice(0, 3).map((entry, index) => {
              const position = index + 1;
              const height = position === 1 ? 'h-32' : position === 2 ? 'h-24' : 'h-20';
              const medalColor = position === 1 ? 'bg-rarity-legendary text-gray-900' : position === 2 ? 'bg-rarity-epic text-white' : 'bg-rarity-rare text-white';
              return <motion.div key={entry.id} className={`flex flex-col items-center ${position === 1 ? 'order-2 mx-6 z-10' : position === 2 ? 'order-1' : 'order-3'}`} initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.4,
                delay: position * 0.1
              }}>
                    <div className="mb-3">
                      <div className="relative">
                        <div className={`w-16 h-16 rounded-full overflow-hidden border-2 ${position === 1 ? 'border-rarity-legendary' : position === 2 ? 'border-rarity-epic' : 'border-rarity-rare'}`}>
                          <img src={entry.avatar} alt={entry.username} className="w-full h-full object-cover" />
                        </div>
                        <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full ${medalColor} flex items-center justify-center font-bold shadow-lg`}>
                          {position}
                        </div>
                      </div>
                    </div>
                    <div className="text-center mb-2">
                      <p className="text-white font-bold font-heading">
                        {entry.username}
                      </p>
                      <div className="flex items-center justify-center mt-1">
                        <Badge variant="default" className="bg-gray-700">
                          <span className={getRarityColorClass(entry.level)}>
                            Lvl {entry.level}
                          </span>
                        </Badge>
                      </div>
                    </div>
                    <div className={`${height} w-20 bg-gray-700 rounded-t-lg flex flex-col items-center justify-end p-2 relative`}>
                      {position === 1 && <div className="absolute top-0 left-0 right-0 flex justify-center">
                          <CrownIcon className="text-rarity-legendary" size={18} />
                        </div>}
                      <p className="text-white font-bold">{entry.score}</p>
                      <p className="text-gray-400 text-xs">points</p>
                    </div>
                  </motion.div>;
            })}
            </div>
          </div>
          {/* Rest of leaderboard */}
          <div className="p-2">
            <div className="bg-gray-700 bg-opacity-30 rounded-lg">
              {displayLeaderboard.slice(3).map((entry, index) => {
              const position = index + 4; // Start from 4th place
              return <motion.div key={entry.id} initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.2,
                delay: index * 0.05 + 0.3
              }} className="flex items-center p-3 border-b border-gray-700 last:border-0">
                    <div className="w-8 text-center font-bold text-gray-400">
                      {position}
                    </div>
                    <div className="w-10 h-10 rounded-full overflow-hidden mx-3 relative">
                      <img src={entry.avatar} alt={entry.username} className="w-full h-full object-cover" />
                      {getPositionBadge(position)}
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{entry.username}</p>
                      <div className="flex items-center">
                        <div className={`text-xs rounded-full px-2 py-0.5 bg-gray-700 mr-2 ${getRarityColorClass(entry.level)}`}>
                          Lvl {entry.level}
                        </div>
                        <p className="text-gray-400 text-xs">
                          {entry.carCount} cars
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">{entry.score}</p>
                      <p className="text-gray-400 text-xs">points</p>
                    </div>
                  </motion.div>;
            })}
            </div>
          </div>
        </div>
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.3,
        delay: 0.6
      }} className="bg-gray-800 rounded-xl p-4 shadow-lg">
          <h3 className="text-white font-bold font-heading mb-3">Your Stats</h3>
          <div className="flex items-center py-3">
            <div className="w-8 text-center font-bold text-primary">#4</div>
            <div className="w-10 h-10 rounded-full overflow-hidden mx-3 border-2 border-primary">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="You" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="text-white font-medium">You</p>
              <div className="flex items-center">
                <div className="bg-gray-700 text-primary text-xs rounded-full px-2 py-0.5 mr-2">
                  Lvl 5
                </div>
                <p className="text-gray-400 text-xs">5 cars</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white font-bold">5900</p>
              <p className="text-gray-400 text-xs">points</p>
            </div>
          </div>
          <div className="mt-4 bg-gray-700 bg-opacity-30 rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white">Level Progress</span>
              <span className="text-gray-400 text-sm">5 → 6</span>
            </div>
            <ProgressBar value={750} max={1000} color="primary" height="md" showLabel={true} labelPosition="top" />
            <p className="text-gray-400 text-sm mt-3">
              You need 900 more points to reach rank #3
            </p>
          </div>
        </motion.div>
      </div>
    </div>;
};
export default LeaderboardPage;
