import React from 'react';

interface MatchYourCourseLogoProps {
  size?: number | string;
  className?: string;
  color?: string;
}

const MatchYourCourseLogo: React.FC<MatchYourCourseLogoProps> = ({ size = 24, className = "", color = "currentColor" }) => {
  const fontSize = typeof size === 'number' ? `${size}px` : size;
  return (
    <div 
      className={`font-serif font-black tracking-tighter ${className}`}
      style={{ fontSize, color: color, letterSpacing: '-0.05em' }}
    >
      MATCH YOUR COURSE
    </div>
  );
};

export default MatchYourCourseLogo;
