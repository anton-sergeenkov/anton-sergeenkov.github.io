import { Code, DownloadSimple, TelegramLogo } from "@phosphor-icons/react/ssr"
import {
  UiAvatar,
  UiBadge,
  UiLayoutSection,
  UiLinkButton,
  UiMenuDropdown,
  UiSocialLinks,
  UiStats,
  UiTextGradient,
} from "sawyer-ui"

import { LIST_CONTACTS } from "@/data/contacts"
import { LIST_SOCIALS } from "@/data/socials"
import { ROUTES_CV } from "@/routes/routes"

import avatar from "./img/avatar.png"
import { LEAD, LIST_STATS, ROLE, STACK_SHORT } from "./data/hero"

import ui from "../../styles/ui.module.css"
import styles from "./SectionStarter.module.css"

const SectionStarter: React.FC = () => {
  return (
    <section className={styles.wrapper}>
      <UiLayoutSection background="blue-white" isSpacingY={false}>
        <div className={styles.grid}>
          <div className={styles.content}>
            <UiBadge>React · Vue · Svelte</UiBadge>

            <div className={styles.heading}>
              <h1 className={styles.name}>Anton Sergeenkov</h1>
              <UiTextGradient theme="blue-lightblue" className={styles.role}>
                {ROLE}
              </UiTextGradient>
            </div>

            <p className={styles.lead}>{LEAD}</p>

            <div className={styles.actions}>
              <UiLinkButton
                className={ui.buttonRegular}
                href={LIST_CONTACTS.telegram.url}
                theme="dark"
                icon={<TelegramLogo weight="fill" />}
              >
                Message on Telegram
              </UiLinkButton>

              <UiMenuDropdown
                className={ui.buttonRegular}
                title="Download CV"
                variant="outline"
                theme="dark"
                icon={<DownloadSimple />}
                list={ROUTES_CV}
              />
            </div>

            <UiSocialLinks list={LIST_SOCIALS} />
          </div>

          <UiAvatar
            className={styles.photo}
            img={avatar}
            alt="Anton Sergeenkov"
            badge={STACK_SHORT}
            badgeIcon={<Code />}
          />
        </div>
      </UiLayoutSection>

      <div className={styles.statsBand}>
        <UiLayoutSection isSpacingY={false}>
          <UiStats className={styles.stats} list={LIST_STATS} />
        </UiLayoutSection>
      </div>
    </section>
  )
}

export default SectionStarter
