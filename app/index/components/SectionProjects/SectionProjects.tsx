import cn from "classnames"
import { UiProjectCards, UiSection, UiSectionTitle } from "sawyer-ui"

import { LIST_PROJECTS } from "./data/projects"

import ui from "../../styles/ui.module.css"
import styles from "./SectionProjects.module.css"

const SectionProjects: React.FC = () => {
  return (
    <section className={cn(ui.section, ui.sectionSurface)} id="projects">
      <UiSection isSpacingY={false}>
        <UiSectionTitle
          eyebrow="Projects"
          title="Things I build and run"
          description="Education, writing, open source and a few projects just for fun."
        />

        <UiProjectCards
          items={LIST_PROJECTS}
          themeLink="dark-arrow"
          classes={{
            item: styles.card,
          }}
        />
      </UiSection>
    </section>
  )
}

export default SectionProjects
