import { TelegramLogo } from "@phosphor-icons/react/ssr"
import { UiLayoutSection, UiLinkButton, UiProfile } from "sawyer-ui"

// То же фото, что на первом экране главной: браузер берёт его из кеша
import avatar from "@/app/index/components/SectionStarter/img/avatar.png"
import { LIST_CONTACTS } from "@/data/contacts"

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

        <UiLinkButton
          className={styles.telegram}
          href={LIST_CONTACTS.telegram.url}
          size="sm"
          theme="dark"
          icon={<TelegramLogo weight="fill" />}
        >
          Message on Telegram
        </UiLinkButton>
      </div>
    </UiLayoutSection>
  )
}

export default Footer
