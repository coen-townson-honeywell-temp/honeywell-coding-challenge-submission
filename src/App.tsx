import IncidentsTable from './components/IncidentsTable/IncidentsTable'
import { WindowSizeProvider } from './hooks/WindowSize/WindowSizeProvider'

function App() {

  return (
    <WindowSizeProvider>
      <IncidentsTable />
    </WindowSizeProvider >
  )
}

export default App
