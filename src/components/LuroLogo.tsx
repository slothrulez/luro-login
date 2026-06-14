import React from 'react';

interface LuroLogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function LuroLogo({ className = '', iconOnly = false }: LuroLogoProps) {
  return (
    <div className={`flex items-center gap-3.5 ${className}`} id="luro-brand-logo">
      {/* Precision Vector SVG representation of the Luro Constellation Node logo */}
      <svg 
        viewBox="0 0 52 52" 
        className="w-12 h-12 text-white fill-current shrink-0"
        aria-hidden="true"
      >
        {/* Connecting lines radiating from the leftmost hub node */}
        <line x1="14" y1="23" x2="36" y2="29" stroke="currentColor" strokeWidth="0.75" opacity="0.85" />
        <line x1="14" y1="23" x2="23" y2="41" stroke="currentColor" strokeWidth="0.75" opacity="0.85" />
        <line x1="14" y1="23" x2="36" y2="41" stroke="currentColor" strokeWidth="0.75" opacity="0.85" />
        
        {/* Nodes (Constellation Stars) */}
        {/* Hub Node (Leftmost) */}
        <circle cx="14" cy="23" r="3.5" fill="currentColor" />
        {/* Right-Top Node */}
        <circle cx="36" cy="29" r="3.5" fill="currentColor" />
        {/* Left-Bottom Node */}
        <circle cx="23" cy="41" r="3.5" fill="currentColor" />
        {/* Right-Bottom Node */}
        <circle cx="36" cy="41" r="3.5" fill="currentColor" />
      </svg>
      
      {!iconOnly && (
        <span className="font-sans font-medium tracking-[-0.03em] text-3xl text-white lowercase">
          luro
        </span>
      )}
    </div>
  );
}
