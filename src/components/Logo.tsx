import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "h-8 w-8" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Sleek Blue Gradient for Background and Ring */}
        <linearGradient id="logoBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f2e59" />
          <stop offset="100%" stopColor="#1a4f8a" />
        </linearGradient>

        {/* Vibrant Sunset Orange Gradient for the Data Bars */}
        <linearGradient id="logoOrangeGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>

        {/* Bright Cyan-Blue Accent Gradient for the Trend Arrow */}
        <linearGradient id="logoArrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>

      {/* Outer Glow Ring */}
      <circle cx="100" cy="100" r="92" fill="none" stroke="url(#logoBlueGrad)" strokeWidth="4" opacity="0.15" />

      {/* Main Outer Circle Rim */}
      <circle cx="100" cy="100" r="84" fill="none" stroke="url(#logoBlueGrad)" strokeWidth="8" />

      {/* Inner White Gap Circle (Creates that distinct premium badge look) */}
      <circle cx="100" cy="100" r="78" fill="#ffffff" />

      {/* Central Dark Blue Circular Base */}
      <circle cx="100" cy="100" r="74" fill="url(#logoBlueGrad)" />

      {/* Bar 1 (Left - Shortest) */}
      <rect x="94" y="90" width="14" height="40" rx="3" fill="url(#logoOrangeGrad)" />

      {/* Bar 2 (Middle - Medium) */}
      <rect x="116" y="70" width="14" height="60" rx="3" fill="url(#logoOrangeGrad)" />

      {/* Bar 3 (Right - Tallest) */}
      <rect x="138" y="50" width="14" height="80" rx="3" fill="url(#logoOrangeGrad)" />

      {/* Zigzag Arrow ('M' shape & Trendline) */}
      {/* White Outline first to create clean separation over the bars */}
      <path
        d="M 46 130 Q 55 110 65 95 L 88 120 L 138 62"
        fill="none"
        stroke="#ffffff"
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 125 72 L 155 45 L 150 78 Z"
        fill="#ffffff"
        stroke="#ffffff"
        strokeWidth="6"
        strokeLinejoin="round"
      />

      {/* Premium Blue Accent Arrow on top */}
      <path
        d="M 46 130 Q 55 110 65 95 L 88 120 L 138 62"
        fill="none"
        stroke="url(#logoArrowGrad)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 125 72 L 155 45 L 150 78 Z"
        fill="url(#logoArrowGrad)"
        stroke="url(#logoArrowGrad)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
