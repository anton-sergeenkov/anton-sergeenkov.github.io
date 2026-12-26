"use client"

import { UiHeader, UiNavDropdown, UiNavMenu } from "sawyer-ui"

import { ROUTES, ROUTES_CV } from "@/routes/routes"

const Header: React.FC = () => {
  return (
    <UiHeader>
      <UiNavDropdown label="CV" size="xs" theme="blue" data={ROUTES_CV} />
      <UiNavMenu data={ROUTES} />
    </UiHeader>
  )
}

export default Header
