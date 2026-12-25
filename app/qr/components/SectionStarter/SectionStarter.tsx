import { UiQrPanel, UiSection, UiSectionTitle } from "sawyer-ui"

import { LIST_QR } from "./data/qr"

const SectionStarter: React.FC = () => {
  return (
    <UiSection theme="blue-white">
      <UiSectionTitle
        order={1}
        eyebrow="QR Codes"
        title="Scan to connect with me"
      />

      <UiQrPanel order={2} data={LIST_QR} />
    </UiSection>
  )
}

export default SectionStarter
