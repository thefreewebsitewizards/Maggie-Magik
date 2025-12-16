import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import LandingPage from './LandingPage';
import Gallery from './Gallery';
import AlbumDetails from './AlbumDetails';
import AboutContact from './AboutContact';
import SignupLogin from './SignupLogin';
import Admin from './Admin';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes with Global Layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/album-details" element={<AlbumDetails />} />
          <Route path="/about-contact" element={<AboutContact />} />
          <Route path="/signup-login" element={<SignupLogin />} />
        </Route>
        
        {/* Admin Route (Separate Layout) */}
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  )
}

export default App;
