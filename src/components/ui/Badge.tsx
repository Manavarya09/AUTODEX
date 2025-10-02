import React from 'react';
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'rarity';
  rarity?: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}
const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  rarity = 'common',
  size = 'md',
  className = ''
}) => {
  // Base badge styles
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full';
  // Size styles
  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-0.75',
    lg: 'text-base px-3 py-1'
  };
  // Variant styles
  const variantStyles = variant === 'default' ? 'bg-gray-700 text-white' : `badge-${rarity}`;
  // Combine all styles
  const badgeStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles} ${className}`;
  return <span className={badgeStyles}>{children}</span>;
};
export default Badge;
