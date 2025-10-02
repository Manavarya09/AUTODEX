import React from 'react';
import { motion } from 'framer-motion';
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
}
const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  fullWidth = false,
  disabled = false,
  loading = false,
  onClick,
  className = ''
}) => {
  // Base styles
  const baseStyles = 'font-medium rounded-lg transition-all duration-200 flex items-center justify-center';
  // Size styles
  const sizeStyles = {
    sm: 'text-sm py-1.5 px-3',
    md: 'text-base py-2 px-4',
    lg: 'text-lg py-2.5 px-6'
  };
  // Variant styles
  const variantStyles = {
    primary: 'bg-primary hover:bg-primary-dark text-white shadow-md hover:shadow-lg',
    secondary: 'bg-secondary hover:bg-secondary-dark text-white shadow-md hover:shadow-lg',
    ghost: 'bg-transparent hover:bg-gray-700 text-white',
    outline: 'bg-transparent border border-gray-600 hover:border-white text-white hover:bg-gray-700'
  };
  // Width styles
  const widthStyles = fullWidth ? 'w-full' : '';
  // Disabled styles
  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';
  // Combine all styles
  const buttonStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyles} ${disabledStyles} ${className}`;
  return <motion.button className={buttonStyles} onClick={onClick} disabled={disabled || loading} whileHover={!disabled && !loading ? {
    scale: 1.02
  } : {}} whileTap={!disabled && !loading ? {
    scale: 0.98
  } : {}}>
      {loading ? <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
          <span>Loading...</span>
        </div> : <>
          {icon && iconPosition === 'left' && <span className="mr-2">{icon}</span>}
          {children}
          {icon && iconPosition === 'right' && <span className="ml-2">{icon}</span>}
        </>}
    </motion.button>;
};
export default Button;
