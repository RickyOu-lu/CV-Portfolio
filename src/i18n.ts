import i18next from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';
const storageKey = 'ricky-language';
const preferred = localStorage.getItem(storageKey) === 'en' ? 'en' : 'zh';
void i18next.use(initReactI18next).init({
  lng: preferred, fallbackLng: 'zh', interpolation: { escapeValue: false },
  resources: {
    zh: { translation: { home: '首页', about: '关于我', works: '作品', journal: '摄影手记', contact: '联系', skip: '跳过开场', close: '关闭', all: '浏览全部作品' } },
    en: { translation: { home: 'Home', about: 'About', works: 'Works', journal: 'Journal', contact: 'Contact', skip: 'Skip intro', close: 'Close', all: 'View All Projects' } },
  },
});
export function useWords() {
  const { t, i18n } = useTranslation();
  const lang: 'zh' | 'en' = i18n.language === 'en' ? 'en' : 'zh';
  const word = (zh: string, en: string) => lang === 'zh' ? zh : en;
  const flip = () => {
    const next = lang === 'zh' ? 'en' : 'zh';
    localStorage.setItem(storageKey, next);
    void i18n.changeLanguage(next);
  };
  return { t, lang, word, flip };
}
