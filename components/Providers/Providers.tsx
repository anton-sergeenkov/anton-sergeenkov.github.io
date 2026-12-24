"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { UiProvider } from "sawyer-ui"

interface IProps {
  children: React.ReactNode
}

// sawyer-ui не зависит от Next.js: ссылку и текущий путь передаёт приложение.
// По ним работают переходы без перезагрузки и активный пункт меню
const Providers: React.FC<IProps> = ({ children }) => {
  const pathname = usePathname()

  return (
    <UiProvider linkComponent={Link} pathname={pathname}>
      {children}
    </UiProvider>
  )
}

export default Providers
