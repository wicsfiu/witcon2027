import { useEffect, useState, type CSSProperties } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import RequireAuth from './components/RequireAuth';
import { AuthProvider } from './context/AuthContext';

import Home from './pages/Home';
import OurStory from './pages/OurStory';
import Registration from './pages/Registration';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Profile from './pages/Profile';
import AuthCallback from './pages/AuthCallback';

import witcon2027Background from './assets/witcon2027_background.webp';
import mobileBackground from './assets/background_mobile.webp';

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleChange = () => setIsDesktop(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return isDesktop;
}

function App() {
  const isDesktop = useIsDesktop();
  const activeBackground = isDesktop ? witcon2027Background : mobileBackground;

  const bgLayerStyle: CSSProperties = {
    backgroundImage: `url("${activeBackground}")`,
    backgroundSize: 'cover',
    backgroundPosition: 'top center',
    backgroundRepeat: 'no-repeat',
  };

  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="relative z-0 flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-purple">
          {/* Continuous background layer covering the full viewport without hard cutoffs */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
            style={bgLayerStyle}
          />

          <Navbar />

          <main className="relative z-0 w-full max-w-full flex-1 bg-transparent">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/our-story" element={<OurStory />} />
              <Route path="/registration" element={<Registration />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/auth/callback" element={<AuthCallback />} />

              <Route
                path="/profile"
                element={
                  <RequireAuth>
                    <Profile />
                  </RequireAuth>
                }
              />
            </Routes>
          </main>

          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;