import { useWindowSize } from "../../hooks/WindowSize/useWindowSize"

const PriorityIcon = ({ priority }: { priority: number }) => {
  const windowSize = useWindowSize()
  const isMobile = windowSize && windowSize.width < 600
  const getIconSrc = (priority: number) => {
    switch (priority) {
      case 1:
        return '/img/alarm-high.svg'
      case 2:
        return '/img/alarm-medium.svg'
      case 3:
        return '/img/alarm-low.svg'
      default:
        return '/img/alarm-unknown.svg'
    }
  }
  const getIconName = (priority: number) => {
    switch (priority) {
      case 1:
        return 'High'
      case 2:
        return 'Medium'
      case 3:
        return 'Low'
      default:
        return 'Unknown'
    }
  }

  return (isMobile
    ? <img src={getIconSrc(priority)} alt={`Priority ${getIconName(priority)}`} />
    : (
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        <img src={getIconSrc(priority)} alt={`Priority ${getIconName(priority)}`} />
        <span>{getIconName(priority)}</span>
      </div>)
  )
}

export default PriorityIcon