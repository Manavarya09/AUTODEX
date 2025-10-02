import React from 'react';
import { motion } from 'framer-motion';
interface FloatingActionButtonProps {
  icon: React.ReactNode;
  onClick: () => void;
  color?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
  className?: string;
}
const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  icon,
  onClick,
  color = 'primary',
  size = 'md',
  glow = false,
  className = ''
}) => {
  // Size styles
  const sizeStyles = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-14 h-14 text-base',
    lg: 'w-16 h-16 text-lg'
  };
  // Color styles
  const colorStyles = {
    primary: 'fab-primary',
    secondary: 'fab-secondary'
  };
  // Glow effect
  const glowStyles = glow ? 'fab-glow' : '';
  // Combine all styles
  const fabStyles = `fab ${sizeStyles[size]} ${colorStyles[color]} ${glowStyles} ${className}`;
  return <motion.button className={fabStyles} onClick={onClick} whileHover={{
    scale: 1.05
  }} whileTap={{
    scale: 0.95
  }} initial={{
    scale: 0.9,
    opacity: 0
  }} animate={{
    scale: 1,
    opacity: 1
  }} transition={{
    type: 'spring',
    stiffness: 300,
    damping: 20
  }}>
      {icon}
    </motion.button>;
};
export default FloatingActionButton;
