import {
  Lightning,
  Target,
  UsersThree,
  Wrench,
} from "@phosphor-icons/react/ssr"
import type { IUiListCardsItem } from "sawyer-ui"

export const summary: IUiListCardsItem[] = [
  {
    title: "Hard Skills",
    icon: <Lightning />,
    items: [
      "Software Engineer with 7 years of experience in Web Development (React - 6 years, Next.js - 2 years, Vue.js - 2 years, TypeScript - 4 years, Svelte - 1/2 year)",
      "Designing high-load, scalable web applications using modern technologies and development approaches",
    ],
  },

  {
    title: "Technical expertise",
    icon: <Wrench />,
    items: [
      "Application architecture design, business logic and UI development",
      "Using AI assistants in development (Claude Code, Cursor, Codex, Cline, Copilot)",
      "Unit and E2E testing coverage (Jest, Enzyme, Cypress)",
      "CI/CD, Code Review, Gitflow Workflow",
      "Experience in Backend development (Node.js)",
    ],
  },
  {
    title: "Team Experience",
    icon: <UsersThree />,
    items: [
      "Experience in product companies, outsourcing and startup projects. Main industries of work: Enterprise, FinTech, Sports, Healthcare, Education",
      "Agile / Scrum / Kanban work in distributed teams, task analysis, participation in product development, ability to establish communication with people at different levels in the company",
      "Management experience, optimization of processes in the team, development of regulations and writing documentation",
      "Experience in interviewing, mentoring in IT companies and teaching in programming schools",
    ],
  },
  {
    title: "Goals",
    icon: <Target />,
    items: ["Full Stack Developer (Node.js)", "Team Lead"],
  },
]
