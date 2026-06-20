import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = '', size = 48 }: LogoProps) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`} style={{ width: size, height: size }}>
      {/* Glow Backdrop */}
      <div className="absolute inset-x-0 inset-y-0 bg-acc-teal-bright/15 rounded-full blur-[6px] animate-pulse duration-[3000ms]" />
      
      {/* SVG Monogram */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 transition-transform duration-300 hover:scale-105"
      >
        {/* Outer Circular border with orbit cutout */}
        <circle
          cx="200"
          cy="200"
          r="185"
          stroke="white"
          strokeWidth="6"
          strokeDasharray="1000 80 150 80"
          className="opacity-90 grayscale text-white"
        />
        
        {/* Thin Inner circular separator */}
        <circle
          cx="200"
          cy="200"
          r="155"
          stroke="#7fd1ae"
          strokeWidth="3"
          strokeDasharray="10 5"
          className="opacity-70"
        />

        {/* Text Curved along circular path: WEB DESIGNER (Top) */}
        <path
          id="text-path-top"
          d="M 64,200 A 136,136 0 0,1 336,200"
          fill="none"
        />
        <text className="font-display fill-white text-[25px] font-bold tracking-[0.25em]" textAnchor="middle">
          <textPath href="#text-path-top" startOffset="50%">
            WEB DESIGNER
          </textPath>
        </text>

        {/* Text Curved along circular path: ARTIWEBSITE (Bottom) */}
        <path
          id="text-path-bottom"
          d="M 336,200 A 136,136 0 0,1 64,200"
          fill="none"
        />
        <text className="font-display fill-white text-[28px] font-extrabold tracking-[0.28em]" textAnchor="middle">
          <textPath href="#text-path-bottom" startOffset="50%">
            ARTIWEBSITE
          </textPath>
        </text>

        {/* Outer Glow Ring */}
        <circle
          cx="200"
          cy="200"
          r="192"
          stroke="#7fd1ae"
          strokeWidth="1.5"
          className="opacity-40 animate-pulse duration-2000"
        />

        {/* Core circle backplate containing the cursive initials */}
        <circle
          cx="200"
          cy="200"
          r="115"
          fill="#18191d"
          stroke="white"
          strokeWidth="45"
          className="stroke-neutral-900 shadow-2xl"
        />

        {/* Monogram Monoline Initials 'AW' in perfect SVG paths */}
        <g stroke="white" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Initial Letter A with graceful swashes */}
          <path 
            d="M 125,240 C 145,210 160,135 180,123 C 190,117 205,125 190,165 C 170,225 135,248 105,230 C 95,224 90,210 110,185 C 130,160 170,160 215,190" 
            strokeWidth="14"
          />
          {/* Linked Initial Letter W */}
          <path 
            d="M 215,190 C 230,200 240,135 248,155 C 255,175 260,240 270,245 C 280,248 290,225 305,198" 
            strokeWidth="16"
          />
        </g>
      </svg>
    </div>
  );
}
