import coverInstagram from "./img/qr-instagram.svg"
import coverTelegram from "./img/qr-telegram.svg"
import coverWebsite from "./img/qr-website.svg"
import coverLinkedin from "./img/qr-linkedin.svg"

import type { IStaticImageData } from "sawyer-ui"

import { LIST_CONTACTS } from "@/data/contacts"

interface IListQR {
  title: string
  img: IStaticImageData
  name?: string | null
}

export const LIST_QR: IListQR[] = [
  {
    title: LIST_CONTACTS.instagram.title,
    img: coverInstagram,
    name: LIST_CONTACTS.instagram.username,
  },
  {
    title: LIST_CONTACTS.telegram.title,
    img: coverTelegram,
    name: LIST_CONTACTS.telegram.username,
  },
  {
    title: LIST_CONTACTS.linkedin.title,
    img: coverLinkedin,
    name: LIST_CONTACTS.linkedin.username,
  },
  {
    title: LIST_CONTACTS.website.title,
    img: coverWebsite,
    name: LIST_CONTACTS.website.username,
  },
]
