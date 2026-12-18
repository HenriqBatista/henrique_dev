import type { Dictionary } from "./pt";

export const en: Dictionary = {
  htmlLang: "en",
  languageName: "English",
  meta: {
    title: "Henrique_dev",
    description:
      "Portfolio of Henrique Batista Veloso, a full stack developer in Belo Horizonte, Brazil. Projects in React, Vue, Node.js and PostgreSQL, from database to deploy.",
  },
  nav: {
    label: "Sections",
    languages: "Language",
    skip: "Skip to content",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
  },
  hero: {
    lead: "Full stack developer, from the database to the deploy.",
    place: "Belo Horizonte, Brazil",
    portrait:
      "Portrait of Henrique smiling, printed in coral and green halftone",
    projects: "See projects",
    contact: "Get in touch",
  },
  financas: {
    name: "Finanças\ndo Casal",
    summary:
      "A finance app for couples that shows how much is still free to spend this month, counting what is yet to come.",
    points: [
      "The main number comes from the tightest day ahead: expected bills and card statements are already counted.",
      "The forecasting engine is made of pure functions, with no database or network, and is covered by tests.",
      "Money is always stored as whole cents, so installments and splits add up.",
    ],
    status:
      "Live, with sign-up by invitation only. The screens are in Portuguese and use sample data.",
    code: "See the code",
    screens: {
      home: "Home screen on a phone: amount free to spend, total balance and list of accounts",
      entry: "New transaction form on a phone",
      list: "List of the month’s transactions on a phone",
    },
  },
  dojo: {
    name: "DSA\nDojo",
    summary:
      "For studying data structures and algorithms by learning the reasoning, not just the answer.",
    points: [
      "Each problem is a seven-step card, and each step only opens when you hold the button. The friction is on purpose.",
      "The site runs on Vercel, the FastAPI service on Render and the database on Neon, with a daily automated test.",
    ],
    status:
      "Live in Portuguese with the first problem complete. Running code and the AI tutor are still being built.",
    open: "Open DSA Dojo",
    code: "See the code",
    screens: {
      problem:
        "Two Sum problem screen: steps on the left, code editor and test cases on the right",
      phone:
        "The same problem on a phone, with one step open and the next ones closed",
    },
  },
  more: {
    title: "Other projects",
    items: {
      labeddit:
        "A Reddit-style social network with posts, comments and votes. Final project of the Labenu bootcamp.",
      banco:
        "A fictional bank in Node.js: open an account, deposit, withdraw and check the balance. In progress.",
      toughts:
        "A site for publishing short thoughts, built in a Node.js course.",
    },
    all: "All repositories on GitHub",
  },
  experience: {
    title: "Experience",
    role: "Full stack developer",
    company: "Épora Educacional",
    summary:
      "I build an education platform that runs in production, from the screen to the server.",
    areas: [
      ["Front end", "Vue 3 and Pinia"],
      ["Back end", "Node.js, Express, Sequelize and MySQL"],
      ["Infrastructure", "Docker, GitHub Actions and AWS"],
      ["AI", "OpenAI integrations"],
    ],
    educationTitle: "Education",
    education: [
      ["Software Engineering", "Undergraduate degree in progress"],
      ["Full stack web development", "Labenu bootcamp"],
    ],
    studyingTitle: "Studying now",
    studying: "Java, AWS DevOps and CI/CD",
  },
  contact: {
    title: "Let’s\ntalk",
    summary:
      "I am looking for a full stack role and I also take freelance projects.",
    email: "Email",
    cv: "Résumé in PDF",
    portrait: "Close-up of Henrique’s portrait",
    newTab: "(opens in a new tab)",
    send: "Send an email",
    copy: "Copy",
    copied: "Address copied",
    copyFailed: "Could not copy the email",
    top: "Back to top",
  },
  notFound: {
    title: "Page\nnot found",
    text: "This address does not exist or has moved.",
    back: "Back to the start",
  },
};
