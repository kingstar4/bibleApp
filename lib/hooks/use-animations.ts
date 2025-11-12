"use client"

import { useState, useCallback } from "react"

export function useAnimation(initialState = false) {
  const [isAnimating, setIsAnimating] = useState(initialState)

  const start = useCallback(() => {
    setIsAnimating(true)
  }, [])

  const stop = useCallback(() => {
    setIsAnimating(false)
  }, [])

  const toggle = useCallback(() => {
    setIsAnimating((prev) => !prev)
  }, [])

  const delay = useCallback(
    (ms: number) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          stop()
          resolve(null)
        }, ms)
      })
    },
    [stop],
  )

  return {
    isAnimating,
    start,
    stop,
    toggle,
    delay,
  }
}
