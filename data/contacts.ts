export interface IContactsListItems {
  url: string
  title: string
  username?: string | null
}

// satisfies: каждое значение проверяется по IContactsListItems,
// а ключи (telegram, github…) остаются точными — с автодополнением
export const LIST_CONTACTS = {
  // Социальные сети
  linkedin: {
    url: "https://www.linkedin.com/in/sergeenkov-anton",
    title: "LinkedIn",
    username: "sergeenkov-anton",
  },
  instagram: {
    url: "https://www.instagram.com/anton.sergeenkov",
    title: "Instagram",
    username: "anton.sergeenkov",
  },

  // Мессенджеры
  telegram: {
    url: "https://t.me/anton_sergeenkov",
    title: "Telegram",
    username: "anton_sergeenkov",
  },

  // Developer
  website: {
    url: "https://anton-sergeenkov.github.io",
    title: "Website",
    username: null,
  },
  github: {
    url: "https://github.com/anton-sergeenkov",
    title: "GitHub",
    username: "anton-sergeenkov",
  },
  habr: {
    url: "https://habr.com/ru/users/anton-sergeenkov",
    title: "Habr",
    username: "@anton-sergeenkov",
  },
  habr_articles: {
    url: "https://habr.com/ru/users/anton-sergeenkov/articles/",
    title: "Habr Publications",
    username: null,
  },
  codesandbox: {
    url: "https://codesandbox.io/u/anton-sergeenkov",
    title: "CodeSandbox",
    username: null,
  },
  codepen: {
    url: "https://codepen.io/anton-sergeenkov",
    title: "CodePen",
    username: null,
  },
  npm: {
    url: "https://www.npmjs.com/~anton-sergeenkov",
    title: "NPM",
    username: null,
  },

  // CV
  cv_en: {
    url: "https://anton-sergeenkov.github.io/cv-en.pdf",
    title: "CV (en)",
    username: null,
  },
  cv_ru: {
    url: "https://anton-sergeenkov.github.io/cv-ru.pdf",
    title: "CV (ru)",
    username: null,
  },

  // E-mail
  email_gmail: {
    url: "anthony.sergeenkov@gmail.com",
    title: "Google Mail",
    username: null,
  },
  email_yandex: {
    url: "anthony.sergeenkov@yandex.ru",
    title: "Yandex Mail",
    username: null,
  },
} satisfies Record<string, IContactsListItems>
