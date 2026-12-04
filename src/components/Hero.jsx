import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import MagneticButton from './ui/MagneticButton';
import SplitText from './ui/SplitText';

export default function Hero() {
    const { t } = useLanguage();
    const { scrollY } = useScroll();
    const yBackend = useTransform(scrollY, [0, 500], [0, 250]); // More aggressive parallax
    const opacityHero = useTransform(scrollY, [0, 500], [1, 0.2]);
    const yText = useTransform(scrollY, [0, 300], [0, 150]);
    const opacityText = useTransform(scrollY, [0, 300], [1, 0]);
    const scaleText = useTransform(scrollY, [0, 500], [1, 1.1]); // Subtle expansion

    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-night-950">
            {/* Parallax Background */}
            <motion.div
                style={{ y: yBackend, opacity: opacityHero, scale: 1.1 }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/80 z-10" />
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay z-20 pointer-events-none" /> {/* Extra grain for texture */}
                <img
                    src="/images/hero-oasis.webp"
                    alt="Bou Saada Oasis"
                    className="w-full h-full object-cover"
                />
            </motion.div>

            {/* Content */}
            <motion.div
                style={{ y: yText, opacity: opacityText, scale: scaleText }}
                className="relative z-30 text-center px-6 w-full"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 1.2 }}
                    className="flex flex-col items-center gap-4 mb-2"
                >
                    <p className="text-sand-100 text-xs md:text-sm font-medium tracking-[0.6em] uppercase">
                        {t('hero.tagline')}
                    </p>
                </motion.div>

                <div className="overflow-hidden py-4 flex justify-center">
                    <div className="text-[12vw] md:text-[14vw] font-display text-sand-50 font-bold leading-[0.85] tracking-tighter mix-blend-overlay uppercase">
                        <SplitText delay={20}>
                            {t('hero.title')}
                        </SplitText>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.9, delay: 1.6 }}
                    className="flex justify-center items-center gap-6 mt-6"
                >
                    <span className="h-[1px] w-12 bg-white/30" />
                    <p className="text-sand-200 text-lg md:text-xl font-light italic font-serif tracking-wide max-w-xl mx-auto">
                        {t('hero.subtitle')}
                    </p>
                    <span className="h-[1px] w-12 bg-white/30" />
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.9, duration: 0.8 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
            >
                <MagneticButton
                    className="flex flex-col items-center gap-4 cursor-pointer"
                    onClick={() => document.getElementById('attractions')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    <span className="text-sand-200 text-[10px] tracking-[0.3em] uppercase opacity-70">{t('hero.explore')}</span>
                    <div className="w-[1px] h-20 bg-gradient-to-b from-gold via-white/50 to-transparent opacity-50" />
                </MagneticButton>
            </motion.div>
        </section>
    );
}
