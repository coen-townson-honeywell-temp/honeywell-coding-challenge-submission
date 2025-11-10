import type { Incident, Location } from '../../types/incident-types';
import api from './fake-api.js_rem';

interface Api {
  getLocations: () => Promise<Location[]>;
  getIncidentsByLocationId: (locationId: string) => Promise<Incident[]>;
}

export default api as Api;