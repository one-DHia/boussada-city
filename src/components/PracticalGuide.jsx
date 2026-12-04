import React from 'react';
import { motion } from 'framer-motion';
import { Bus, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const InfoCard = ({ icon: Icon, title, children, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        className="bg-white p-8 rounded-2xl shadow-sm border border-sand-200 hover:shadow-md transition-shadow duration-300 h-full"
    >
        <div className="w-12 h-12 bg-sand-100 rounded-full flex items-center justify-center mb-6 text-sand-600">
            <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-display text-night-900 mb-4">{title}</h3>
        <div className="text-night-600 space-y-2 text-sm leading-relaxed">
            {children}
        </div>
    </motion.div>
);

export default function PracticalGuide() {
    const { t } = useLanguage();

    return (
        <section id="guide" className="py-24 bg-sand-50">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-sand-600 uppercase tracking-[0.2em] text-sm font-medium">{t('guide.tag')}</span>
                    <h2 className="text-4xl md:text-5xl font-display text-night-900 mt-4">{t('guide.title')}</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Transport */}
                    <InfoCard icon={Bus} title={t('guide.transport.title')} delay={0.1}>
                        <p className="mb-2"><strong className="text-night-800">{t('guide.transport.route')}:</strong> {t('guide.transport.routeDesc')}</p>
                        <p><strong className="text-night-800">{t('guide.transport.bus')}:</strong> {t('guide.transport.busDesc')}</p>
                    </InfoCard>

                    {/* Season */}
                    <InfoCard icon={Calendar} title={t('guide.season.title')} delay={0.2}>
                        <p className="mb-2"><strong className="text-night-800">{t('guide.season.oct')}:</strong> {t('guide.season.octDesc')}</p>
                        <p><strong className="text-night-800">{t('guide.season.summer')}:</strong> {t('guide.season.summerDesc')}</p>
                    </InfoCard>
                </div>
            </div>
        </section>
    );
}
