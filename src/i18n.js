import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import uz from "./locales/uz.json";
import ru from "./locales/ru.json";
import tr from "./locales/tr.json";
import ko from "./locales/ko.json";
import es from "./locales/es.json"; 

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    uz: { translation: uz },
    ru: { translation: ru },
    tr: { translation: tr },
    ko: { translation: ko },
    es: { translation: es } 
  },
  lng: "ko", 
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
