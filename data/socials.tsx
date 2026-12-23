import {
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
} from "@phosphor-icons/react/ssr"
import type { IUiSocialLinksList } from "sawyer-ui"

import { LIST_CONTACTS } from "./contacts"

// Соцсети с иконками для UiSocialLinks: первый экран главной и футер
export const LIST_SOCIALS: IUiSocialLinksList[] = [
  {
    icon: <TelegramLogo />,
    title: LIST_CONTACTS.telegram.title,
    link: LIST_CONTACTS.telegram.url,
  },
  {
    icon: <LinkedinLogo />,
    title: LIST_CONTACTS.linkedin.title,
    link: LIST_CONTACTS.linkedin.url,
  },
  {
    icon: <GithubLogo />,
    title: LIST_CONTACTS.github.title,
    link: LIST_CONTACTS.github.url,
  },
  {
    icon: <InstagramLogo />,
    title: LIST_CONTACTS.instagram.title,
    link: LIST_CONTACTS.instagram.url,
  },
]
