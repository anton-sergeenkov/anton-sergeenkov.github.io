import "sawyer-ui/styles.css"
import "./styles.css"

import Providers from "@/components/Providers"

import { roboto } from "./fonts"

export const metadata = {
  title: "Anton Sergeenkov. Frontend Developer (React / Vue)",
  description: "Portfolio",
}

const RootLayout: React.FC<IRootLayout> = (props) => {
  const { children } = props

  return (
    <html lang="en" className={roboto.className}>
      <body>
        {/* Провайдер sawyer-ui: без него компоненты пакета не работают */}
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

export default RootLayout
