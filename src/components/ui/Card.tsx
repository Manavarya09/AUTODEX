import React, { useState } from 'react';
import { motion } from 'framer-motion';
interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'rarity';
  rarity?: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  onClick?: () => void;
  className?: string;
  isFlippable?: boolean;
  backContent?: React.ReactNode;
}
const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  rarity = 'common',
  onClick,
  className = '',
  isFlippable = false,
  backContent
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  // Base card styles
  const baseStyles = 'rounded-xl overflow-hidden transition-all duration-300 bg-gray-800';
  // Rarity border styles
  const rarityStyles = variant === 'rarity' ? `border-2 border-rarity-${rarity}` : '';
  // Shadow styles based on rarity
  const shadowStyles = variant === 'rarity' ? `shadow-glow-${rarity}` : 'shadow-md hover:shadow-lg';
  // Combine all styles
  const cardStyles = `${baseStyles} ${rarityStyles} ${shadowStyles} ${className}`;
  const handleClick = () => {
    if (isFlippable) {
      setIsFlipped(!isFlipped);
    }
    if (onClick) {
      onClick();
    }
  };
  // Legendary sparkle effect
  const renderLegendarySparkle = () => {
    if (rarity === 'legendary') {
      return <div className="legendary-sparkle">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>;
    }
    return null;
  };
  if (isFlippable) {
    return <div className={`card-flip ${isFlipped ? 'flipped' : ''}`} onClick={handleClick}>
        <div className="card-flip-inner">
          <motion.div className={`card-flip-front ${cardStyles}`} whileHover={{
          scale: 1.02
        }}>
            {children}
            {renderLegendarySparkle()}
          </motion.div>
          <motion.div className={`card-flip-back ${cardStyles}`} whileHover={{
          scale: 1.02
        }}>
            {backContent}
          </motion.div>
        </div>
      </div>;
  }
  return <motion.div className={cardStyles} onClick={handleClick} whileHover={{
    scale: 1.02
  }}>
      {children}
      {renderLegendarySparkle()}
    </motion.div>;
};
export default Card;
