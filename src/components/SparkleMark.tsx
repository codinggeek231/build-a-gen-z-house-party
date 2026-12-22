import React from 'react';

interface SparkleMarkProps {
  className?: string;
  size?: number;
  fill?: string;
}

export const SparkleMark: React.FC<SparkleMarkProps> = ({
  className = '',
  size = 24,
  fill = 'currentColor',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 1C16.7 10.6 21.4 15.3 31 16C21.4 16.7 16.7 21.4 16 31C15.3 21.4 10.6 16.7 1 16C10.6 15.3 15.3 10.6 16 1Z"
      fill={fill}
    />
  </svg>
);

export const EqBars: React.FC<{ active: boolean; color?: string; className?: string }> = ({
  active,
  color = 'bg-[#D9FF66]',
  className = '',
}) => (
  <div className={`flex items-end gap-[2.5px] h-4 ${className}`} aria-hidden="true">
    {[0, 0.18, 0.08, 0.28].map((delay, idx) => (
      <span
        key={idx}
        className={`w-[3px] rounded-full ${color} ${active ? 'eq-bar' : 'h-[35%] opacity-60'}`}
        style={active ? { animationDelay: `${delay}s` } : undefined}
      />
    ))}
  </div>
);
