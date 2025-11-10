import { useContext } from "react"
import { WindowSizeContext } from "./WindowSizeProvider"

const useWindowSize = () => {
  const windowSize = useContext(WindowSizeContext)
  return windowSize
}

export { useWindowSize }
