import React from 'react';

interface TruncatedLabelProps {
  children: string;
  className?: string;
}

export const TruncatedLabel: React.FC<TruncatedLabelProps> = ({ children, className = "" }) => {
  return (
    <span 
      className={`truncate block cursor-help ${className}`} 
      title={children}
    >
      {children}
    </span>
  );
};
