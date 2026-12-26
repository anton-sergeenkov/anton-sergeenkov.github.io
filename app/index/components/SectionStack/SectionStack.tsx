import { UiChipsCards, UiSection, UiSectionTitle } from "sawyer-ui"

import { LIST_STACK } from "./data/stack"

// Основной стек: группы технологий карточками, весь стек — на странице /stack/
const SectionStack: React.FC = () => {
  return (
    <UiSection component="section">
      <UiSectionTitle
        eyebrow="Stack"
        title="Technologies I work with"
        action={{ label: "All technologies", href: "/stack/" }}
      />

      <UiChipsCards data={LIST_STACK} />
    </UiSection>
  )
}

export default SectionStack
