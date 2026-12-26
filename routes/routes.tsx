import { QrCode, Stack, User } from "@phosphor-icons/react/ssr"
import type { IUiNavDropdownItem, IUiNavMenuItem } from "sawyer-ui"

import { LIST_CONTACTS } from "@/data/contacts"

// Пути со слешем на конце, как адреса страниц (trailingSlash в next.config.js):
// по совпадению с текущим адресом подсвечивается активный пункт меню.
// leftSection видна только в мобильном меню «Menu»
export const ROUTES: IUiNavMenuItem[] = [
  {
    label: "Profile",
    href: "/",
    leftSection: <User />,
  },
  {
    label: "Technologies Stack",
    href: "/stack/",
    leftSection: <Stack />,
  },
  {
    label: "QR Codes",
    href: "/qr/",
    leftSection: <QrCode />,
  },
]

// CV — меню в шапке и на первом экране главной, со значком типа файла
export const ROUTES_CV: IUiNavDropdownItem[] = [
  {
    label: "English version",
    href: LIST_CONTACTS.cv_en.url,
    rightSection: "pdf",
  },
  {
    label: "Russian version",
    href: LIST_CONTACTS.cv_ru.url,
    rightSection: "pdf",
  },
]
