import type { IMenuItem } from "sawyer-ui"

import { LIST_CONTACTS } from "@/data/contacts"

// Пути со слешем на конце, как адреса страниц (trailingSlash в next.config.js):
// по совпадению с текущим адресом подсвечивается активный пункт меню
export const ROUTES: IMenuItem[] = [
  {
    title: "Profile",
    path: "/",
  },
  {
    title: "Technologies Stack",
    path: "/stack/",
  },
  {
    title: "QR",
    path: "/qr/",
  },
]

export const ROUTES_CV: IMenuItem[] = [
  {
    title: "English version",
    path: LIST_CONTACTS.cv_en.url,
  },
  {
    title: "Russian version",
    path: LIST_CONTACTS.cv_ru.url,
  },
]
