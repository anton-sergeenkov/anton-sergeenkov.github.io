import {
  Globe,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
} from "@phosphor-icons/react/ssr"
import type { IUiQrPanelItem } from "sawyer-ui"

import { LIST_CONTACTS } from "@/data/contacts"

import qrTelegram from "./img/qr-telegram.svg"
import qrInstagram from "./img/qr-instagram.svg"
import qrLinkedin from "./img/qr-linkedin.svg"
import qrWebsite from "./img/qr-website.svg"

// Коды — готовые файлы, адрес записан внутри картинки. Поменялся адрес
// в LIST_CONTACTS — файл нужно создать заново: Storybook sawyer-ui,
// QR/UiQrCode → Download, minModules: 37 (одинаковая сетка у всех кодов)
export const LIST_QR: IUiQrPanelItem[] = [
  {
    label: LIST_CONTACTS.telegram.title,
    icon: <TelegramLogo />,
    src: qrTelegram,
    link: {
      label: LIST_CONTACTS.telegram.username,
      href: LIST_CONTACTS.telegram.url,
    },
  },
  {
    label: LIST_CONTACTS.instagram.title,
    icon: <InstagramLogo />,
    src: qrInstagram,
    link: {
      label: LIST_CONTACTS.instagram.username,
      href: LIST_CONTACTS.instagram.url,
    },
  },
  {
    label: LIST_CONTACTS.linkedin.title,
    icon: <LinkedinLogo />,
    src: qrLinkedin,
    link: {
      label: LIST_CONTACTS.linkedin.username,
      href: LIST_CONTACTS.linkedin.url,
    },
  },
  {
    label: LIST_CONTACTS.website.title,
    icon: <Globe />,
    src: qrWebsite,
    link: {
      // Имени у сайта нет — адрес без https://
      label: new URL(LIST_CONTACTS.website.url).host,
      href: LIST_CONTACTS.website.url,
    },
  },
]
