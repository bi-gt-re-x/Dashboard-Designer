import { create } from 'zustand'

import { mockDashboard } from '../pages/dashboards/data/mockDashboard.js'
import { notImplemented } from '../lib/utils.js'

export const useDashboardStore = create((set) => ({
  /** @type {import('../features/dashboard/types/dashboard.types.js').Dashboard} */
  dashboard: mockDashboard,
  /** @type {string | null} */
  selectedWidgetId: null,
  hasUnsavedChanges: false,

  // ---------- Working ----------
  loadDashboard: (dashboard) =>
    set({ dashboard, selectedWidgetId: null, hasUnsavedChanges: false }),
  selectWidget: (widgetId) => set({ selectedWidgetId: widgetId }),
  /** Merge changes into one widget: updateWidget(id, { title: 'New title' }) */
  updateWidget: (widgetId, changes) =>
    set(({ dashboard }) => ({
      dashboard: {
        ...dashboard,
        data: {
          ...dashboard.data,
          widgets: dashboard.data.widgets.map((widget) =>
            widget.id === widgetId ? { ...widget, ...changes } : widget,
          ),
        },
      },
      hasUnsavedChanges: true,
    })),

  // ---------- Dashboard ----------
  // TODO: update dashboard.name.
  renameDashboard: () => notImplemented('renameDashboard'),
  // TODO: go back to the last saved version.
  resetDashboard: () => notImplemented('resetDashboard'),
  // TODO: send the dashboard to dashboardService, then clear hasUnsavedChanges.
  saveDashboard: () => notImplemented('saveDashboard'),

  // ---------- Widgets ----------
  // TODO: build a widget from widgetRegistry[type] defaults, give it an id
  // (crypto.randomUUID()), and add that id to a section.
  addWidget: () => notImplemented('addWidget'),
  // TODO: remove it from widgets and from its section; clear the selection.
  removeWidget: () => notImplemented('removeWidget'),
  duplicateWidget: () => notImplemented('duplicateWidget'),

  // ---------- Sections ----------
  addSection: () => notImplemented('addSection'),

  // ---------- Layout ----------
  // TODO: set layout.x and layout.y, then resolve overlaps.
  moveWidget: () => notImplemented('moveWidget'),
  // TODO: set layout.width and layout.height within the 12 columns.
  resizeWidget: () => notImplemented('resizeWidget'),

  // ---------- History ----------
  // TODO: keep past and future dashboard snapshots.
  undo: () => notImplemented('undo'),
  redo: () => notImplemented('redo'),
}))
