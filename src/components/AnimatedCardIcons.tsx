import React, { useEffect, useRef } from 'react'
import lottie from 'lottie-web'

const MANIFESTO_LOTTIE_PATHS = [
  '/robot-animation.json',
  '/bot-phone-animation.json',
  '/improve-animation.json',
] as const

const LottieCardIcon: React.FC<{ path: string; className?: string }> = ({
  path,
  className = 'h-40 w-64 sm:h-44 sm:w-72',
}) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return
    const anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path,
    })
    return () => {
      anim.destroy()
    }
  }, [path])

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden drop-shadow-[0_14px_24px_rgba(0, 223, 252,0.25)] ${className}`}
      aria-hidden="true"
    />
  )
}

export const ManifestoIcon3D: React.FC<{ index: number }> = ({ index }) => {
  const path = MANIFESTO_LOTTIE_PATHS[index] ?? MANIFESTO_LOTTIE_PATHS[0]
  return (
    <LottieCardIcon
      path={path}
      className={index === 2 ? 'h-40 w-56 sm:h-44 sm:w-64' : 'h-40 w-64 sm:h-44 sm:w-72'}
    />
  )
}
