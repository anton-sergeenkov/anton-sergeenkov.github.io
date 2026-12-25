import { UiFooter, UiProfile, UiSocialLinks } from "sawyer-ui"

// То же фото, что на первом экране главной: браузер берёт его из кеша
import avatar from "@/app/index/components/SectionStarter/img/avatar.png"
import { LIST_SOCIALS } from "@/data/socials"

const Footer: React.FC = () => {
  return (
    <UiFooter>
      <UiProfile
        src={avatar}
        name="Anton Sergeenkov"
        secondaryText="React & Vue Frontend Developer"
      />
      <UiSocialLinks data={LIST_SOCIALS} />
    </UiFooter>
  )
}

export default Footer
