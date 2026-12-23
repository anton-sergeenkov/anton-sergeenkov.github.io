import cn from "classnames"
import { UiLayoutCards, UiLayoutSection, UiSectionTitle } from "sawyer-ui"

import { LIST_PROJECTS } from "./data/projects"

import ui from "../../styles/ui.module.css"
import styles from "./SectionProjects.module.css"

const SectionProjects: React.FC = () => {
  return (
    <section className={cn(ui.section, ui.sectionSurface)} id="projects">
      <UiLayoutSection isSpacingY={false}>
        <UiSectionTitle
          eyebrow="Projects"
          title="Things I build and run"
          description="Education, writing, open source and a few projects just for fun."
        />

        <UiLayoutCards
          items={LIST_PROJECTS}
          themeLink="dark-arrow"
          classes={{
            item: styles.card,
          }}
        />
      </UiLayoutSection>
    </section>
  )
}

export default SectionProjects
