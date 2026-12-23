"use client"

// import cn from "classnames"

import { useState } from "react"

import { UiModal, UiChips, UiLayoutSection, UiSectionTitle } from "sawyer-ui"

import { LIST_QR } from "./data/qr"

import styles from "./SectionStarter.module.css"

const SectionStarter: React.FC = () => {
  const [open, setOpen] = useState(false)
  const [itemIndex, setItemIndex] = useState<null | number>(null)

  const onClickOpen = (index: number) => {
    setItemIndex(index)
    setOpen(true)
  }

  const handleClose = () => setOpen(false)

  const modalContent = () => {
    const item = itemIndex === null ? undefined : LIST_QR[itemIndex]

    if (!item) {
      return <></>
    }

    return (
      <>
        <div
          className={styles.modalLogo}
          style={{
            backgroundImage: `url(${item.img.src})`,
          }}
        />
        {item.name && (
          <div className={styles.modalName}>
            <UiChips
              items={[item.name]}
              className={styles.typographyUsername}
              theme="dark"
            />
          </div>
        )}
      </>
    )
  }

  return (
    <UiLayoutSection className={styles.wrapper} background="blue-white">
      <UiSectionTitle eyebrow="QR Codes" title="Scan to connect with me" />

      <div className={styles.listContainer}>
        {LIST_QR.map((element, index) => (
          <div className={styles.itemContainer} key={index}>
            <div
              onClick={() => onClickOpen(index)}
              className={styles.logo}
              style={{
                backgroundImage: `url(${element.img.src})`,
              }}
            ></div>
            <div className={styles.title}>{element.title}</div>
          </div>
        ))}

        <UiModal
          disableAutoFocus={true}
          open={open}
          onClose={handleClose}
          className={styles.modalContent}
          isContentClickClose
        >
          {modalContent()}
        </UiModal>
      </div>
    </UiLayoutSection>
  )
}

export default SectionStarter
