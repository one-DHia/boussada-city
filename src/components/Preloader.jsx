import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Preloader() {
    const { t } = useLanguage();

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previousOverflow || '';
        };
    }, []);

    const slideUp = {
        initial: { y: 0 },
        exit: {
            y: "-100vh",
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.1 }
        }
    };

    const textReveal = {
        initial: { opacity: 0, y: 20 },
        animate: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut", delay: 0.1 }
        },
        exit: {
            opacity: 0,
            y: -20,
            transition: { duration: 0.4 }
        }
    };

    return (
        <motion.div
            variants={slideUp}
            initial="initial"
            exit="exit"
            className="fixed inset-0 z-[100] bg-night-950 flex items-center justify-center pointer-events-none"
        >
            <div className="text-center overflow-hidden">
                <motion.p
                    variants={textReveal}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="text-gold font-display text-6xl md:text-8xl font-bold tracking-tighter"
                >
                    {t('hero.title')}
                </motion.p>
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" }}
                    className="h-1 bg-white/20 mt-4 mx-auto w-full max-w-xs"
                />
            </div>
        </motion.div>
    );
}
