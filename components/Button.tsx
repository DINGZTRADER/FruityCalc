import React from 'react';
import { ButtonVariant } from '../types';

interface ButtonProps {
  label: string;
  variant: ButtonVariant;
  onClick: () => void;
  className?: string;
  large?: boolean; // For the equals button
}

const Button: React.FC<ButtonProps> = ({ label, variant, onClick, className = '', large = false }) => {
  
  // Base glossy styles + specific color variants
  const getVariantStyles = (v: ButtonVariant) => {
    switch (v) {
      case ButtonVariant.BLUE:
        return 'bg-blue-400 from-blue-300 to-blue-500 border-blue-600 text-white';
      case ButtonVariant.RED:
        return 'bg-red-500 from-red-400 to-red-600 border-red-700 text-white';
      case ButtonVariant.YELLOW:
        return 'bg-yellow-400 from-yellow-300 to-yellow-500 border-yellow-600 text-white';
      case ButtonVariant.GREEN:
        return 'bg-green-500 from-green-400 to-green-600 border-green-700 text-white';
      case ButtonVariant.PURPLE:
        return 'bg-purple-500 from-purple-400 to-purple-600 border-purple-700 text-white';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <button
      onClick={onClick}
      className={`
        relative group
        flex items-center justify-center
        rounded-2xl border-b-4
        font-bold shadow-lg
        active:border-b-0 active:translate-y-1
        transition-all duration-100 ease-in-out
        bg-gradient-to-b
        ${getVariantStyles(variant)}
        ${large ? 'text-4xl' : 'text-3xl'}
        ${className}
      `}
      style={{
        fontFamily: "'Patrick Hand', cursive",
        textShadow: '0px 2px 0px rgba(0,0,0,0.2)'
      }}
    >
      {/* Glossy Reflection Top */}
      <div className="absolute top-1 left-2 right-2 h-1/2 bg-gradient-to-b from-white/40 to-transparent rounded-t-xl pointer-events-none"></div>
      
      {/* Inner Highlight Bottom */}
      <div className="absolute bottom-2 left-4 right-4 h-1/3 bg-gradient-to-t from-black/5 to-transparent rounded-b-xl pointer-events-none"></div>

      <span className="relative z-10">{label}</span>
    </button>
  );
};

export default Button;
