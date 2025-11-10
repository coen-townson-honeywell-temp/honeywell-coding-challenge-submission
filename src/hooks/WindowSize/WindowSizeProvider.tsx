import React, { createContext, useEffect, useState } from "react"

/**
 * Context to provide window size details. This functionaility is included in a number
 * of component libraries so in a proper project it may already exist but I figured it best
 * to implement it myself here.
*/
const WindowSizeContext = createContext<{ width: number; height: number } | undefined>(undefined)

const WindowSizeProvider = ({ children }: { children: React.ReactNode }) => {
  const [windowSize, setWindowSize] = useState<{ width: number; height: number }>({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <WindowSizeContext.Provider value={{ width: windowSize.width, height: windowSize.height }}>
      {children}
    </WindowSizeContext.Provider>
  )
}
export { WindowSizeProvider, WindowSizeContext }