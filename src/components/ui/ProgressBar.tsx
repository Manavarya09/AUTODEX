import React from 'react';
interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  height?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  labelPosition?: 'top' | 'right' | 'inside';
  className?: string;
}
const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max,
  color = 'primary',
  height = 'md',
  showLabel = false,
  labelPosition = 'top',
  className = ''
}) => {
  // Calculate percentage
  const percentage = Math.min(100, Math.max(0, value / max * 100));
  // Height styles
  const heightStyles = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3'
  };
  // Color styles
  const colorMap: Record<string, string> = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    common: 'bg-rarity-common',
    uncommon: 'bg-rarity-uncommon',
    rare: 'bg-rarity-rare',
    epic: 'bg-rarity-epic',
    legendary: 'bg-rarity-legendary'
  };
  const colorStyle = colorMap[color] || 'bg-primary';
  // Label content
  const labelContent = `${value}/${max}`;
  // Render label based on position
  const renderLabel = () => {
    if (!showLabel) return null;
    switch (labelPosition) {
      case 'top':
        return <div className="text-xs text-gray-400 mb-1">{labelContent}</div>;
      case 'right':
        return <div className="text-xs text-gray-400 ml-2">{labelContent}</div>;
      case 'inside':
        return <div className="absolute inset-0 flex items-center justify-center text-xs text-white font-medium" style={{
          textShadow: '0px 0px 2px rgba(0, 0, 0, 0.5)'
        }}>
            {labelContent}
          </div>;
      default:
        return null;
    }
  };
  return <div className={`flex items-center ${className}`}>
      <div className="flex-1">
        {labelPosition === 'top' && renderLabel()}
        <div className={`progress-bar ${heightStyles[height]} relative`}>
          <div className={`progress-fill ${colorStyle}`} style={{
          width: `${percentage}%`
        }} />
          {labelPosition === 'inside' && renderLabel()}
        </div>
      </div>
      {labelPosition === 'right' && renderLabel()}
    </div>;
};
export default ProgressBar;
