import { UiProfile, UiSection, UiSocialLinks } from "sawyer-ui"

// То же фото, что на первом экране главной: браузер берёт его из кеша
import avatar from "@/app/index/components/SectionStarter/img/avatar.png"
import { LIST_SOCIALS } from "@/data/socials"

import styles from "./Footer.module.css"

const Footer: React.FC = () => {
  return (
    <UiSection className={styles.wrapper} withPaddingY={false}>
      <div className={styles.container}>
        <UiProfile
          src={avatar}
          name="Anton Sergeenkov"
          secondaryText="React & Vue Frontend Developer"
        />

        <UiSocialLinks data={LIST_SOCIALS} />
      </div>
    </UiSection>
  )
}

export default Footer
