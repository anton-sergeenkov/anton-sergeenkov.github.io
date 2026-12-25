import { UiListCards, UiSection, UiSectionTitle } from "sawyer-ui"

import { summary } from "./data/summary"

import ui from "../../styles/ui.module.css"

const SectionSummary: React.FC = () => {
  return (
    <UiSection
      component="section"
      id="summary"
      className={ui.section}
      withPaddingY={false}
    >
      <UiSectionTitle eyebrow="Summary" title="Experience and approach" />
      <UiListCards data={summary} />
    </UiSection>
  )
}

export default SectionSummary
