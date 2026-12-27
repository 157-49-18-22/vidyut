import React from 'react'

interface LogoProps {
  className?: string
  showWordmark?: boolean
  dark?: boolean
}

export const VidyutekLogo: React.FC<LogoProps> = ({
  className = 'h-8 w-8',
  showWordmark = true,
  dark = false,
}) => {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 120 108"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Vidyutek Solutions Logo"
      >
        {/* Outer cyan hexagon frame */}
        <path
          d="M32 6H88L114 54L88 102H32L6 54L32 6Z"
          stroke="#00dffc"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        {/* Top & bottom deep teal fold accents */}
        <path
          d="M36 6H84L76 19H44L36 6Z"
          fill="#028aa5"
        />
        <path
          d="M36 102H84L76 89H44L36 102Z"
          fill="#028aa5"
        />
        {/* Left split bar */}
        <rect x="4" y="50" width="38" height="8" fill={dark ? '#0f172a' : '#FFFFFF'} />
        <rect x="14" y="45" width="28" height="5" fill="#00dffc" />
        {/* Inner deep navy hexagon */}
        <path
          d="M42 26H78L94 54L78 82H42L26 54L42 26Z"
          stroke="#0f172a"
          strokeWidth="11"
          strokeLinejoin="round"
        />
        {/* Right cyan cut accent */}
        <path
          d="M84 68L98 92"
          stroke="#00dffc"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Center bright cyan hexagon */}
        <path
          d="M50 38H70L80 54L70 70H50L40 54L50 38Z"
          fill="#00dffc"
        />
        {/* Center navy node */}
        <circle cx="60" cy="54" r="5.5" fill="#0f172a" />
      </svg>
      {showWordmark && (
        <span
          className={`font-sans text-lg font-semibold tracking-tight ${
            dark ? 'text-white' : 'text-[#0f172a]'
          }`}
        >
          Vidyutek
        </span>
      )}
    </span>
  )
}
