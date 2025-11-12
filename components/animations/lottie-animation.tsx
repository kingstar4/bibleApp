"use client"

import dynamic from "next/dynamic"

const Lottie = dynamic(() => import("lottie-react"), { ssr: false })

interface LottieAnimationProps {
  animationData: any
  loop?: boolean
  autoplay?: boolean
  speed?: number
  className?: string
  onClick?: () => void
}

export function LottieAnimation({
  animationData,
  loop = true,
  autoplay = true,
  speed = 1,
  className = "",
  onClick,
}: LottieAnimationProps) {
  return (
    <div className={`flex items-center justify-center ${className}`} onClick={onClick}>
      <Lottie
        animationData={animationData}
        loop={loop}
        autoplay={autoplay}
        speed={speed}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  )
}
