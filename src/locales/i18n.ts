import { createI18n } from "vue-i18n/index";

const messages = {
  en: {
    about: "AboutTSSTTSTSTS",
  },
  de: {
    about: "about_de",
  },
};

const i18n = createI18n({
  legacy: false,
  locale: "en",
  globalInjection: true,
  messages,
});

export default i18n;