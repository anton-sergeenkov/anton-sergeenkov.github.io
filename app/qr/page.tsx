import { UiPage } from "sawyer-ui"

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import SectionStarter from "./components/SectionStarter"

const AppPage: React.FC = () => {
  return (
    <UiPage header={<Header />} footer={<Footer />}>
      <SectionStarter />
    </UiPage>
  )
}

export default AppPage
