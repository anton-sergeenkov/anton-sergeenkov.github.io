import type { IUiProjectCardsItem } from "sawyer-ui"

import coverLetscode from "./img/letscode.svg"
import coverBerserker from "./img/berserker.svg"
import coverHabr from "./img/habr.svg"
import coverHike from "./img/hike.svg"
import coverJedicoffee from "./img/jedicoffee.svg"
import coverUikit from "./img/ui-kit.svg"

export const LIST_PROJECTS: IUiProjectCardsItem[] = [
  // Developer
  {
    title: 'Educational project "Let\'s Code"',
    href: "https://letscode-dev.github.io/",
    src: coverLetscode,
    description: "School of Frontend Development, courses and mentoring",
    links: [
      { label: "Website", href: "https://letscode-dev.github.io/" },
      { label: "YouTube", href: "https://www.youtube.com/c/letscode-dev" },
    ],
  },
  {
    title: "Habr Publications",
    href: "https://habr.com/ru/users/anton-sergeenkov/articles/",
    src: coverHabr,
    description: "Development publications on website Habr",
    links: [
      {
        label: "Habr",
        href: "https://habr.com/ru/users/anton-sergeenkov/articles/",
      },
    ],
  },
  {
    title: 'Dev project "Sawyer-Ui"',
    href: "https://anton-sergeenkov.github.io/sawyer-ui/",
    src: coverUikit,
    description: "Ui-Kit for Developers",
    links: [
      {
        label: "StoryBook",
        href: "https://anton-sergeenkov.github.io/sawyer-ui/",
      },
      {
        label: "GitHub",
        href: "https://github.com/anton-sergeenkov/sawyer-ui/",
      },
    ],
  },

  // Fun
  {
    title: 'Blog "Berserker"',
    href: "https://dzen.ru/berserker",
    src: coverBerserker,
    description: "Blog about Scandinavian and Slavic mythology",
    links: [{ label: "Yandex Dzen", href: "https://dzen.ru/berserker" }],
  },
  {
    title: "Travel project \"Hike 'n' Ride\"",
    href: "https://t.me/hike_n_ride",
    src: coverHike,
    description: "A project about traveling, hiking and mountains",
    links: [
      {
        label: "Telegram Channel",
        href: "https://t.me/hike_n_ride",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/anton.sergeenkov/",
      },
    ],
  },
  {
    title: 'Fun project "Jedi Coffee"',
    href: "https://www.instagram.com/jedi.coffee/",
    src: coverJedicoffee,
    description: "I'm just taking pictures of coffee cups",
    links: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/jedi.coffee/",
      },
    ],
  },
]
