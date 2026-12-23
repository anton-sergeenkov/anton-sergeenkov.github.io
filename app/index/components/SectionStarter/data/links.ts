import coverTelegram from "./img/telegram.svg"
import coverLinkedin from "./img/linkedin.svg"
import coverGithub from "./img/github.svg"
import coverInstagram from "./img/instagram.svg"

import type { IUiSocialLinksList } from "sawyer-ui"

import { LIST_CONTACTS } from "@/data/contacts"

export const LIST_LINKS: IUiSocialLinksList[] = [
  {
    img: coverLinkedin,
    title: LIST_CONTACTS.linkedin.title,
    link: LIST_CONTACTS.linkedin.url,
  },
  {
    img: coverTelegram,
    title: LIST_CONTACTS.telegram.title,
    link: LIST_CONTACTS.telegram.url,
  },
  {
    img: coverGithub,
    title: LIST_CONTACTS.github.title,
    link: LIST_CONTACTS.github.url,
  },
  {
    img: coverInstagram,
    title: LIST_CONTACTS.instagram.title,
    link: LIST_CONTACTS.instagram.url,
  },
]
