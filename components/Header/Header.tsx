"use client"

import cn from "classnames"
import { ROUTES, ROUTES_CV } from "@/routes/routes"

import { UiLayoutHeader, UiNavDropdown, UiNavLink } from "sawyer-ui"

import styles from "./Header.module.css"

const Header: React.FC = () => {
  return (
    <UiLayoutHeader>
      <ul>
        {/* Links (Desktop + Mobile) */}
        <li>
          <UiNavDropdown
            className={styles.toggle}
            label="CV"
            size="sm"
            theme="blue"
            data={ROUTES_CV}
          />
        </li>

        {/* Routes (Mobile) */}
        <li className={cn(styles.mobile)}>
          <UiNavDropdown
            className={styles.toggle}
            label="Menu"
            type="routes"
            size="sm"
            variant="text"
            theme="dark"
            data={ROUTES}
          />
        </li>

        {/* Routes (Desktop) */}
        {ROUTES.map((element, index) => (
          <li className={cn(styles.desktop)} key={index}>
            <UiNavLink label={element.label} href={element.href} />
          </li>
        ))}
      </ul>
    </UiLayoutHeader>
  )
}

export default Header
