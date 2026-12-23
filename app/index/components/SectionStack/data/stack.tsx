import { Browser, HardDrives, Kanban, Sparkle } from "@phosphor-icons/react/ssr"
import type { IUiChipsCardsItem } from "sawyer-ui"

export const LIST_STACK: IUiChipsCardsItem[] = [
  {
    title: "Frontend",
    icon: <Browser />,
    items: ["React.js", "Vue.js", "Svelte", "Next.js", "TypeScript"],
  },
  {
    title: "Backend",
    icon: <HardDrives />,
    items: ["Node.js"],
  },
  {
    title: "AI & Tools",
    icon: <Sparkle />,
    items: [
      "Claude Code",
      "Cursor",
      "Codex",
      "Copilot",
      "Git",
      "Vite",
      "Cypress",
      "Jira",
    ],
  },
  {
    title: "Methodology",
    icon: <Kanban />,
    items: ["Agile", "Scrum", "Kanban", "Gitflow Workflow", "FSD"],
  },
]
