import { QrCode, Stack, User } from "@phosphor-icons/react/ssr"
import type { IUiMenuDropdownItem } from "sawyer-ui"

import { LIST_CONTACTS } from "@/data/contacts"

// Пути со слешем на конце, как адреса страниц (trailingSlash в next.config.js):
// по совпадению с текущим адресом подсвечивается активный пункт меню.
// startIcon видна только в мобильном меню «Menu»
export const ROUTES: IUiMenuDropdownItem[] = [
  {
    title: "Profile",
    path: "/",
    startIcon: <User />,
  },
  {
    title: "Technologies Stack",
    path: "/stack/",
    startIcon: <Stack />,
  },
  {
    title: "QR",
    path: "/qr/",
    startIcon: <QrCode />,
  },
]

// CV — меню в шапке и на первом экране главной, со значком типа файла
export const ROUTES_CV: IUiMenuDropdownItem[] = [
  {
    title: "English version",
    path: LIST_CONTACTS.cv_en.url,
    endIcon: "pdf",
  },
  {
    title: "Russian version",
    path: LIST_CONTACTS.cv_ru.url,
    endIcon: "pdf",
  },
]
