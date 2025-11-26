import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "font-semibold rounded-lg transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-hg-red hover:bg-hg-redHover text-white shadow-lg shadow-red-900/20",
    secondary: "bg-hg-card hover:bg-neutral-700 text-white border border-neutral-700",
    outline: "border-2 border-hg-red text-hg-red hover:bg-hg-red hover:text-white",
    ghost: "bg-transparent hover:bg-white/5 text-hg-muted hover:text-white"
  };

  const sizes = "py-3 px-6 text-sm md:text-base";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};