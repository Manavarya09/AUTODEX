import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, TrophyIcon, CheckIcon, ClockIcon } from 'lucide-react';
import { useGame } from '../context/GameContext';
import AchievementCard from '../components/achievements/AchievementCard';
import ProgressBar from '../components/ui/ProgressBar';
const AchievementsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    achievements,
    getAchievementProgress
  } = useGame();
  const [filterCompleted, setFilterCompleted] = useState<boolean | null>(null);
  // Get sorted achievements
  const sortedAchievements = getAchievementProgress();
  // Apply filter
  const filteredAchievements = filterCompleted === null ? sortedAchievements : sortedAchievements.filter(a => a.completed === filterCompleted);
  // Calculate overall progress
  const totalAchievements = achievements.length;
  const completedAchievements = achievements.filter(a => a.completed).length;
  const completionPercentage = Math.round(completedAchievements / totalAchievements * 100);
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-r from-yellow-700 to-purple-800 p-4">
        <div className="flex items-center">
          <button onClick={() => navigate('/profile')} className="text-white mr-4">
            <ArrowLeftIcon size={24} />
          </button>
          <h1 className="text-white text-xl font-bold font-heading">
            Achievements
          </h1>
        </div>
      </div>
      <div className="p-4">
        {/* Progress Overview */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} className="bg-gray-800 rounded-xl p-4 mb-6">
          <div className="flex items-center mb-3">
            <div className="w-12 h-12 bg-yellow-500 bg-opacity-20 rounded-full flex items-center justify-center mr-3">
              <TrophyIcon size={24} className="text-yellow-500" />
            </div>
            <div className="flex-1">
              <h2 className="text-white font-bold">Achievement Progress</h2>
              <div className="text-gray-400 text-sm">
                {completedAchievements} of {totalAchievements} completed
              </div>
            </div>
          </div>
          <ProgressBar value={completedAchievements} max={totalAchievements} color="primary" height="md" showLabel={true} labelPosition="right" />
          {completedAchievements === totalAchievements && <div className="mt-3 text-center text-yellow-400 font-bold">
              Congratulations! You've completed all achievements!
            </div>}
        </motion.div>
        {/* Filter tabs */}
        <div className="flex space-x-2 mb-4">
          <button onClick={() => setFilterCompleted(null)} className={`px-3 py-1 rounded-full text-sm ${filterCompleted === null ? 'bg-primary text-white' : 'bg-gray-700 text-gray-300'}`}>
            All
          </button>
          <button onClick={() => setFilterCompleted(true)} className={`px-3 py-1 rounded-full text-sm flex items-center ${filterCompleted === true ? 'bg-green-600 text-white' : 'bg-gray-700 text-gray-300'}`}>
            <CheckIcon size={14} className="mr-1" />
            Completed
          </button>
          <button onClick={() => setFilterCompleted(false)} className={`px-3 py-1 rounded-full text-sm flex items-center ${filterCompleted === false ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300'}`}>
            <ClockIcon size={14} className="mr-1" />
            In Progress
          </button>
        </div>
        {/* Achievements Grid */}
        <div className="grid grid-cols-1 gap-6">
          {filteredAchievements.map((achievement, index) => <motion.div key={achievement.id} initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: index * 0.1
        }}>
              <AchievementCard achievement={achievement} />
            </motion.div>)}
        </div>
        {filteredAchievements.length === 0 && <div className="text-center text-gray-400 py-8">
            {filterCompleted === true ? "You haven't completed any achievements yet. Keep playing to unlock them!" : filterCompleted === false ? "All achievements completed! You're a master collector!" : 'No achievements available.'}
          </div>}
      </div>
    </div>;
};
export default AchievementsPage;
