import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Toaster } from 'sonner';
import { useLenis } from './hooks/useLenis';
import { Home } from './pages/Home';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  useLenis();

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTopOnRoute />
        <Toaster
          position="top-center"
          richColors
          toastOptions={{
            style: {
              background: '#FFF9EF',
              color: '#173B38',
              border: '1px solid rgba(201, 174, 112, 0.45)',
            },
          }}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
