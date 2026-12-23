import { UiLayoutSection, UiQrCard, UiSectionTitle } from "sawyer-ui"

import { LIST_QR } from "./data/qr"

import styles from "./SectionStarter.module.css"

const SectionStarter: React.FC = () => {
  return (
    <UiLayoutSection className={styles.wrapper} background="blue-white">
      <UiSectionTitle eyebrow="QR Codes" title="Scan to connect with me" />

      <div className={styles.list}>
        {LIST_QR.map((item) => (
          <UiQrCard key={item.title} {...item} />
        ))}
      </div>
    </UiLayoutSection>
  )
}

export default SectionStarter
