import { apiClient } from './apiClient.js'

/** Every dashboard request goes through here. Components never call the API directly. */
export const dashboardService = {
  list: () => apiClient.get('/dashboards'),
  get: (id) => apiClient.get(`/dashboards/${id}`),
  /** @param {{ name: string, description?: string, data: object }} dashboard */
  create: (dashboard) => apiClient.post('/dashboards', dashboard),
  update: (id, dashboard) => apiClient.put(`/dashboards/${id}`, dashboard),
  remove: (id) => apiClient.delete(`/dashboards/${id}`),
}
