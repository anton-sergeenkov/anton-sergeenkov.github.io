import { UiChipsCards, UiSection, UiSectionTitle } from "sawyer-ui"

import { LIST_STACK } from "./data/stack"

import ui from "../../styles/ui.module.css"

// Основной стек: группы технологий карточками, весь стек — на странице /stack/
const SectionStack: React.FC = () => {
  return (
    <section className={ui.section}>
      <UiSection withPaddingY={false}>
        <UiSectionTitle
          eyebrow="Stack"
          title="Technologies I work with"
          action={{ label: "All technologies", href: "/stack/" }}
        />

        <UiChipsCards data={LIST_STACK} />
      </UiSection>
    </section>
  )
}

export default SectionStack
