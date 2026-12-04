import { motion } from 'framer-motion';
import { Film, Clapperboard, Star } from 'lucide-react';
import RevealText from './ui/RevealText';
import { useLanguage } from '../context/LanguageContext';

const getFilms = (t) => [
    {
        id: 1,
        title: t('cinema.films.samson.title'),
        year: "1949",
        director: "Cecil B. DeMille",
        image: "/samson.webp",
        imageFit: "object-top", // Show the top of the poster/scene
        description: t('cinema.films.samson.desc'),
        icon: Star
    },
    {
        id: 2,
        title: t('cinema.films.cesar.title'),
        year: "1966",
        director: "Enzo Peri",
        image: "/trois-pistolets.webp",
        imageFit: "object-top",
        description: t('cinema.films.cesar.desc'),
        icon: Clapperboard
    },
    {
        id: 3,
        title: t('cinema.films.hassan.title'),
        year: "1963",
        director: "Mohammed Lakhdar-Hamina",
        image: "/hassan-terro.webp",
        imageFit: "object-top",
        description: t('cinema.films.hassan.desc'),
        icon: Film
    }
];

export default function Cinema() {
    const { t } = useLanguage();
    const films = getFilms(t);

    return (
        <section id="cinema" className="bg-sand-50 py-32 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-night-900/5 to-transparent" />

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <span className="text-gold text-sm font-bold tracking-widest uppercase mb-4 block">{t('cinema.tag')}</span>

                    <h2 className="text-5xl md:text-7xl font-display font-bold text-night-900 mb-6">
                        <RevealText>{t('cinema.title')}</RevealText>
                    </h2>
                    <p className="text-night-600 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                        {t('cinema.desc')}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {films.map((film, index) => (
                        <motion.div
                            key={film.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative h-[600px] rounded-2xl overflow-hidden shadow-lg cursor-pointer bg-black"
                        >
                            <img
                                src={film.image}
                                alt={film.title}
                                loading="lazy"
                                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40 ${film.imageFit || 'object-center'}`}
                            />

                            <div className="absolute inset-0 p-8 flex flex-col justify-end items-center text-center">
                                <film.icon className="w-12 h-12 text-gold mb-6 transform -translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500" />

                                <span className="text-sand-300 text-sm font-bold tracking-widest uppercase mb-2">{film.year}</span>
                                <h3 className="text-3xl font-display text-white mb-2">{film.title}</h3>
                                <p className="text-sand-200 text-sm italic mb-6">{t('cinema.by')} {film.director}</p>

                                <p className="text-white/90 leading-relaxed transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                    {film.description}
                                </p>
                            </div>

                            {/* Film strip border effect */}
                            <div className="absolute left-4 top-0 bottom-0 w-2 border-l-2 border-dashed border-white/20" />
                            <div className="absolute right-4 top-0 bottom-0 w-2 border-r-2 border-dashed border-white/20" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
