import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import History from './components/History';
import Heritage from './components/Heritage';
import Gastronomy from './components/Gastronomy';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Cinema from './components/Cinema';
import PracticalGuide from './components/PracticalGuide';
import Testimonials from './components/Testimonials';
import WhereToSleep from './components/WhereToSleep';
import Attractions from './components/Attractions';

export default function AppDesktop() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });

        let rafId;
        function raf(time) {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        }

        rafId = requestAnimationFrame(raf);

        const timerId = setTimeout(() => setLoading(false), 1200);

        return () => {
            cancelAnimationFrame(rafId);
            clearTimeout(timerId);
            lenis.destroy();
        };
    }, []);

    return (
        <div className="bg-sand-50 min-h-screen relative custom-cursor-scope">
            <CustomCursor />
            <AnimatePresence mode='wait'>
                {loading && <Preloader key="preloader" />}
            </AnimatePresence>

            <div className="noise-bg" />
            <Navbar />
            <Hero />
            <Attractions />
            <History />
            <Heritage />
            <Cinema />
            <Gastronomy />
            <WhereToSleep />
            <PracticalGuide />
            <Testimonials />
            <Footer />
        </div>

    );
}
