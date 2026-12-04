import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const { t, language, changeLanguage } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { key: 'nav.home', href: '#' },
        { key: 'nav.places', href: '#attractions' },
        { key: 'nav.cinema', href: '#cinema' },
        { key: 'nav.history', href: '#history' },
        { key: 'nav.heritage', href: '#heritage' },
        { key: 'nav.gastronomy', href: '#gastronomy' },
        { key: 'nav.infos', href: '#guide' },

    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${isScrolled
                ? 'glass py-4 shadow-sm'
                : 'bg-transparent py-8'
                }`}
            dir={language === 'ar' ? 'rtl' : 'ltr'}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <motion.a
                    href="#"
                    className="flex items-center gap-2 group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <MapPin className={`w-6 h-6 ${isScrolled ? 'text-oasis' : 'text-sand-100'} transition-colors duration-500 group-hover:text-gold`} />
                    <span className={`text-2xl font-display font-bold tracking-widest uppercase ${isScrolled ? 'text-night-900' : 'text-sand-50'} transition-colors duration-500`}>
                        {t('hero.title')}
                    </span>
                </motion.a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link, index) => (
                        <motion.a
                            key={link.key}
                            href={link.href}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`text-sm font-medium tracking-widest uppercase hover:text-gold transition-colors duration-300 ${isScrolled ? 'text-night-600' : 'text-sand-100/90'
                                }`}
                        >
                            {t(link.key)}
                        </motion.a>
                    ))}

                    {/* Language Switcher */}
                    <div className="flex items-center gap-3 border-l border-r px-4 border-sand-100/20">
                        {['fr', 'en', 'ar'].map((lang) => (
                            <button
                                key={lang}
                                onClick={() => changeLanguage(lang)}
                                className={`text-xs font-bold uppercase transition-all duration-300 ${language === lang
                                    ? 'text-gold scale-110'
                                    : isScrolled ? 'text-night-400 hover:text-night-700' : 'text-sand-100/60 hover:text-sand-50'
                                    }`}
                            >
                                {lang}
                            </button>
                        ))}
                    </div>


                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    aria-label={isOpen ? t('common.close') : t('common.menu')}
                    aria-expanded={isOpen}
                    className="md:hidden z-50 relative"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="text-night-900" /> : <Menu className={isScrolled ? 'text-night-900' : 'text-sand-50'} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
                        animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0)' }}
                        exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="absolute top-0 left-0 w-full h-screen bg-sand-50 flex flex-col items-center justify-center gap-8"
                    >
                        {/* Mobile Language Switcher */}
                        <div className="flex items-center gap-6 mb-4">
                            {['fr', 'en', 'ar'].map((lang) => (
                                <button
                                    key={lang}
                                    onClick={() => changeLanguage(lang)}
                                    className={`text-lg font-bold uppercase transition-colors ${language === lang ? 'text-gold' : 'text-night-400'
                                        }`}
                                >
                                    {lang}
                                </button>
                            ))}
                        </div>

                        {navLinks.map((link, index) => (
                            <motion.a
                                key={link.key}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + index * 0.1 }}
                                className="text-night-900 font-display text-4xl hover:text-gold transition-colors"
                            >
                                {t(link.key)}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
