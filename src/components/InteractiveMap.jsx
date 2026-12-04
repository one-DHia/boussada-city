import React from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { Hotel, Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import mapImg from '../assets/map_isometric.webp';

const MapMarker = ({ x, y, type, typeLabel, title, onClick, delay, bounceDelay }) => {
    return (
        <motion.button
            type="button"
            aria-label={`${title} - ${typeLabel}`}
            initial={{ opacity: 0, scale: 0, y: -20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay, type: "spring", stiffness: 200, damping: 15 }}
            viewport={{ once: true }}
            className="absolute z-20 group cursor-pointer bg-transparent border-0 p-0"
            style={{ left: `${x}%`, top: `${y}%` }}
            onClick={onClick}
        >
            <div className="relative -translate-x-1/2 -translate-y-full hover:scale-110 transition-transform duration-300">
                {/* 3D Pin Effect */}
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: bounceDelay }}
                    className={`relative w-12 h-12 ${type === 'hotel' ? 'bg-gold' : 'bg-night-900'} rounded-full flex items-center justify-center shadow-lg border-4 border-white transform-gpu preserve-3d`}
                >
                    {type === 'hotel' ? <Hotel className="w-5 h-5 text-sand-50" /> : <Home className="w-5 h-5 text-sand-50" />}

                    {/* Shadow Blob */}
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/20 blur-sm rounded-full animate-pulse" />
                </motion.div>

                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-white px-4 py-2 rounded-xl shadow-xl text-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 pointer-events-none transform translate-y-2 group-hover:translate-y-0">
                    <span className="text-night-900 font-bold text-sm block">{title}</span>
                    <span className="text-xs text-gold font-medium uppercase tracking-wide">{typeLabel}</span>

                    {/* Arrow */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-white" />
                </div>
            </div>
        </motion.button>
    );
};

export default function InteractiveMap({ onMarkerClick }) {
    const { t } = useLanguage();

    // Mouse Tilt Effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        mouseX.set(x * 10);
        mouseY.set(y * -10);
    };

    const mouseRotateX = useSpring(mouseY, { stiffness: 100, damping: 30 });
    const mouseRotateY = useSpring(mouseX, { stiffness: 100, damping: 30 });

    const locations = [
        { id: 'kerdada', title: "Hôtel Kerdada", type: "hotel", x: 45, y: 40 },
        { id: 'lecaid', title: "Hôtel Le Caïd", type: "hotel", x: 75, y: 25 },
        { id: 'darmaa', title: "Dar M'aa", type: "guest_house", x: 30, y: 65 },
        { id: 'rosedessables', title: "La Rose des Sables", type: "guest_house", x: 55, y: 55 },
        { id: 'guestnest', title: "Bou Saada Guest Nest", type: "guest_house", x: 20, y: 35 },
    ];

    return (
        <div className="w-full perspective-1000 py-8">
            <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
                style={{
                    rotateX: mouseRotateX,
                    rotateY: mouseRotateY,
                    transformStyle: "preserve-3d"
                }}
                className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl shadow-2xl overflow-hidden border-4 border-white transform-gpu transition-shadow duration-500 hover:shadow-gold/20 cursor-move"
            >
                {/* Map Image */}
                <img
                    src={mapImg}
                    alt={t('map.alt')}
                    loading="lazy"
                    className="w-full h-full object-cover scale-110"
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-sand-50/20 to-transparent pointer-events-none" />

                {/* Markers */}
                {locations.map((loc, i) => (
                    <MapMarker
                        key={loc.id}
                        {...loc}
                        typeLabel={t(`sleep.types.${loc.type}`)}
                        delay={0.2 + (i * 0.1)}
                        bounceDelay={i * 0.35}
                        onClick={() => onMarkerClick && onMarkerClick(loc.id)}
                    />
                ))}

                {/* Compass */}
                <div aria-hidden="true" className="absolute bottom-8 right-8 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center p-1 animate-slow-spin pointer-events-none">
                    <div className="w-full h-full border-2 border-night-900 rounded-full relative flex items-center justify-center">
                        <div className="absolute top-0 text-xs font-bold text-gold">N</div>
                        <div className="w-0.5 h-10 bg-night-900 rotate-45" />
                        <div className="w-10 h-0.5 bg-night-900 rotate-45" />
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
