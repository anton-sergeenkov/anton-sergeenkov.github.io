import { UiListCards, UiSection, UiSectionTitle } from "sawyer-ui"

import { summary } from "./data/summary"

import ui from "../../styles/ui.module.css"

const SectionSummary: React.FC = () => {
  return (
    <section className={ui.section} id="summary">
      <UiSection isSpacingY={false}>
        <UiSectionTitle eyebrow="Summary" title="Experience and approach" />
        <UiListCards list={summary} />
      </UiSection>
    </section>
  )
}

export default SectionSummary
