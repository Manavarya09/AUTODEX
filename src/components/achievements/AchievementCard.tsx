import React from 'react';
import { motion } from 'framer-motion';
import { CheckIcon, LockIcon, TrophyIcon } from 'lucide-react';
import { Achievement } from '../../context/GameContext';
import ProgressBar from '../ui/ProgressBar';
interface AchievementCardProps {
  achievement: Achievement;
  compact?: boolean;
}
const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  compact = false
}) => {
  // Calculate progress percentage
  const progressPercentage = Math.min(100, Math.round(achievement.progress / achievement.requirement.count * 100));
  // Get animation class based on badge animation type
  const getBadgeAnimationClass = () => {
    switch (achievement.badgeAnimation) {
      case 'pulse':
        return 'animate-pulse';
      case 'spin':
        return 'animate-spin';
      case 'sparkle':
        return 'animate-sparkle';
      case 'glow':
        return 'animate-pulse shadow-lg';
      case 'bounce':
        return 'animate-bounce';
      default:
        return '';
    }
  };
  if (compact) {
    return <motion.div className={`bg-gray-800 rounded-lg p-3 ${achievement.completed ? 'border border-primary' : ''}`} whileHover={{
      scale: 1.02
    }} initial={{
      opacity: 0,
      y: 10
    }} animate={{
      opacity: 1,
      y: 0
    }}>
        <div className="flex items-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${achievement.completed ? 'bg-primary bg-opacity-20' : 'bg-gray-700'}`}>
            {achievement.completed ? <CheckIcon size={18} className="text-primary" /> : <LockIcon size={18} className="text-gray-500" />}
          </div>
          <div className="flex-1">
            <h3 className="text-white text-sm font-bold line-clamp-1">
              {achievement.title}
            </h3>
            <ProgressBar value={achievement.progress} max={achievement.requirement.count} color={achievement.completed ? 'primary' : 'gray'} height="sm" className="mt-1" />
          </div>
        </div>
      </motion.div>;
  }
  return <motion.div className={`bg-gray-800 rounded-xl overflow-hidden shadow-lg ${achievement.completed ? 'border border-primary' : ''}`} whileHover={{
    scale: 1.01
  }} initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.3
  }}>
      <div className="h-32 relative">
        <img src={achievement.image} alt={achievement.title} className={`w-full h-full object-cover ${!achievement.completed ? 'filter grayscale opacity-60' : ''}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        {/* Badge in corner if completed */}
        {achievement.completed && <div className="absolute top-3 right-3">
            <motion.div className={`w-10 h-10 rounded-full bg-primary flex items-center justify-center ${getBadgeAnimationClass()}`}>
              <TrophyIcon size={18} className="text-white" />
            </motion.div>
          </div>}
        {/* Lock icon if not completed */}
        {!achievement.completed && <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-black bg-opacity-50 rounded-full p-3">
              <LockIcon size={24} className="text-gray-400" />
            </div>
          </div>}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-white text-lg font-bold">{achievement.title}</h2>
          {achievement.completed && achievement.unlockedAt && <span className="text-gray-400 text-xs">
              Unlocked: {new Date(achievement.unlockedAt).toLocaleDateString()}
            </span>}
        </div>
        <p className="text-gray-400 text-sm mb-4">{achievement.description}</p>
        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-400">Progress</span>
            <span className="text-white">
              {achievement.progress}/{achievement.requirement.count}
            </span>
          </div>
          <ProgressBar value={achievement.progress} max={achievement.requirement.count} color={achievement.completed ? 'primary' : 'gray'} height="md" />
        </div>
        {/* Reward */}
        <div className="bg-gray-700 rounded-lg p-3">
          <h3 className="text-white text-sm font-bold mb-2">Reward</h3>
          <div className="flex items-center">
            <div className="bg-primary bg-opacity-20 rounded-full p-1 mr-2">
              <TrophyIcon size={16} className="text-primary" />
            </div>
            <span className="text-gray-300 text-sm">
              {achievement.reward.xp} XP
            </span>
            {achievement.reward.badge && <div className="ml-4 bg-gray-600 rounded-full px-2 py-0.5 text-xs text-white">
                Badge: {achievement.reward.badge}
              </div>}
          </div>
        </div>
      </div>
    </motion.div>;
};
export default AchievementCard;
