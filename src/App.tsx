import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import Layout from './Layout';
import LandingPage from './LandingPage';
import Gallery from './Gallery';
import AlbumDetails from './AlbumDetails';
import AboutContact from './AboutContact';
import SignupLogin from './SignupLogin';
import Admin from './Admin';
import { useAuth } from './context/useAuth';

const ADMIN_EMAIL = 'maggie@admin.com';

function App() {
  const AdminGate = () => {
    const { user, loading } = useAuth();
    if (loading) return null;
    if (!user || user.email !== ADMIN_EMAIL) return <Navigate to="/" replace />;
    return <Admin />;
  };

  const ContentGate = ({ children }: { children: ReactNode }) => {
    const { user, loading, membershipLoading, hasAccess } = useAuth();
    if (loading) return null;
    if (!user) return <Navigate to="/#plans" replace />;
    if (user.email === ADMIN_EMAIL) return children;
    if (membershipLoading) return null;
    if (!hasAccess) return <Navigate to="/#plans" replace />;
    return children;
  };

  return (
    <Router>
      <Routes>
        {/* Public Routes with Global Layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/gallery" element={<ContentGate><Gallery /></ContentGate>} />
          <Route path="/album-details" element={<ContentGate><AlbumDetails /></ContentGate>} />
          <Route path="/about-contact" element={<AboutContact />} />
          <Route path="/signup-login" element={<SignupLogin />} />
        </Route>
        
        {/* Admin Route (Separate Layout) */}
        <Route path="/admin" element={<AdminGate />} />
      </Routes>
    </Router>
  )
}

export default App;
