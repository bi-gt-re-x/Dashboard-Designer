import { useQuery } from '@tanstack/react-query'

import { dashboardService } from '../../../services/dashboardService.js'

export const dashboardKeys = {
  all: ['dashboards'],
  detail: (id) => ['dashboards', id],
}

export function useDashboards() {
  return useQuery({ queryKey: dashboardKeys.all, queryFn: dashboardService.list })
}

export function useDashboard(id) {
  return useQuery({
    queryKey: dashboardKeys.detail(id),
    queryFn: () => dashboardService.get(id),
    enabled: id != null,
  })
}

// TODO: add useMutation hooks for create, update and remove. Each should
// invalidate dashboardKeys.all when it succeeds.
