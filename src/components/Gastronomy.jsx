import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import RevealText from './ui/RevealText';
import { useLanguage } from '../context/LanguageContext';

const getOtherDishes = (t) => [
    {
        id: "chakhchoukha",
        title: t('gastronomy.dishes.chakhchoukha.title'),
        description: t('gastronomy.dishes.chakhchoukha.desc'),
        image: "/chakhchoukha.webp"
    },
    {
        id: "fromage",
        title: t('gastronomy.dishes.fromage.title'),
        description: t('gastronomy.dishes.fromage.desc'),
        image: "/djebn-boussaada.webp"
    },
    {
        id: "mahjouba",
        title: t('gastronomy.dishes.mahjouba.title'),
        description: t('gastronomy.dishes.mahjouba.desc'),
        image: "/mahjouba.webp"
    }
];

export default function Gastronomy() {
    const { t } = useLanguage();
    const [isTraditionOpen, setIsTraditionOpen] = useState(false);
    const otherDishes = getOtherDishes(t);

    useEffect(() => {
        if (!isTraditionOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setIsTraditionOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow || '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isTraditionOpen]);

    return (
        <section id="gastronomy" className="bg-sand-50 py-32 px-6 overflow-hidden">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-gold text-sm font-bold tracking-widest uppercase mb-4 block">{t('gastronomy.tag')}</span>

                    <h2 className="text-5xl md:text-7xl font-display font-bold text-night-900">
                        <RevealText>{t('gastronomy.title')}</RevealText>
                    </h2>
                </motion.div>

                {/* Zviti Feature */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="relative rounded-[3rem] overflow-hidden shadow-2xl bg-night-900 mb-20"
                >
                    <div className="flex flex-col lg:flex-row">
                        {/* Image Side */}
                        <div className="lg:w-3/5 h-[500px] lg:h-[700px] relative overflow-hidden group">
                            <img
                                src="/zviti-real.webp"
                                alt={t('gastronomy.mainDish.title')}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
                        </div>

                        {/* Text Side */}
                        <div className="lg:w-2/5 p-12 lg:p-20 flex flex-col justify-center relative bg-night-900 text-sand-50">
                            {/* Decorative Pattern Background */}
                            <div className="absolute top-0 right-0 p-10 opacity-5">
                                <svg width="200" height="200" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
                                    <path d="M50 0 L100 50 L50 100 L0 50 Z" />
                                </svg>
                            </div>

                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-gold text-sm font-bold tracking-[0.3em] uppercase mb-8"
                            >
                                {t('gastronomy.mainDish.tag')}
                            </motion.span>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-5xl lg:text-7xl font-display mb-8 text-sand-50"
                            >
                                {t('gastronomy.mainDish.title')}
                            </motion.h2>

                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="space-y-6 text-lg font-light leading-relaxed text-sand-100/80 mb-12"
                            >
                                <p>
                                    {t('gastronomy.mainDish.p1')}
                                </p>
                                <p className="font-serif italic text-2xl text-white/90 border-l-2 border-gold pl-6 py-2">
                                    "{t('gastronomy.mainDish.quote')}"
                                </p>
                            </motion.div>

                            <motion.button
                                type="button"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setIsTraditionOpen(true)}
                                className="self-start px-10 py-4 border border-gold/30 text-gold hover:bg-gold hover:text-night-900 rounded-full transition-all duration-300 font-medium tracking-wide uppercase text-sm"
                            >
                                {t('gastronomy.mainDish.cta')}
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                {/* Other Dishes Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {otherDishes.map((dish, index) => (
                        <motion.div
                            key={dish.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 group"
                        >
                            <div className="h-48 rounded-2xl overflow-hidden mb-6 relative">
                                <img
                                    src={dish.image}
                                    alt={dish.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-night-900/10 group-hover:bg-transparent transition-colors duration-300" />
                            </div>
                            <h3 className="text-2xl font-display font-bold text-night-900 mb-3">{dish.title}</h3>
                            <p className="text-night-600/80 leading-relaxed">
                                {dish.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Zviti Tradition Modal */}
            <AnimatePresence>
                {isTraditionOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsTraditionOpen(false)}
                            className="absolute inset-0 bg-night-900/60 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-2xl bg-sand-50 rounded-3xl overflow-hidden shadow-2xl z-10 p-8 md:p-10"
                        >
                            <button
                                type="button"
                                aria-label={t('common.close')}
                                onClick={() => setIsTraditionOpen(false)}
                                className="absolute top-5 right-5 p-2 rounded-full bg-sand-200 text-night-900 hover:bg-sand-300 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                            <span className="text-gold text-xs font-bold tracking-widest uppercase block mb-2">
                                {t('gastronomy.mainDish.tag')}
                            </span>
                            <h3 className="text-3xl md:text-4xl font-display text-night-900 mb-6">
                                {t('gastronomy.mainDish.traditionTitle')}
                            </h3>
                            <div className="space-y-4 text-night-700 leading-relaxed">
                                {t('gastronomy.mainDish.traditionDetails').split('\n').map((paragraph, i) => (
                                    <p key={i}>{paragraph}</p>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
