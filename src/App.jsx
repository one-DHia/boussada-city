import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import AppDesktop from './AppDesktop';
import AppMobile from './AppMobile';

function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Hidden Developer Signature
    console.log(
      "%c Developed by NB.DHIA 🚀 \n%c https://github.com/nbdhia ",
      "background: #1a1a1a; color: #d4af37; font-size: 20px; font-weight: bold; padding: 10px; border-radius: 5px;",
      "background: #1a1a1a; color: #fff; font-size: 12px; padding: 5px;"
    );

    // Basic media query check
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    checkMobile();

    // Listener for resize (testing purposes mostly)
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        {isMobile ? <AppMobile /> : <AppDesktop />}
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
