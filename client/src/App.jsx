import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SitePage from './pages/SitePage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/site" element={<SitePage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  );
}
