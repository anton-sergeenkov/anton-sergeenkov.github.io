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
// New/UiQrCode → Download, minModules: 37 (одинаковая сетка у всех кодов)
export const LIST_QR: IUiQrPanelItem[] = [
  {
    title: LIST_CONTACTS.telegram.title,
    icon: <TelegramLogo />,
    img: qrTelegram,
    link: {
      title: LIST_CONTACTS.telegram.username,
      href: LIST_CONTACTS.telegram.url,
    },
  },
  {
    title: LIST_CONTACTS.instagram.title,
    icon: <InstagramLogo />,
    img: qrInstagram,
    link: {
      title: LIST_CONTACTS.instagram.username,
      href: LIST_CONTACTS.instagram.url,
    },
  },
  {
    title: LIST_CONTACTS.linkedin.title,
    icon: <LinkedinLogo />,
    img: qrLinkedin,
    link: {
      title: LIST_CONTACTS.linkedin.username,
      href: LIST_CONTACTS.linkedin.url,
    },
  },
  {
    title: LIST_CONTACTS.website.title,
    icon: <Globe />,
    img: qrWebsite,
    link: {
      // Имени у сайта нет — адрес без https://
      title: new URL(LIST_CONTACTS.website.url).host,
      href: LIST_CONTACTS.website.url,
    },
  },
]
