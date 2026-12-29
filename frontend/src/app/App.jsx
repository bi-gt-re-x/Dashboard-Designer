import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from '../pages/dashboards/DashboardsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />}/>
    </Routes>
  ) 
}
