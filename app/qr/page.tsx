import Header from "@/components/Header"
import Footer from "@/components/Footer"
import SectionStarter from "./components/SectionStarter"

import styles from "./page.module.css"

const AppPage: React.FC = () => {
  return (
    <div className={styles.page}>
      <Header />
      <SectionStarter />
      <Footer />
    </div>
  )
}

export default AppPage
