import { MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-night-950 text-sand-50 pt-24 pb-12 px-6 border-t border-white/5">
            <div className="container mx-auto max-w-5xl">
                <div className="grid md:grid-cols-2 gap-16 mb-20">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <MapPin className="text-gold" />
                            <h3 className="text-2xl font-display font-bold tracking-wider text-sand-50">{t('hero.title')}</h3>
                        </div>
                        <p className="text-sand-100/60 text-sm leading-relaxed max-w-md">
                            {t('footer.brandDesc')}
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="md:justify-self-end">
                        <h4 className="text-white font-bold tracking-widest uppercase text-sm mb-8">{t('footer.navTitle')}</h4>
                        <div className="flex flex-col gap-4 text-sand-100/60 text-sm">
                            <FooterLink href="#">{t('nav.home')}</FooterLink>
                            <FooterLink href="#history">{t('nav.history')}</FooterLink>
                            <FooterLink href="#heritage">{t('nav.heritage')}</FooterLink>
                            <FooterLink href="#gastronomy">{t('nav.gastronomy')}</FooterLink>
                        </div>
                    </div>
                </div>

                <div className="text-center border-t border-white/5 pt-8 space-y-2">
                    <p className="text-sand-100/40 text-xs tracking-widest uppercase">
                        © {new Date().getFullYear()} {t('footer.copyright')}
                    </p>
                    <p className="text-sand-100/60 text-xs tracking-wider">
                        {t('footer.madeBy')}{' '}
                        <a
                            href="https://www.dhianb.site/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gold font-bold hover:underline transition-colors"
                        >
                            nb.dhia
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}

function FooterLink({ href, children }) {
    return (
        <a href={href} className="hover:text-gold transition-colors duration-300 flex items-center gap-2 group">
            <span className="w-0 group-hover:w-2 h-[1px] bg-gold transition-all duration-300" />
            {children}
        </a>
    );
}
