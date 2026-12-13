// All user-facing copy lives here, one block per language.
// English is the default (served at "/"), Ukrainian lives under "/uk/".
export const languages = ['en', 'uk'] as const;
export type Lang = (typeof languages)[number];

export const ui = {
  en: {
    htmlLang: 'en',
    name: 'Tetiana Tukash',
    title: 'Tetiana Tukash — UX/UI designer, Prague',
    description:
      'I turn large bodies of content into clear, accessible structures, so people find what they need quickly.',
    skip: 'Skip to content',
    menu: 'Menu',
    nav: { work: 'Work', about: 'About', contact: 'Contact', cv: 'CV ↓' },
    otherLang: { label: 'UA', aria: 'Читати українською', lang: 'uk' },
    hero: {
      eyebrow: 'UX/UI designer · Prague',
      title: 'Digital products for publishers, libraries, archives and education.',
      value:
        'I turn large bodies of content into clear, accessible structures, so people find what they need quickly.',
      availability: 'Open to remote & hybrid roles and freelance projects',
      viewWork: 'View work',
      emailMe: 'Email me',
    },
    workLabel: 'Selected work',
    cases: [
      {
        slug: 'ekslibris',
        kind: 'Mobile app',
        summary: 'Book club app for Ukrainian readers · design system, WCAG AA',
      },
      {
        slug: 'campusbookswap',
        kind: 'Web service',
        summary: 'Textbook exchange for students in Prague · research, user flow',
      },
      {
        slug: 'look-at-me',
        kind: 'Website redesign',
        summary: 'Hair salon website · services, prices, online booking',
      },
    ],
  },
  uk: {
    htmlLang: 'uk',
    name: 'Тетяна Тукаш',
    title: 'Тетяна Тукаш — UX/UI-дизайнерка, Прага',
    description:
      'Перетворюю великі обсяги контенту на зрозумілі, доступні структури, щоб люди швидко знаходили потрібне.',
    skip: 'Перейти до вмісту',
    menu: 'Меню',
    nav: { work: 'Роботи', about: 'Про мене', contact: 'Контакти', cv: 'CV ↓' },
    otherLang: { label: 'EN', aria: 'Read in English', lang: 'en' },
    hero: {
      eyebrow: 'UX/UI-дизайнерка · Прага',
      title: 'Цифрові продукти для видавництв, бібліотек, архівів та освіти.',
      value:
        'Перетворюю великі обсяги контенту на зрозумілі, доступні структури, щоб люди швидко знаходили потрібне.',
      availability: 'Відкрита до віддаленої та гібридної роботи й фриланс-проєктів',
      viewWork: 'Дивитися роботи',
      emailMe: 'Написати мені',
    },
    workLabel: 'Вибрані роботи',
    cases: [
      {
        slug: 'ekslibris',
        kind: 'Мобільний застосунок',
        summary: 'Застосунок книжкового клубу для українських читачів · дизайн-система, WCAG AA',
      },
      {
        slug: 'campusbookswap',
        kind: 'Вебсервіс',
        summary: 'Обмін підручниками для студентів у Празі · дослідження, user flow',
      },
      {
        slug: 'look-at-me',
        kind: 'Редизайн сайту',
        summary: 'Сайт перукарні · послуги, ціни, онлайн-запис',
      },
    ],
  },
} as const;

/** Site-relative path for a language: English at the root, Ukrainian under /uk. */
export function localePath(lang: Lang, path = '/'): string {
  if (lang === 'en') return path;
  return path === '/' ? '/uk/' : `/uk${path}`;
}
