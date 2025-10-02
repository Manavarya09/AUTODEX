import React from 'react';
interface RarityMeterProps {
  leftValue: number;
  rightValue: number;
  className?: string;
}
const RarityMeter: React.FC<RarityMeterProps> = ({
  leftValue,
  rightValue,
  className = ''
}) => {
  // Calculate the balance percentage (0-100)
  // 0 = completely left, 100 = completely right, 50 = balanced
  const total = leftValue + rightValue;
  const balancePercentage = total === 0 ? 50 : Math.round(rightValue / total * 100);
  // Determine fairness status
  let fairnessStatus = 'Balanced';
  let statusColor = 'text-green-400';
  if (balancePercentage < 40) {
    fairnessStatus = 'Left Favored';
    statusColor = 'text-yellow-400';
  } else if (balancePercentage > 60) {
    fairnessStatus = 'Right Favored';
    statusColor = 'text-yellow-400';
  }
  // Highly unbalanced
  if (balancePercentage < 25 || balancePercentage > 75) {
    statusColor = 'text-red-400';
  }
  return <div className={`w-full ${className}`}>
      <div className="flex justify-between mb-1">
        <span className="text-xs text-gray-400">Left</span>
        <span className={`text-xs font-medium ${statusColor}`}>
          {fairnessStatus}
        </span>
        <span className="text-xs text-gray-400">Right</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" style={{
        width: `${balancePercentage}%`
      }} />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-gray-400">{leftValue} points</span>
        <span className="text-xs text-gray-400">{rightValue} points</span>
      </div>
    </div>;
};
export default RarityMeter;
