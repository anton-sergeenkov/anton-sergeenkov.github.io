import { UiProjectCards, UiSection, UiSectionTitle } from "sawyer-ui"

import { LIST_PROJECTS } from "./data/projects"

const SectionProjects: React.FC = () => {
  return (
    <UiSection component="section" id="projects" theme="blue-gray">
      <UiSectionTitle
        eyebrow="Projects"
        title="Things I build and run"
        description="Education, writing, open source and a few projects just for fun."
      />

      <UiProjectCards data={LIST_PROJECTS} themeLink="dark-arrow" />
    </UiSection>
  )
}

export default SectionProjects
