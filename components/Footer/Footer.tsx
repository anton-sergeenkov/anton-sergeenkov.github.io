import { UiLayoutSection, UiProfile, UiSocialLinks } from "sawyer-ui"

// То же фото, что на первом экране главной: браузер берёт его из кеша
import avatar from "@/app/index/components/SectionStarter/img/avatar.png"
import { LIST_SOCIALS } from "@/data/socials"

import styles from "./Footer.module.css"

const Footer: React.FC = () => {
  return (
    <UiLayoutSection
      className={styles.wrapper}
      theme="header-footer"
      isSpacingY={false}
    >
      <div className={styles.container}>
        <UiProfile
          img={avatar}
          title="Anton Sergeenkov"
          subtitle="React & Vue Frontend Developer"
        />

        <UiSocialLinks list={LIST_SOCIALS} />
      </div>
    </UiLayoutSection>
  )
}

export default Footer
