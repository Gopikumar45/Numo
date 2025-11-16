
import React from 'react';

interface CalculatorButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({ label, onClick, className = '' }) => {
  const baseClasses =
    'flex items-center justify-center h-16 w-full rounded-full text-2xl font-medium focus:outline-none transition duration-200 ease-in-out transform active:scale-95';

  const handleClick = () => {
    // Provide haptic feedback on touch devices if the API is available
    if ('vibrate' in navigator) {
      navigator.vibrate(20); // A short vibration for tap feedback
    }
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      className={`${baseClasses} ${className}`}
      aria-label={label}
    >
      {label}
    </button>
  );
};

export default CalculatorButton;
