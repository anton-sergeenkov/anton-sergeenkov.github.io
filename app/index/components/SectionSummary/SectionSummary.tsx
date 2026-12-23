import { UiLayoutSection, UiListCards, UiSectionTitle } from "sawyer-ui"

import { summary } from "./data/summary"

import ui from "../../styles/ui.module.css"

const SectionSummary: React.FC = () => {
  return (
    <section className={ui.section} id="summary">
      <UiLayoutSection isSpacingY={false}>
        <UiSectionTitle eyebrow="Summary" title="Experience and approach" />
        <UiListCards list={summary} />
      </UiLayoutSection>
    </section>
  )
}

export default SectionSummary
