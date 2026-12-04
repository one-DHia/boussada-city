import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import History from './components/History';
import Heritage from './components/Heritage';
import Gastronomy from './components/Gastronomy';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import Attractions from './components/Attractions';
import Cinema from './components/Cinema'; // Replaces Experiences
import PracticalGuide from './components/PracticalGuide';
import Testimonials from './components/Testimonials';
import WhereToSleep from './components/WhereToSleep';

// Mobile-specific animation wrapper
const MobileReveal = ({ children, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }} // Start slightly lower and invisible
        whileInView={{ opacity: 1, y: 0 }} // Animate to visible and original position
        viewport={{ once: true, margin: "-50px" }} // Trigger when element is slightly in view
        transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1], // Custom ease-out curve for premium feel
            delay
        }}
        className="w-full"
    >
        {children}
    </motion.div>
);

export default function AppMobile() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: true,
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
        <div className="bg-sand-50 min-h-screen relative overflow-x-hidden">
            <AnimatePresence mode='wait'>
                {loading && <Preloader key="preloader" />}
            </AnimatePresence>

            <div className="noise-bg" />
            <Navbar />

            {/* Sections wrapped in MobileReveal for scroll animations */}
            <MobileReveal>
                <Hero />
            </MobileReveal>

            <MobileReveal>
                <Attractions />
            </MobileReveal>

            <MobileReveal>
                <History />
            </MobileReveal>

            <MobileReveal>
                <Heritage />
            </MobileReveal>

            <MobileReveal>
                <Cinema />
            </MobileReveal>

            <MobileReveal>
                <Gastronomy />
            </MobileReveal>

            <MobileReveal>
                <WhereToSleep />
            </MobileReveal>

            <MobileReveal>
                <PracticalGuide />
            </MobileReveal>

            <MobileReveal>
                <Testimonials />
            </MobileReveal>

            <Footer />
        </div>
    );
}
