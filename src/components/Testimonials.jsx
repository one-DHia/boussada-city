import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquare, X, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Testimonials() {
    const { t } = useLanguage();
    const [reviews, setReviews] = useState(() => {
        try {
            const savedReviews = localStorage.getItem('bousaada_reviews');
            if (savedReviews) {
                const parsed = JSON.parse(savedReviews);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch {
            localStorage.removeItem('bousaada_reviews');
        }
        return [];
    });
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form State
    const [formData, setFormData] = useState({ name: '', rating: 5, message: '' });

    useEffect(() => {
        if (!isModalOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setIsModalOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isModalOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newReview = {
            id: Date.now(),
            ...formData,
            date: new Date().toLocaleDateString()
        };

        const updatedReviews = [newReview, ...reviews];
        setReviews(updatedReviews);
        localStorage.setItem('bousaada_reviews', JSON.stringify(updatedReviews));

        // Reset and Close
        setFormData({ name: '', rating: 5, message: '' });
        setIsModalOpen(false);
    };

    return (
        <section id="testimonials" className="py-24 bg-sand-50 relative overflow-hidden">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <span className="text-gold text-sm font-bold tracking-widest uppercase mb-2 block">{t('testimonials.tag')}</span>
                        <h2 className="text-4xl md:text-5xl font-display text-night-900">{t('testimonials.title')}</h2>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-night-900 text-sand-50 px-6 py-3 rounded-full font-medium hover:bg-gold transition-colors flex items-center gap-2"
                    >
                        <MessageSquare className="w-4 h-4" />
                        {t('testimonials.addBtn')}
                    </button>
                </div>

                {/* Reviews List */}
                <div className="min-h-[200px]">
                    {reviews.length === 0 ? (
                        <div className="text-center py-16 border-2 border-dashed border-sand-200 rounded-2xl bg-white/50">
                            <MessageSquare className="w-12 h-12 text-sand-300 mx-auto mb-4" />
                            <p className="text-night-600 font-display text-xl mb-2">{t('testimonials.empty.title')}</p>
                            <p className="text-sand-500 text-sm">{t('testimonials.empty.desc')}</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {reviews.map((review, i) => (
                                <motion.div
                                    key={review.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white p-6 rounded-2xl shadow-sm border border-sand-100"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-sand-100 rounded-full flex items-center justify-center text-gold font-bold">
                                                {review.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-night-900 leading-none">{review.name}</h4>
                                                <span className="text-xs text-sand-400">{review.date}</span>
                                            </div>
                                        </div>
                                        <div className="flex text-gold">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-sand-200'}`} />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-night-600 text-sm leading-relaxed">
                                        "{review.message}"
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-night-900/60 backdrop-blur-sm"
                            onClick={() => setIsModalOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-white w-full max-w-lg rounded-2xl p-8 shadow-2xl relative z-10"
                        >
                            <button
                                type="button"
                                aria-label={t('common.close')}
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-4 right-4 text-sand-400 hover:text-night-900"
                            >
                                <X />
                            </button>

                            <h3 className="text-2xl font-display text-night-900 mb-6">{t('testimonials.form.title')}</h3>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-night-700 mb-1">{t('testimonials.form.name')}</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-2 rounded-lg border border-sand-200 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-sand-50"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-night-700 mb-1">{t('testimonials.form.rating')}</label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                aria-label={`${star} / 5`}
                                                onClick={() => setFormData({ ...formData, rating: star })}
                                                className={`transition-colors ${formData.rating >= star ? 'text-gold fill-gold' : 'text-sand-300'}`}
                                            >
                                                <Star className={formData.rating >= star ? 'fill-current' : ''} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-night-700 mb-1">{t('testimonials.form.message')}</label>
                                    <textarea
                                        required
                                        rows="4"
                                        className="w-full px-4 py-2 rounded-lg border border-sand-200 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-sand-50"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-gold text-night-900 font-bold py-3 rounded-lg hover:bg-gold/90 transition-colors flex justify-center items-center gap-2"
                                >
                                    <Send className="w-4 h-4" />
                                    {t('testimonials.form.submit')}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
