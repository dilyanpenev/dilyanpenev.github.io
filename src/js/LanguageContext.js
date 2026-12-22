import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext();

function read() {
    try { return localStorage.getItem('lang') || 'en'; } catch { return 'en'; }
}

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState(read);

    useEffect(() => {
        document.documentElement.lang = lang;
        try { localStorage.setItem('lang', lang); } catch { }
    }, [lang]);

    const t = (en, bg) => (lang === 'bg' ? bg : en);
    const toggle = () => setLang(lang === 'bg' ? 'en' : 'bg');

    return <LanguageContext.Provider value={{ t, toggle }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
