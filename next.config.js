// quiet: dotenv 17+ пишет в консоль при каждом вызове config()
require("dotenv").config({ quiet: true })

const fs = require("node:fs")
const path = require("node:path")

// sawyer-ui подключён локально (npm run ui:local): node_modules/sawyer-ui —
// ссылка на соседнюю папку ../sawyer-ui, а не пакет из npm.
// Подробнее: sawyer-ui/docs/docs/4. Local Package.mdx
const SAWYER_UI_DIR = path.join(__dirname, "node_modules", "sawyer-ui")
const isSawyerUiLinked = (() => {
  try {
    return fs.lstatSync(SAWYER_UI_DIR).isSymbolicLink()
  } catch {
    return false
  }
})()

// Сообщение один раз за запуск: дочерние процессы сборки наследуют переменную
if (isSawyerUiLinked && !process.env.SAWYER_UI_LINKED_NOTICE) {
  process.env.SAWYER_UI_LINKED_NOTICE = "1"
  console.log(`- sawyer-ui: локальная версия ${fs.realpathSync(SAWYER_UI_DIR)}`)
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Страница экспортируется как <путь>/index.html, адреса со слешем на конце: /stack/.
  // Next.js 16 кладёт рядом с каждой страницей папку с данными для предзагрузки
  // (stack/__next.*.txt). Без trailingSlash рядом оказались бы stack.html и папка stack/,
  // и статический хостинг (GitHub Pages) отвечал бы на /stack редиректом на /stack/
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // CSS подключается в порядке импорта: стили sawyer-ui из layout идут раньше
  // стилей страниц, и className страниц переопределяет стили компонентов.
  // Опция работает только со сборщиком webpack, поэтому dev и build запускаются
  // с флагом --webpack (в Next.js 16 по умолчанию Turbopack)
  experimental: {
    cssChunking: "strict",
  },
  webpack: (config) => {
    if (!isSawyerUiLinked) return config

    // Next.js считает node_modules неизменяемыми: не следит за файлами
    // и кэширует модули по версии пакета. Для ссылки на sawyer-ui — исключение,
    // иначе пересборка ../sawyer-ui/dist не видна без перезапуска и очистки .next.
    // Зависимости внутри пакета (sawyer-ui/node_modules) остаются неизменяемыми
    config.snapshot = {
      ...config.snapshot,
      managedPaths: [/^(.+?[\\/]node_modules[\\/](?!sawyer-ui(?:[\\/]|$)))/],
    }
    config.watchOptions = {
      ...config.watchOptions,
      // По умолчанию Next.js игнорирует **/node_modules/**, **/.git/**, **/.next/**
      ignored:
        /[\\/](?:\.git|\.next)(?:[\\/]|$)|[\\/]node_modules[\\/](?!sawyer-ui(?:[\\/]|$))|[\\/]node_modules[\\/]sawyer-ui[\\/]node_modules(?:[\\/]|$)/,
    }
    return config
  },
}

module.exports = nextConfig
