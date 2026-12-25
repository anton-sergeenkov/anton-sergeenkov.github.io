"use client"

// import cn from "classnames"

import { LIST_TECHNOLOGIES_STACK } from "@/data/stack"
import {
  UiBadge,
  UiLayoutSection,
  UiLayoutPaper,
  UiSectionTitle,
  UiTypography,
} from "sawyer-ui"

import styles from "./SectionStarter.module.css"

const SectionStarter: React.FC = () => {
  return (
    <UiLayoutSection background="blue-white">
      <UiSectionTitle eyebrow="Stack" title="All technologies I work with" />

      <div className={styles.containerItems}>
        {LIST_TECHNOLOGIES_STACK.map((elementStack, elementIndex) => (
          <UiLayoutPaper key={elementIndex} className={styles.item}>
            <UiTypography className={styles.title}>
              {elementStack.title}
            </UiTypography>

            <ul className={styles.list}>
              {elementStack.items.map((itemStack, indexStack) => (
                <li key={indexStack} className={styles.listItem}>
                  {itemStack.map((title, index) => (
                    <UiBadge key={index}>{title}</UiBadge>
                  ))}
                </li>
              ))}
            </ul>
          </UiLayoutPaper>
        ))}
      </div>
    </UiLayoutSection>
  )
}

export default SectionStarter
