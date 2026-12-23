import type { IMenuItem, IUiMenuDropdownItem } from "sawyer-ui"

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

// CV — меню в шапке и на первом экране главной, со значком типа файла
export const ROUTES_CV: IUiMenuDropdownItem[] = [
  {
    title: "English version",
    path: LIST_CONTACTS.cv_en.url,
    icon: "pdf",
  },
  {
    title: "Russian version",
    path: LIST_CONTACTS.cv_ru.url,
    icon: "pdf",
  },
]
