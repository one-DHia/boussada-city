import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Scroll, Castle, Palette, Zap } from 'lucide-react';
import RevealText from './ui/RevealText';
import { useLanguage } from '../context/LanguageContext';
import VelocityScroll from './ui/VelocityScroll';

const getHistoryDetails = (t) => [
    {
        icon: Castle,
        title: t('history.modal.items.origins.title'),
        content: t('history.modal.items.origins.content')
    },
    {
        icon: Scroll,
        title: t('history.modal.items.trade.title'),
        content: t('history.modal.items.trade.content')
    },
    {
        icon: Palette,
        title: t('history.modal.items.inspiration.title'),
        content: t('history.modal.items.inspiration.content')
    },
    {
        icon: Zap,
        title: t('history.modal.items.today.title'),
        content: t('history.modal.items.today.content')
    }
];

export default function History() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { t } = useLanguage();
    const historyDetails = getHistoryDetails(t);

    useEffect(() => {
        if (!isModalOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setIsModalOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow || '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isModalOpen]);

    return (
        <section id="history" className="bg-sand-50 py-24 px-6 md:py-40 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-sand-100/50 -z-10" />

            <div className="absolute top-20 left-0 w-full opacity-5 pointer-events-none select-none z-0">
                <VelocityScroll baseVelocity={2} className="text-[10rem] md:text-[15rem] font-display font-bold text-night-900 uppercase leading-none">
                    {t('hero.title')} - {t('hero.subtitle')} -
                </VelocityScroll>
            </div>

            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
                    {/* Text Content */}
                    <motion.div
                        className="flex-1"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-gold text-sm font-bold tracking-widest uppercase">{t('history.tag')}</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>


                        <h2 className="text-5xl md:text-6xl font-display font-bold text-night-900 mb-8 leading-tight">
                            <RevealText>{t('history.title')}</RevealText> <br />
                            <span className="text-gold italic font-serif">{t('history.titleSuffix')}</span>
                        </h2>

                        <p className="text-night-600 text-lg leading-relaxed mb-8 max-w-xl font-light">
                            {t('history.desc1')}
                        </p>

                        <p className="text-night-600 text-lg leading-relaxed mb-10 max-w-xl font-light">
                            {t('history.desc2')}
                        </p>

                        <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setIsModalOpen(true)}
                            className="px-8 py-4 bg-night-900 text-sand-50 rounded-full font-medium tracking-wide uppercase text-sm hover:bg-gold hover:text-night-900 transition-colors duration-300 shadow-lg"
                        >
                            {t('history.cta')}
                        </motion.button>
                    </motion.div>

                    {/* Image Composition */}
                    <div className="flex-1 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, y: 50 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="relative z-10"
                        >
                            <div className="absolute -inset-4 bg-gold/20 rounded-t-[100px] rounded-b-[20px] -z-10 blur-xl" />
                            <img
                                src="/old-medina.webp"
                                alt={t('history.title')}
                                loading="lazy"
                                className="w-full h-[500px] md:h-[600px] object-cover rounded-t-[100px] rounded-b-[20px] shadow-2xl"
                            />
                        </motion.div>

                        {/* Decorative Element */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="absolute -bottom-10 -right-10 md:-right-20 bg-white p-8 rounded-lg shadow-xl max-w-xs z-20 hidden md:block"
                        >
                            <p className="font-serif italic text-night-800 text-lg">
                                "{t('history.quote')}"
                            </p>
                            <p className="text-right text-gold text-sm font-bold mt-4 uppercase tracking-widest">
                                — Étienne Dinet
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* History Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                        {/* Backdrop Blur */}
                        <motion.div
                            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
                            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-night-900/40 transition-all duration-500"
                        />

                        {/* Modal Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 100, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 100, scale: 0.9 }}
                            transition={{ type: "spring", duration: 0.8, bounce: 0.3 }}
                            className="relative w-full max-w-4xl bg-[#FDFBF7] rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
                        >
                            {/* Close Button */}
                            <button
                                type="button"
                                aria-label={t('common.close')}
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-6 right-6 z-20 p-2 rounded-full bg-sand-200 text-night-900 hover:bg-sand-300 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            {/* Header */}
                            <div className="p-8 md:p-12 pb-0">
                                <span className="text-gold text-sm font-bold tracking-widest uppercase block mb-2">{t('history.modal.tag')}</span>
                                <h2 className="text-4xl md:text-5xl font-display text-night-900 mb-4">{t('history.modal.title')}</h2>
                                <p className="text-night-600 max-w-2xl">
                                    {t('history.modal.subtitle')}
                                </p>
                            </div>

                            {/* Scrollable Content */}
                            <div
                                className="p-8 md:p-12 overflow-y-auto no-scrollbar flex-1"
                                data-lenis-prevent="true"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                                    {historyDetails.map((item, index) => (
                                        <div key={index} className="relative pl-8 border-l-2 border-sand-200">
                                            <div className="absolute -left-[21px] top-0 w-10 h-10 bg-sand-100 rounded-full border-4 border-[#FDFBF7] flex items-center justify-center text-gold">
                                                <item.icon className="w-5 h-5" />
                                            </div>
                                            <h3 className="text-xl font-display text-night-800 mb-3">{item.title}</h3>
                                            <p className="text-night-600 text-sm leading-relaxed text-justify">
                                                {item.content}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
