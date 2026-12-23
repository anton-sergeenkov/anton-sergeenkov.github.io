import { UiChipsCards, UiLayoutSection, UiSectionTitle } from "sawyer-ui"

import { LIST_STACK } from "./data/stack"

import ui from "../../styles/ui.module.css"

// Основной стек: группы технологий карточками, весь стек — на странице /stack/
const SectionStack: React.FC = () => {
  return (
    <section className={ui.section}>
      <UiLayoutSection isSpacingY={false}>
        <UiSectionTitle
          eyebrow="Stack"
          title="Technologies I work with"
          action={{ title: "All technologies", href: "/stack/" }}
        />

        <UiChipsCards list={LIST_STACK} />
      </UiLayoutSection>
    </section>
  )
}

export default SectionStack
