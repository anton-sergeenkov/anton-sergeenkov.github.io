import type { IUiMenuDropdownItem, IUiStatsItem } from "sawyer-ui"

import { ROUTES_CV } from "@/routes/routes"
import { LIST_PROJECTS } from "../../SectionProjects/data/projects"

export const ROLE = "Senior Frontend Developer"

export const LEAD =
  "Software Engineer with 7 years of experience in web development. I design high-load, scalable web applications using modern technologies and development approaches."

// Стек рядом с фото
export const STACK_SHORT = "Let's Code!"

// CV — те же ссылки, что в меню шапки, со значком типа файла
export const LIST_CV: IUiMenuDropdownItem[] = ROUTES_CV.map((element) => ({
  ...element,
  icon: "pdf",
}))

// Цифры из Summary (Hard Skills) и число проектов
export const LIST_STATS: IUiStatsItem[] = [
  { value: "7", unit: "years", title: "in Frontend Development" },
  { value: "6", unit: "years", title: "with React" },
  { value: "2", unit: "years", title: "with Vue.js" },
  { value: "1", unit: "year", title: "with Svelte" },
]
