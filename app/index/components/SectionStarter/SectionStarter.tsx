import { Code, DownloadSimple, TelegramLogo } from "@phosphor-icons/react/ssr"
import {
  UiAvatar,
  UiBadge,
  UiButton,
  UiNavDropdown,
  UiSection,
  UiSocialLinks,
  UiStats,
  UiTypography,
} from "sawyer-ui"
import type { IUiStatsItem } from "sawyer-ui"

import { LIST_CONTACTS } from "@/data/contacts"
import { LIST_SOCIALS } from "@/data/socials"
import { ROUTES_CV } from "@/routes/routes"

import avatar from "./img/avatar.png"

import styles from "./SectionStarter.module.css"

const LIST_STATS: IUiStatsItem[] = [
  { value: "7", suffix: "years", label: "in Frontend Development" },
  { value: "6", suffix: "years", label: "with React" },
  { value: "2", suffix: "years", label: "with Vue.js" },
  { value: "1", suffix: "year", label: "with Svelte" },
]

const SectionStarter: React.FC = () => {
  return (
    <section className={styles.wrapper}>
      <UiSection theme="blue-white" withPaddingY={false}>
        <div className={styles.grid}>
          <div className={styles.content}>
            <UiBadge variant="dot">React · Vue · Svelte</UiBadge>

            <div className={styles.heading}>
              <h1 className={styles.name}>Anton Sergeenkov</h1>
              <UiTypography
                className={styles.role}
                component="p"
                theme="blue-lightblue"
                withSpacing={false}
              >
                Senior Frontend Developer
              </UiTypography>
            </div>

            <p className={styles.lead}>
              Software Engineer with 7 years of experience in web development.{" "}
              <br /> I design high-load, scalable web applications using modern
              technologies and development approaches.
            </p>

            <div className={styles.actions}>
              <UiButton
                href={LIST_CONTACTS.telegram.url}
                theme="dark"
                leftSection={<TelegramLogo weight="fill" />}
              >
                Message on Telegram
              </UiButton>

              <UiNavDropdown
                label="Download CV"
                variant="outline"
                theme="dark"
                leftSection={<DownloadSimple />}
                data={ROUTES_CV}
              />
            </div>

            <UiSocialLinks data={LIST_SOCIALS} />
          </div>

          <UiAvatar
            className={styles.photo}
            src={avatar}
            alt="Anton Sergeenkov"
            badge="Let's Code"
            badgeIcon={<Code />}
          />
        </div>
      </UiSection>

      <div className={styles.statsBand}>
        <UiSection withPaddingY={false}>
          <UiStats className={styles.stats} data={LIST_STATS} />
        </UiSection>
      </div>
    </section>
  )
}

export default SectionStarter
