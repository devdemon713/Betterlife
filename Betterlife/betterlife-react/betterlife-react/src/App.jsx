import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RequireAuth } from './core/RequireAuth';
import Home from './pages/Home';
import Login from './pages/Login';
import { AboutPage, ServicesPage, ContactPage, NotFoundPage, UnauthorizedPage } from './pages/StaticPages';
import AdminDashboard from './pages/AdminDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="/admin" element={<RequireAuth roles={['admin']}><AdminDashboard /></RequireAuth>} />
        <Route path="/doctor" element={<RequireAuth roles={['doctor']}><DoctorDashboard /></RequireAuth>} />
        <Route path="/patient" element={<RequireAuth roles={['patient']}><PatientDashboard /></RequireAuth>} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
