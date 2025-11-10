import { useEffect, useState } from "react"
import ResponsiveTable, { type ResponsiveTableHeader } from "../ResponsiveTable/ResponsiveTable"
import api from "../../js/api/fake-api"
import type { IncidentWithLocation } from "../../types/incident-types"
import PriorityIcon from "../PriorityIcon/PriorityIcon"

const IncidentsTable = () => {
  const [incidents, setIncidents] = useState<IncidentWithLocation[]>([])

  const dataCollector = async () => {
    // Fetch data, currently uses static data provided for demonstration but 
    // could be replaced with API call of the same format
    const locations = await api.getLocations()
    const allIncidents: IncidentWithLocation[] = []
    // Create location map for easy lookup
    const locationMap = new Map<string, string>()
    locations.forEach((loc) => {
      locationMap.set(loc.id, loc.name)
    })
    for (const location of locations) {
      const incidentsForLocation = await api.getIncidentsByLocationId(location.id)
      console.log(`incidents for location ${location.name}`, incidentsForLocation)
      const locationIncidents = incidentsForLocation.map((li) => ({
        ...li,
        locationName: locationMap.get(li.locationId) || `Fallback: ${location.name}`, // fallback to location.name - the id should be found but otherwise the current location returned the result so if nothing its close enough
      }))
      allIncidents.push(...locationIncidents)
    }
    // remove duplicate ids by squashing into a map
    // later entries overwrite earlier ones, though they should be identical
    const uniqueIncidents = Array.from(new Map(allIncidents.map(item => [item.id, item])).values())
    // sort by priority asc (1 highest) and datetime desc
    // TODO potentially move sorting to the table component?
    // uniqueIncidents.sort((a, b) => {
    //   if (a.priority === b.priority) {
    //     return new Date(b.datetime).getTime() - new Date(a.datetime).getTime()
    //   }
    //   return a.priority - b.priority
    // })

    setIncidents(uniqueIncidents)
  }

  useEffect(() => {
    // Fetch data on component mount
    dataCollector()
  }, [])

  // TODO maybe transform isnt the best here - data collector might be better
  const headers: ResponsiveTableHeader[] = [
    {
      label: 'Priority',
      key: 'priority',
      mobilePosition: "left",
      sortable: true,
      transform: (value) => typeof value === 'number' ?
        <PriorityIcon priority={value as number} />
        : <>{value}</>
    },
    { label: 'Incident Name', key: 'name', sortable: true },
    { label: 'Date & Time', key: 'datetime', sortable: true, transform: (value) => new Date(value as string).toLocaleString(undefined, { hourCycle: "h12" }) },
    // { label: 'ID', key: 'id', sortable: true, hideInMobile: true }, Shown in example table but not in spec
    { label: 'Location Name', key: 'locationName', sortable: true },
  ]

  return (
    <div>
      <h2 style={{ paddingLeft: 12 }}>Incidents</h2>
      <ResponsiveTable
        headers={headers}
        data={incidents}
        sortOrder={[
          { key: 'priority', direction: 'asc' },
          { key: 'datetime', direction: 'desc' }
        ]} />
    </div>
  )
}

export default IncidentsTable