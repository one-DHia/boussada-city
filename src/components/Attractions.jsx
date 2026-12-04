import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MapPin, ArrowUpRight, X } from 'lucide-react';
import RevealText from './ui/RevealText';
import { useLanguage } from '../context/LanguageContext';

const getAttractions = (t) => [
    {
        id: "ferrero",
        title: t('attractions.items.ferrero.title'),
        category: t('attractions.items.ferrero.category'),
        description: t('attractions.items.ferrero.desc'),
        image: "/moulin-ferrero.webp",
        location: t('attractions.items.ferrero.location'),
        fullDetails: t('attractions.items.ferrero.fullDetails'),
        mapLink: "https://www.google.com/maps/search/Moulin+Ferrero+Bou+Saada"
    },
    {
        id: "mosque",
        title: t('attractions.items.mosque.title'),
        category: t('attractions.items.mosque.category'),
        description: t('attractions.items.mosque.desc'),
        image: "/images/ksar.webp",
        location: t('attractions.items.mosque.location'),
        fullDetails: t('attractions.items.mosque.fullDetails'),
        mapLink: "https://www.google.com/maps/search/Mosquée+Sidi+Thameur+Bou+Saada"
    },
    {
        id: "dinet",
        title: t('attractions.items.dinet.title'),
        category: t('attractions.items.dinet.category'),
        description: t('attractions.items.dinet.desc'),
        image: "/etienne-dinet.webp",
        location: t('attractions.items.dinet.location'),
        fullDetails: t('attractions.items.dinet.fullDetails'),
        mapLink: "https://www.google.com/maps/search/Musée+Nasreddine+Dinet+Bou+Saada"
    },
    {
        id: "medina",
        title: t('attractions.items.medina.title'),
        category: t('attractions.items.medina.category'),
        description: t('attractions.items.medina.desc'),
        image: "/old-medina.webp",
        location: t('attractions.items.medina.location'),
        fullDetails: t('attractions.items.medina.fullDetails'),
        mapLink: "https://www.google.com/maps/search/Vieux+Ksar+Bou+Saada"
    }
];

const Card = ({ item, index, onClick }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            layoutId={`card-${item.id}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            onClick={() => onClick(item)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="group relative h-[400px] w-full rounded-2xl cursor-pointer"
        >
            <div style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }} className="absolute inset-0 rounded-2xl overflow-hidden bg-gray-900 shadow-xl">
                <div className="absolute inset-0 bg-gray-900">
                    <motion.img
                        layoutId={`image-${item.id}`}
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100"
                    />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-night-900/90 via-night-900/40 to-transparent" />

                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="mb-4 transform translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                        <span className="inline-block px-3 py-1 mb-3 text-xs font-medium tracking-wider text-sand-400 uppercase border border-sand-400/30 rounded-full backdrop-blur-sm">
                            {item.category}
                        </span>
                        <motion.h3 layoutId={`title-${item.id}`} className="text-3xl font-display text-white mb-2">{item.title}</motion.h3>

                        <div className="flex items-center text-sand-300 text-sm mb-4 font-light">
                            <MapPin className="w-4 h-4 mr-2" />
                            {item.location}
                        </div>

                        <p className="text-gray-300 text-sm leading-relaxed opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 line-clamp-3">
                            {item.description}
                        </p>
                    </div>

                    <div className="flex justify-end opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 text-left" dir="ltr">
                        <span className="w-12 h-12 rounded-full bg-sand-500 text-white flex items-center justify-center group-hover:bg-sand-400 transition-colors shadow-lg">
                            <ArrowUpRight className="w-5 h-5" />
                        </span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default function Attractions() {
    const [selectedAttraction, setSelectedAttraction] = useState(null);
    const { t } = useLanguage();
    const attractions = getAttractions(t);

    useEffect(() => {
        if (!selectedAttraction) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setSelectedAttraction(null);
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow || '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedAttraction]);

    return (
        <section id="attractions" className="relative py-32 bg-sand-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="text-sand-600 uppercase tracking-[0.2em] text-sm font-medium">{t('attractions.subtitle')}</span>

                    <h2 className="text-4xl md:text-6xl font-display text-night-900 mt-4 mb-6">
                        <RevealText>{t('attractions.title')}</RevealText>
                    </h2>
                    <p className="max-w-2xl mx-auto text-night-600 font-light text-lg">
                        {t('attractions.desc')}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {attractions.map((item, index) => (
                        <Card key={index} item={item} index={index} onClick={setSelectedAttraction} />
                    ))}
                </div>
            </div>

            {/* Modal Overlay */}
            <AnimatePresence>
                {selectedAttraction && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                        {/* Backdrop Blur */}
                        <motion.div
                            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
                            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                            onClick={() => setSelectedAttraction(null)}
                            className="absolute inset-0 bg-night-900/60 transition-all duration-500"
                        />

                        {/* Modal Content */}
                        <motion.div
                            layoutId={`card-${selectedAttraction.id}`}
                            className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.4 }}
                        >
                            {/* Close Button */}
                            <button
                                type="button"
                                aria-label={t('common.close')}
                                onClick={(e) => { e.stopPropagation(); setSelectedAttraction(null); }}
                                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors backdrop-blur-sm"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            {/* Image Header */}
                            <div className="h-64 md:h-80 relative">
                                <motion.img
                                    layoutId={`image-${selectedAttraction.id}`}
                                    src={selectedAttraction.image}
                                    alt={selectedAttraction.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                <div className="absolute bottom-6 left-8">
                                    <span className="text-sand-400 text-xs font-bold tracking-widest uppercase mb-2 block">{selectedAttraction.category}</span>
                                    <motion.h3 layoutId={`title-${selectedAttraction.id}`} className="text-3xl md:text-4xl font-display text-white">{selectedAttraction.title}</motion.h3>
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className="p-8 md:p-10 bg-sand-50">
                                <div className="prose prose-lg text-night-700 font-light leading-relaxed">
                                    {selectedAttraction.fullDetails.split('\n').map((paragraph, i) => (
                                        <p key={i} className="mb-4 last:mb-0">{paragraph}</p>
                                    ))}
                                </div>

                                <div className="mt-8 pt-6 border-t border-sand-200 flex items-center justify-between text-sm text-night-500">
                                    <div className="flex items-center">
                                        <MapPin className="w-4 h-4 mr-2" />
                                        {selectedAttraction.location}
                                    </div>
                                    <a
                                        href={selectedAttraction.mapLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sand-600 font-medium hover:text-sand-800 transition-colors"
                                    >
                                        {t('attractions.viewOnMap')} →
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
