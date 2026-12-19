import type { PortfolioContent } from "./types";
import { profile } from "./profile";

export default {
  title: `${profile.name} — CV & Portfolio`,
  description:
    "Valeriia Iakovleva: Data Maintenance Specialist, Computer Science graduate, and practical process automation. Experience, selected projects, and work in progress.",
  languageNavigation: "Choose language",
  introductionLabel: "CV & Portfolio",
  location: "Warsaw, Poland",
  headline: "Bridging business operations and technology.",
  introduction:
    "Computer Science graduate and Data Maintenance Specialist with practical experience in business analysis, process improvement and digital solutions. I translate stakeholder needs into operational workflows and support their implementation, testing and adoption.",
  githubLabel: "GitHub profile",
  focusTitle: "Where I’m heading",
  focus:
    "My focus is Business Analysis and Digital Solutions Engineering. I am developing formal requirements and project documentation skills, with solution architecture as a longer-term learning goal.",
  about: [
    "I apply requirements elicitation through observation, job shadowing and stakeholder feedback, alongside AS-IS and TO-BE process analysis, change impact assessment and solution evaluation.",
    "I am familiar with predictive (Waterfall) and adaptive (Agile) delivery approaches, with practical experience in iterative and incremental development. I am developing formal requirements documentation and process modelling skills.",
  ],
  professionalDevelopment:
    "I joined Toastmasters International in November 2026 to develop my public speaking, storytelling, and communication skills.",
  nav: {
    experience: "Experience",
    projects: "Projects",
    about: "About",
    contact: "Contact",
  },
  ui: {
    skip: "Skip to content",
    explore: "Explore my projects",
    readCV: "Read my experience",
    print: "Print / save as PDF",
    present: "Present",
    current: "Current role",
    experienceIntro:
      "The roles and responsibilities that shaped how I approach a problem.",
    experienceTitle: "Work experience",
    educationTitle: "Education",
    skillsTitle: "Tools & strengths",
    languagesTitle: "Languages",
    aboutTitle: "A little about me",
    projectsTitle: "Selected projects",
    projectsIntro:
      "Practical work, explained through the problem, my contribution, and the current result.",
    completed: "Implemented",
    inProgress: "In progress",
    completedGroup: "Completed work",
    inProgressGroup: "Work in progress",
    details: "Explore the project",
    problem: "The problem",
    contribution: "My contribution",
    outcome: "Result / next step",
    scope: "Scope",
    viewSource: "View source",
    viewLive: "View website",
    viewPR: "Merged pull request",
    duration: "Internship",
    contactTitle: "Let’s connect.",
    contactText:
      "For conversations about my experience, projects, and digital solutions.",
    footer: "Personal CV & portfolio",
    statusNote: "",
    ongoingWebsite: "Live foundation · expanding the CV and portfolio",
  },
  experience: {
    epam: {
      summary:
        "Backend development internship focused on migrating an application from .NET Framework to .NET Core.",
      bullets: [
        "Contributed to rewriting an existing application as part of its migration from .NET Framework to .NET Core.",
        "Worked in a ticket-driven environment using Jira/Asana, with a strong focus on technical requirements.",
      ],
      note: "Approximate start: September 2021. Internship ended on 22 February 2022.",
    },
    dentons: {
      summary:
        "Business data operations and practical digital solutions for an international law firm, combining issue investigation, automation and user enablement.",
      note: "Promoted to Specialist; the employment period below includes my previous Junior role.",
      bullets: [
        "Investigate business data inconsistencies and operational issues, collaborating with regional and global stakeholders to identify practical solutions.",
        "Designed and implemented a daily reporting and Master File workflow using Power Automate, Power BI, paginated reports and Excel, including exception handling.",
        "Support 3E implementation through process documentation, guidance and practical tools, including a discount calculator.",
        "Develop trackers and follow-up workflows, train colleagues and interns, and support adoption of improved processes.",
      ],
    },
    pontera: {
      summary:
        "Financial data operations supporting clients in the American financial market.",
      bullets: [
        "Reviewed sensitive financial data and managed operational work under reporting deadlines and quality requirements.",
        "Investigated errors and restored incomplete or inconsistent legacy database records.",
        "Developed data-processing scripts and collaborated with Finance Operations and Customer Support on process issues.",
      ],
    },
    worknest: {
      summary:
        "Structured data maintenance and task coordination in an international remote team.",
      bullets: [
        "Processed and reviewed operational data using Excel, Google Sheets, and internal systems.",
        "Used task-tracking and documentation tools to keep daily work and project updates organized.",
        "Collected information for operational reporting while maintaining quality in KPI-based workflows.",
      ],
    },
  },
  education: {
    degree: "Bachelor’s degree in Computer Science",
    track: "Artificial Intelligence track",
    topics:
      "Database design, SQL, programming, web applications, data analysis, algorithms, and intelligent systems.",
  },
  skills: {
    automation: {
      title: "Automation & reporting",
      description:
        "Practical workflows, reporting, spreadsheet tools, and structured operational tracking.",
    },
    data: {
      title: "Data & programming",
      description:
        "Data processing, Python/R scripting, SQL fundamentals, and spreadsheet automation with TypeScript, Office Scripts, VBA, and Power Query.",
    },
    collaboration: {
      title: "Business analysis & process improvement",
      description: "Requirements elicitation, stakeholder engagement, AS-IS / TO-BE analysis, pilot planning, change impact assessment and solution evaluation. Formal BA documentation is a development focus.",
    },
  },
  spokenLanguages: {
    en: {
      name: "English",
      level: "Professional working proficiency · B2+",
    },
    pl: {
      name: "Polish",
      level: "B2 placement result · working communication",
    },
    uk: {
      name: "Ukrainian",
      level: "Native",
    },
    ru: {
      name: "Russian",
      level: "Native",
    },
  },
  projects: {
    "daily-report": {
      title: "Operational process transformation & workflow management",
      context: "Professional work · Dentons",
      summary: "An integrated, Excel-based operational solution combining automated reporting, structured data maintenance, Jira-inspired work allocation and team-level analytics.",
      problem: "The team needed to improve information retrieval, data quality, recurring workload allocation and performance visibility, while retaining Excel as the operational interface.",
      contribution: [
        "Elicited requirements through job shadowing, observation and stakeholder feedback; analysed and presented AS-IS and TO-BE workflows to the team.",
        "Designed and implemented a reporting pipeline from Elite 3E via Power BI, paginated reports and Power Automate into an Excel-based operational solution.",
        "Redesigned the maintenance of client-related information and exceptions, and built Jira-inspired work allocation, status tracking and a team statistics dashboard within the available toolset.",
        "Agreed a two-week pilot with management, estimated the temporary productivity impact of training and testing, and incorporated user feedback and issue reports into iterative refinements.",
        "Reported evaluation findings and team feedback to management, focusing on operational errors, information retrieval time and recurring workload distribution.",
      ],
      outcome: "Implemented for team use. Evaluation indicated fewer mistakes and less time spent finding information and distributing work. No quantified improvement is claimed.",
      limitation: "High-level professional case study. Employer screenshots, internal data, code and confidential business rules are excluded. Formal acceptance sign-off and quantified baseline comparisons are not claimed.",
    },
    "follow-up": {
      title: "Email follow-up automation",
      context: "Professional project · Dentons",
      summary:
        "An ongoing workflow for structured follow-up, with a designed decision matrix and log-data extraction and status views in development.",
      problem:
        "Follow-up should make pending communication visible while preventing incorrect, duplicate, or unintended messages to senior stakeholders.",
      contribution: [
        "Designed the follow-up decision matrix.",
        "Designing the data-extraction list for logging and visualizations of current status.",
        "Finishing the Power Automate flow and investigating user lookup by first name and surname.",
        "Identified reliable recipient resolution and prevention of unintended or duplicate messages as requirements before release.",
      ],
      outcome:
        "In progress. Current work focuses on extraction and logging design, status visualization, completion of the flow, and reliable recipient lookup.",
      limitation:
        "No production-ready or safely automated sending is claimed. Recipient validation and protection against unintended messages remain requirements to verify before release.",
    },
    portfolio: {
      title: "This CV & portfolio",
      context: "Personal project",
      summary:
        "A multilingual home for my experience and projects, built step by step with Astro and TypeScript.",
      problem:
        "I wanted a personal, maintainable CV website that works in English, Polish, and Ukrainian.",
      contribution: [
        "Chose the stack, visual direction, content structure, and three-language approach.",
        "Developing the site with Codex assistance, shared templates, typed content, and ordinary CSS.",
        "Published the introduction through GitHub Actions and GitHub Pages; now expanding the CV and project content.",
      ],
      outcome:
        "The multilingual introduction is live. This expansion adds experience and project summaries for review.",
      limitation:
        "Work in progress. Code and content are developed with AI assistance and reviewed as the site evolves.",
    },
  },
} satisfies PortfolioContent;
