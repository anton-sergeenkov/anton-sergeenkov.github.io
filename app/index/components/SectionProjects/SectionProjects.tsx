import cn from "classnames"
import { UiProjectCards, UiSection, UiSectionTitle } from "sawyer-ui"

import { LIST_PROJECTS } from "./data/projects"

import ui from "../../styles/ui.module.css"
import styles from "./SectionProjects.module.css"

const SectionProjects: React.FC = () => {
  return (
    <section className={cn(ui.section, ui.sectionSurface)} id="projects">
      <UiSection withPaddingY={false}>
        <UiSectionTitle
          eyebrow="Projects"
          title="Things I build and run"
          description="Education, writing, open source and a few projects just for fun."
        />

        <UiProjectCards
          data={LIST_PROJECTS}
          themeLink="dark-arrow"
          classNames={{
            item: styles.card,
          }}
        />
      </UiSection>
    </section>
  )
}

export default SectionProjects
