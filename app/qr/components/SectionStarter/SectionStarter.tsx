import { UiQrPanel, UiSection, UiSectionTitle } from "sawyer-ui"

import { LIST_QR } from "./data/qr"

import styles from "./SectionStarter.module.css"

const SectionStarter: React.FC = () => {
  return (
    <UiSection className={styles.wrapper} background="blue-white">
      <UiSectionTitle eyebrow="QR Codes" title="Scan to connect with me" />

      <UiQrPanel data={LIST_QR} />
    </UiSection>
  )
}

export default SectionStarter
