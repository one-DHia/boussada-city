import { motion } from 'framer-motion';
import RevealText from './ui/RevealText';
import { useLanguage } from '../context/LanguageContext';
import ParallaxImage from './ui/ParallaxImage';

const getHeritageItems = (t) => [
    {
        id: 1,
        title: t('heritage.items.burnous.title'),
        category: t('heritage.items.burnous.category'),
        images: ["/kachabia.webp", "/burnous.webp"],
        description: t('heritage.items.burnous.desc'),
        colSpan: "md:col-span-2"
    },
    {
        id: 2,
        title: t('heritage.items.knife.title'),
        category: t('heritage.items.knife.category'),
        image: "/couteau.webp",
        description: t('heritage.items.knife.desc'),
        colSpan: "md:col-span-1"
    },
    {
        id: 3,
        title: t('heritage.items.jewelry.title'),
        category: t('heritage.items.jewelry.category'),
        image: "/bijoux.webp",
        imageFit: "object-contain",
        containerClass: "bg-black",
        description: t('heritage.items.jewelry.desc'),
        colSpan: "md:col-span-3"
    }
];

export default function Heritage() {
    const { t } = useLanguage();
    const heritageItems = getHeritageItems(t);

    return (
        <section id="heritage" className="bg-night-900 text-sand-50 py-32 px-6">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
                >
                    <div>
                        <span className="text-gold text-sm font-bold tracking-widest uppercase mb-4 block">{t('heritage.tag')}</span>

                        <h2 className="text-5xl md:text-7xl font-display font-bold">
                            <RevealText>{t('heritage.title')}</RevealText>
                        </h2>
                    </div>
                    <p className="text-sand-100/60 max-w-md text-lg font-light leading-relaxed">
                        {t('heritage.desc')}
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6">
                    {heritageItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className={`group relative h-[500px] overflow-hidden rounded-3xl cursor-pointer ${item.colSpan} ${item.containerClass || ''}`}
                        >
                            {item.images ? (
                                <div className="absolute inset-0 flex h-full w-full">
                                    <div className="w-1/2 h-full relative overflow-hidden">
                                        <ParallaxImage
                                            src={item.images[0]}
                                            alt={item.title}
                                            speed={50}
                                            className="w-full h-full"
                                        />
                                    </div>
                                    <div className="w-1/2 h-full relative overflow-hidden">
                                        <ParallaxImage
                                            src={item.images[1]}
                                            alt={item.title}
                                            speed={-50}
                                            className="w-full h-full"
                                        />
                                    </div>
                                </div>
                            ) : (
                                <ParallaxImage
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full"
                                />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-10 flex flex-col justify-end opacity-90 transition-opacity duration-300">
                                <span className="text-gold text-xs font-bold tracking-widest uppercase mb-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">{item.category}</span>
                                <h3 className="text-3xl font-display text-white mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.title}</h3>
                                <p className="text-white/80 text-base leading-relaxed max-w-lg transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
