import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Star, Wifi, Coffee, Car, Wind, ExternalLink, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import kerdadaImg from '../assets/kerdada_real.webp';
import lecaidImg from '../assets/lecaid_real.webp';
import darmaaImg from '../assets/darmaa_real.webp';
import rosedessablesImg from '../assets/rosedessables_real.webp';
import guesthouseImg from '../assets/guesthouse.webp';
import InteractiveMap from './InteractiveMap';

export default function WhereToSleep() {
    const { t } = useLanguage();
    const [selectedId, setSelectedId] = useState(null);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        if (!selectedId) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setSelectedId(null);
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow || '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedId]);

    const hotels = [
        {
            id: 'kerdada',
            name: "Hôtel Kerdada",
            type: "hotel",
            stars: 5,
            price: "$$$",
            image: kerdadaImg,
            location: t('sleep.locations.center'),
            features: ["wifi", "pool", "restaurant", "parking"],
            mapLink: "https://www.google.com/maps/search/Hôtel+Kerdada+Bou+Saada"
        },
        {
            id: 'lecaid',
            name: "Hôtel Le Caïd",
            type: "hotel",
            stars: 4,
            price: "$$",
            image: lecaidImg,
            location: t('sleep.locations.biskraRoad'),
            features: ["wifi", "pool", "parking"],
            mapLink: "https://www.google.com/maps/search/Hôtel+Le+Caïd+Bou+Saada"
        },
        {
            id: 'darmaa',
            name: "Dar M'aa",
            type: "guest_house",
            stars: 0,
            price: "$$",
            image: darmaaImg,
            location: t('sleep.locations.palmGrove'),
            features: ["wifi", "breakfast", "garden"],
            mapLink: "https://www.google.com/maps/search/Dar+M'aa+Bou+Saada"
        },
        {
            id: 'rosedessables',
            name: "La Rose des Sables",
            type: "guest_house",
            stars: 0,
            price: "$$",
            image: rosedessablesImg,
            location: t('sleep.locations.ksar'),
            features: ["breakfast", "authentic"],
            mapLink: "https://www.google.com/maps/search/Maison+d'hote+La+Rose+des+Sables+Bou+Saada"
        },
        {
            id: 'guestnest',
            name: "Bou Saada Guest Nest",
            type: "guest_house",
            stars: 0,
            price: "$$",
            image: guesthouseImg,
            location: t('sleep.locations.center'),
            features: ["wifi", "kitchen", "workspace"],
            mapLink: "https://www.google.com/maps/search/Bou+Saada+Guest+Nest"
        }
    ];

    const filteredHotels = filter === 'all'
        ? hotels
        : hotels.filter(h => h.type === filter);

    const getFeatureIcon = (feature) => {
        switch (feature) {
            case 'wifi': return <Wifi className="w-3 h-3" />;
            case 'pool': return <Wind className="w-3 h-3" />;
            case 'restaurant': return <Coffee className="w-3 h-3" />;
            case 'parking': return <Car className="w-3 h-3" />;
            case 'breakfast': return <Coffee className="w-3 h-3" />;
            case 'garden': return <Wind className="w-3 h-3" />;
            default: return <Star className="w-3 h-3" />;
        }
    };

    const handleMarkerClick = (id) => {
        const hotel = hotels.find(h => h.id === id);
        if (hotel) setSelectedId(hotel);
    };

    return (
        <section className="py-24 bg-sand-50 relative overflow-hidden" id="sleep">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-gold text-sm font-bold tracking-widest uppercase mb-2 block">{t('sleep.title')}</span>
                    <h2 className="text-4xl md:text-5xl font-display text-night-900 mb-6">{t('sleep.subtitle')}</h2>

                    {/* Filters - Only visible on Mobile since Desktop uses Map */}
                    <div className="flex md:hidden justify-center gap-4 mt-8">
                        {['all', 'hotel', 'guest_house'].map((type) => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === type
                                        ? 'bg-night-900 text-sand-50 shadow-lg scale-105'
                                        : 'bg-white text-night-600 hover:bg-sand-100'
                                    }`}
                            >
                                {t(`sleep.filters.${type === 'hotel' ? 'hotels' : type === 'guest_house' ? 'guesthouses' : 'all'}`)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* DESKTOP VIEW: Interactive Map */}
                <div className="hidden md:block">
                    <InteractiveMap onMarkerClick={handleMarkerClick} />
                    <p className="text-center text-night-400 text-sm mt-4 italic opacity-70">
                        {t('map.subtitle') || "Cliquez sur les marqueurs pour explorer."}
                    </p>
                </div>

                {/* MOBILE VIEW: Cards Grid */}
                <div className="md:hidden grid grid-cols-1 gap-8">
                    {filteredHotels.map((hotel) => (
                        <motion.div
                            layoutId={`card-${hotel.id}`}
                            key={hotel.id}
                            onClick={() => setSelectedId(hotel)}
                            className="bg-white rounded-3xl overflow-hidden shadow-lg cursor-pointer group"
                            whileTap={{ scale: 0.98 }}
                        >
                            <div className="relative h-64 overflow-hidden">
                                <motion.img
                                    layoutId={`image-${hotel.id}`}
                                    src={hotel.image}
                                    alt={hotel.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-night-900 uppercase tracking-wider">
                                    {t(`sleep.types.${hotel.type}`)}
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <motion.h3 layoutId={`title-${hotel.id}`} className="text-xl font-display text-night-900 mb-1">{hotel.name}</motion.h3>
                                        <div className="flex items-center text-night-500 text-sm">
                                            <MapPin className="w-3 h-3 mr-1" />
                                            {hotel.location}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-gold flex mb-1">
                                            {[...Array(hotel.stars || 1)].map((_, i) => (
                                                <Star key={i} className="w-3 h-3 fill-current" />
                                            ))}
                                        </div>
                                        <span className="text-night-900 font-bold">{hotel.price}</span>
                                    </div>
                                </div>
                                <p className="text-night-600 text-sm line-clamp-2 mb-4">
                                    {t(`sleep.items.${hotel.id}.desc`)}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Expanded Card Overlay */}
            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        key="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
                    >
                        {/* Backdrop */}
                        <div
                            className="absolute inset-0 bg-night-900/60 backdrop-blur-md"
                            onClick={() => setSelectedId(null)}
                        />

                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}

                            className="bg-white w-full max-w-4xl h-[85vh] md:h-auto md:max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row pointer-events-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                aria-label={t('common.close')}
                                onClick={() => setSelectedId(null)}
                                className="absolute top-4 right-4 z-20 bg-white/50 hover:bg-white p-2 rounded-full transition-colors backdrop-blur-md"
                            >
                                <X className="w-6 h-6 text-night-900" />
                            </button>

                            {/* Left: Image */}
                            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                                <motion.img
                                    src={selectedId.image}
                                    alt={selectedId.name}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
                                <div className="absolute bottom-4 left-4 text-white md:hidden">
                                    <h3 className="text-3xl font-display mb-1">{selectedId.name}</h3>
                                    <p className="opacity-90">{selectedId.location}</p>
                                </div>
                            </div>

                            {/* Right: Details */}
                            <div className="w-full md:w-1/2 p-8 overflow-y-auto bg-white">
                                <div className="hidden md:block mb-6">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="text-gold text-sm font-bold uppercase tracking-widest mb-2">{t(`sleep.types.${selectedId.type}`)}</div>
                                            <h3 className="text-4xl font-display text-night-900 mb-2">{selectedId.name}</h3>
                                            <div className="flex items-center text-night-500">
                                                <MapPin className="w-4 h-4 mr-2" />
                                                {selectedId.location}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-gold flex gap-1 mb-2 justify-end">
                                                {[...Array(selectedId.stars || 1)].map((_, i) => (
                                                    <Star key={i} className="w-4 h-4 fill-current" />
                                                ))}
                                            </div>
                                            <span className="text-2xl font-bold text-night-900">{selectedId.price}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <h4 className="text-lg font-bold text-night-900 mb-2">{t('sleep.about')}</h4>
                                        <p className="text-night-600 leading-relaxed">
                                            {t(`sleep.items.${selectedId.id}.details`) || t(`sleep.items.${selectedId.id}.desc`)}
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="text-lg font-bold text-night-900 mb-3">{t('sleep.amenities')}</h4>
                                        <div className="flex flex-wrap gap-3">
                                            {selectedId.features.map((feature, i) => (
                                                <div key={i} className="flex items-center gap-2 bg-sand-100 px-4 py-2 rounded-xl text-night-700 text-sm">
                                                    {getFeatureIcon(feature)}
                                                    <span>{t(`sleep.features.${feature}`)}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-sand-100 flex flex-col gap-3">
                                        <a
                                            href={selectedId.mapLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full bg-night-900 text-sand-50 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gold transition-colors"
                                        >
                                            <ExternalLink className="w-5 h-5" />
                                            {t('sleep.map')}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
