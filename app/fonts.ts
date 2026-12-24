import { Roboto } from "next/font/google"

// Для одной насыщенности Google отдаёт отдельный файл, для нескольких — общий,
// и буквы в них немного различаются. Почти весь текст сайта — 300 и 400,
// поэтому они подключены отдельно, а 500 и 700 — вместе с классом для <html>.
//
// Без предзагрузки (preload: false) браузер скачивает только те файлы,
// которыми набран текст: на английских страницах — без кириллицы

export const robotoLight = Roboto({
  weight: "300",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  preload: false,
})

export const robotoRegular = Roboto({
  weight: "400",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  preload: false,
})

// Класс для <html>: задаёт только font-family, насыщенность берётся из CSS
export const roboto = Roboto({
  weight: ["500", "700"],
  subsets: ["latin", "cyrillic"],
  display: "swap",
  preload: false,
})
