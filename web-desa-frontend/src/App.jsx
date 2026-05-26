import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DataPenduduk from './pages/DataPenduduk';
import FormPenduduk from './pages/FormPenduduk';
import DashboardLayout from './layouts/DashboardLayout';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect dari root ke halaman login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        <Route path="/login" element={<Login />} />
        
        {/* Halaman-halaman yang dilindungi dan dibungkus Layout Sidebar */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/penduduk" element={<DataPenduduk />} />
          <Route path="/dashboard/penduduk/tambah" element={<FormPenduduk />} />
          <Route path="/dashboard/penduduk/edit/:id" element={<FormPenduduk />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
