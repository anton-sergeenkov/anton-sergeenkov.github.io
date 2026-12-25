import { UiPage } from "sawyer-ui"

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import SectionStarter from "./index/components/SectionStarter"
import SectionStack from "./index/components/SectionStack"
import SectionProjects from "./index/components/SectionProjects"
import SectionSummary from "./index/components/SectionSummary"

import ui from "./index/styles/ui.module.css"

const App: React.FC = () => {
  return (
    <UiPage className={ui.page} header={<Header />} footer={<Footer />}>
      <SectionStarter />
      <SectionStack />
      <SectionProjects />
      <SectionSummary />
    </UiPage>
  )
}

export default App
