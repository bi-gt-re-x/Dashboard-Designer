import { Navigate, Route, Routes } from 'react-router'

import DashboardsPage from '../features/dashboard/DashboardsPage.jsx'
import EditorPage from '../features/editor/components/EditorPage.jsx'
import SettingsPage from '../features/settings/SettingsPage.jsx'
import TemplatesPage from '../features/templates/TemplatesPage.jsx'
import WidgetsPage from '../features/widgets/WidgetsPage.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<EditorPage />} />
      <Route path="/dashboards" element={<DashboardsPage />} />
      <Route path="/widgets" element={<WidgetsPage />} />
      <Route path="/templates" element={<TemplatesPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
