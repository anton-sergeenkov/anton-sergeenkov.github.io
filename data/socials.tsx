import {
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
} from "@phosphor-icons/react/ssr"
import type { IUiSocialLinksItem } from "sawyer-ui"

import { LIST_CONTACTS } from "./contacts"

// Соцсети с иконками для UiSocialLinks: первый экран главной и футер
export const LIST_SOCIALS: IUiSocialLinksItem[] = [
  {
    icon: <TelegramLogo />,
    label: LIST_CONTACTS.telegram.title,
    href: LIST_CONTACTS.telegram.url,
  },
  {
    icon: <LinkedinLogo />,
    label: LIST_CONTACTS.linkedin.title,
    href: LIST_CONTACTS.linkedin.url,
  },
  {
    icon: <GithubLogo />,
    label: LIST_CONTACTS.github.title,
    href: LIST_CONTACTS.github.url,
  },
  {
    icon: <InstagramLogo />,
    label: LIST_CONTACTS.instagram.title,
    href: LIST_CONTACTS.instagram.url,
  },
]
