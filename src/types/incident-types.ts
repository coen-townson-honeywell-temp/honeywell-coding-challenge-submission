export interface Location {
  id: string,
  name: string
}

export interface Incident {
  name: string,
  id: number,
  priority: number,
  datetime: string,
  locationId: string
}

export interface IncidentWithLocation extends Incident {
  locationName: string
}