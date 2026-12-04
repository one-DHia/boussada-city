import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('language') || 'fr';
    });

    useEffect(() => {
        localStorage.setItem('language', language);

        // Handle Direction (RTL/LTR)
        const direction = language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.dir = direction;
        document.documentElement.lang = language;

        // Add font helper class if needed
        if (language === 'ar') {
            document.body.classList.add('font-arabic');
        } else {
            document.body.classList.remove('font-arabic');
        }
    }, [language]);

    const t = (key, variables = {}) => {
        const keys = key.split('.');
        let value = translations[language];

        for (const k of keys) {
            if (!value) break;
            value = value[k];
        }

        if (typeof value !== 'string') {
            console.warn(`[i18n] Missing key: ${key} (${language})`);
            return key; // Fallback to key
        }

        return value.replace(/\{(\w+)\}/g, (_, v) => {
            return variables[v] !== undefined ? variables[v] : `{${v}}`;
        });
    };

    const changeLanguage = (lang) => {
        if (translations[lang]) {
            setLanguage(lang);
        }
    };

    return (
        <LanguageContext.Provider value={{ language, changeLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
