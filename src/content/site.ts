import type { Profile, Project, SkillGroup } from "./types";

export const profile = {
  name: "Nguyễn Trần Gia Huy",
  role: "Software Engineer",
  location: "Vietnam",
  shortName: "Huy Nguyen",
  tagline: "Software Engineer.",
  intro: "I design, build and deploy fast, reliable applications and websites.",
  bio: "Energetic software engineer. I take ideas from first sketches to shipped products.",
  highlights: [
    { label: "Analyse & design", text: "Turning fuzzy needs into clear data models, APIs and system designs." },
    { label: "Build & deploy", text: "Projects taken end to end, live and reliable." },
    { label: "Team or solo", text: "Happy in a team, just as effective alone." },
    { label: "Modern tooling", text: "Comfortable with AI tools and current workflows." },
    { label: "Always learning", text: "Eager to explore what comes next." },
  ],
  email: "huyworkandcontact@gmail.com",
  openToWork: true,
  github: "https://github.com/HuyNguyen2305",
  linkedin: "https://www.linkedin.com/in/huynguyen2305/",
} satisfies Profile;

export const skills: SkillGroup[] = [
  {
    name: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Vite", icon: "Vite" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
    ],
  },
  {
    name: "Backend",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "expressjs" },
      { name: "Fastify", icon: "Fastify" },
      { name: "Django", icon: "Django" },
      { name: "Supabase", icon: "supabase" },
    ],
  },
  {
    name: "Data & AI",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    name: "Cloud & Ops",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "AWS", icon: "amazonwebservices" },
      { name: "Google Cloud", icon: "googlecloud" },
      { name: "Cloudflare", icon: "cloudflare", detail: true },
      { name: "Vercel", icon: "vercel" },
      { name: "Render", icon: "render" },
    ],
  },
  {
    name: "Languages",
    items: [
      { name: "JavaScript", icon: "javascript", detail: true },
      { name: "TypeScript", icon: "typescript" },
      { name: "Python", icon: "python" },
      { name: "Go", icon: "golang" },
      { name: "Java", icon: "java" },
    ],
  },
  {
    name: "AI tools",
    items: [
      { name: "Claude", icon: "claude" },
      { name: "GitHub Copilot", icon: "githubcopilot" },
      { name: "ChatGPT", icon: "chatgpt" },
    ],
  },
];

// Placeholder projects: replace with real ones. An empty array shows "Coming soon" tiles.
export const projects: Project[] = [
  {
    title: "Lumahire: AI-assisted hiring workspace",
    description: "A hiring platform where AI screens applications, people make every final call, and the whole team runs the pipeline in one workspace.",
    details:
      "Lumahire takes a job from posting to offer. Candidates apply on a public form; the AI reads each resume and scores it against the job's requirement profile, with quotes as evidence. When it is unsure, a person decides in the Review Queue, and a 72-hour timer escalates anything left waiting. Recruiters work from a per-job board, a ranked shortlist, interview scheduling with Meet links and Google Calendar sync, a team card table, chat, notes and to-dos. An audit log samples AI rejections so people can check them. I designed and built all of it myself: backend, frontend, tests, cloud integration and deployment.",
    highlights: [
      "Sole engineer: design, backend, frontend, tests, cloud integration and deployment",
      "AI screening with evidence: scores backed by quotes and met / not-met requirements",
      "Human in the loop: a Review Queue for unsure cases, a 72-hour escalation timer and an audit of AI rejections",
      "Per-job pipeline: Intake, Screening, Shortlist, Interviews and Outcome, with tests and booking links",
      "Team tools built in: card table, shared calendar with Google sync, chat, notes and to-dos",
      "Public apply site with captcha, resume upload, custom questions and AI and privacy consents",
    ],
    tech: ["Full stack", "AI screening", "Google Calendar", "Cloud deployment", "Automated tests"],
    live: "https://lumahire-web.onrender.com/",
    image: "/work/lumahire/Home.webp",
    gallery: [
      { src: "/work/lumahire/Home.webp", caption: "Home: what needs you, open jobs, hiring board and 30-day metrics." },
      { src: "/work/lumahire/CardTable.webp", caption: "Card table: a team kanban board with notes, due dates and workers." },
      { src: "/work/lumahire/ReviewQueue.webp", caption: "Review Queue: applications the AI was unsure about, decided by a person." },
      { src: "/work/lumahire/Schedule.webp", caption: "Schedule: team calendar with interviews, Meet links and busy time." },
      { src: "/work/lumahire/Audit.webp", caption: "Audit: the decision log and a sample of AI rejections to check." },
      { src: "/work/lumahire/JobBoard.webp", caption: "Job board: Intake, Screening, Shortlist, Interviews and Outcome." },
      { src: "/work/lumahire/JobBoardwithCandidateProfileWindow.webp", caption: "Candidate panel: evidence, masked view, resume, answers and history." },
      { src: "/work/lumahire/JobSetup.webp", caption: "Job setup: details, form questions and the requirement profile." },
      { src: "/work/lumahire/JobApplicationTrack.webp", caption: "Applications: every applicant and how far the AI has read and ranked them." },
      { src: "/work/lumahire/JobShortlistedMenu.webp", caption: "Shortlist: candidates ranked Strong, Good or Possible, with hidden gems flagged." },
      { src: "/work/lumahire/TestInsert.webp", caption: "Tests: optional tests per job, sent to shortlisted candidates." },
      { src: "/work/lumahire/JobInterviewSetup.webp", caption: "Interviews: round editor, invitations and booking links." },
      { src: "/work/lumahire/ChatFromFooter.webp", caption: "My Chat: direct and group chats from the footer." },
      { src: "/work/lumahire/SmallChatWindow.webp", caption: "Chat window: a conversation open beside your work." },
      { src: "/work/lumahire/NoteFromFooter.webp", caption: "My Notes: a private rich-text note." },
      { src: "/work/lumahire/TodoFromFooter.webp", caption: "To-dos: private lists with sub-items and due dates." },
      { src: "/work/lumahire/NotificationsAndModes.webp", caption: "Bell notices and a light, dark or system theme switch." },
      { src: "/work/lumahire/SettingsMenu.webp", caption: "Settings: team, members, account and Google connection." },
    ],
  },
  {
    title: "Food ordering and delivery platform",
    description: "A multi-platform food ordering and delivery system, built end to end with a food recommendation model and a shipper allocation model.",
    details:
      "A food ordering and delivery product that runs on every platform: customers order, admins manage the menu and orders, dispatchers watch deliveries and shippers work from their phones. I built all of it myself, backend and frontend on each platform, plus two models: Food Recommendation, which suggests dishes to each customer, and Shipper Allocation, which picks the shipper for each order.",
    highlights: [
      "Sole engineer: the entire system, backend and frontend, on every platform",
      "Client site, admin panel, dispatch dashboard and shipper app, all from scratch",
      "Food Recommendation model: the right dish in front of each customer",
      "Shipper Allocation model: the right shipper for every order",
      "Shipped it end to end, from the database to the shipper's phone",
    ],
    tech: ["Full stack", "Recommendation model", "Allocation model"],
    repo: "https://github.com/HuyNguyen2305/FoodECommerce",
    image: "/work/ecommerce/homepage.webp",
    gallery: [
      { src: "/work/ecommerce/homepage.webp", caption: "Client home page: browse the menu and pick a dish." },
      { src: "/work/ecommerce/recommendation.webp", caption: "Client food recommendation: dishes suggested for each customer." },
      { src: "/work/ecommerce/ordercheckout.webp", caption: "Client checkout: review the cart and place the order." },
      { src: "/work/ecommerce/myorders.webp", caption: "Client my orders: history and live order status." },
      { src: "/work/ecommerce/adminpagefoodlist.webp", caption: "Admin food list: add and edit dishes." },
      { src: "/work/ecommerce/adminpageorder.webp", caption: "Admin orders: manage incoming orders." },
      { src: "/work/ecommerce/dispatchdasboard.webp", caption: "Dispatch dashboard: Shipper Allocation assigns each order to a shipper." },
      { src: "/work/ecommerce/shipperscreen.webp", caption: "Mobile shipper app: the delivery view on a phone." },
    ],
  },
  {
    title: "REManagement: project workspace for a design team",
    description: "A Basecamp-style project management app built for a small lighting-design company: files, to-dos, messages, calendar, chat and more in one workspace per project.",
    details:
      "REManagement gives a five-person lighting-design company one place to run its projects. Each project is a blank workspace where members switch on the tools they need: Files with folders, versions and previews, To-dos, a Message board, a Calendar, group Chat, a Card Table, Docs, automatic Check-ins and a Roadmap with OKRs, status and a Gantt timeline linked to the other tools. Search ignores accents so Vietnamese names and text just work. Every change writes to a shared activity feed, deleted items wait in a 30-day trash, and an Admin invites people with a one-use link. I designed and built all of it myself and deployed it on Render with Supabase for the database, sign-in and file storage.",
    highlights: [
      "Sole engineer: design, backend, frontend, tests and deployment",
      "Customisable projects: members turn tools on and off, and a project can hold several tools of one kind",
      "Files uploaded straight from the browser to storage with signed links, plus folders, trash and Google Drive links",
      "Roadmap tool with OKRs, task status and a Gantt timeline linked to to-dos, cards and events",
      "Vietnamese-ready: diacritic fonts and accent-insensitive search",
      "Membership checks on every action and an activity feed row for every change",
      "Deployed on Render with scheduled jobs for email pings and the 30-day trash sweep",
    ],
    tech: ["Next.js", "React", "TypeScript", "Supabase", "Postgres", "Drizzle", "Tailwind", "Render"],
    repo: "https://github.com/HuyNguyen2305/REManagement",
    live: "https://remanagement.onrender.com",
    image: "/work/remanagement/remprojectpage.png",
    gallery: [
      { src: "/work/remanagement/remhomepage.png", caption: "Home: every project as a card, with members and a recent activity feed." },
      { src: "/work/remanagement/remprojectpage.png", caption: "Project page: message board, to-dos, files, calendar, chat and card table in one workspace." },
      { src: "/work/remanagement/remcardtablepage.png", caption: "Card table: a kanban board from Triage to Done." },
      { src: "/work/remanagement/remmytaskpage.png", caption: "My Tasks: every to-do assigned to you, grouped by project." },
      { src: "/work/remanagement/remmyactivitypage.png", caption: "My Activity: a timeline of every change, by person and time." },
    ],
  },
  {
    title: "Đồ Lành: marketplace for nearly new furniture",
    description: "An open source marketplace where people in Vietnam sell nearly new furniture and appliances to each other, with each item's purchase and warranty history on show.",
    details:
      "Đồ Lành means \"goods in good condition\". Every item carries its own record: when it was bought, what it cost new, how much warranty is left and any flaws. Buyers browse, search and save items without an account, then sign in to message the seller and reserve a pickup time. The exact address, phone numbers and papers stay private until the seller accepts. They pay in person, and when both confirm the handover, the item and its papers move to the new owner. A Go API with PostgreSQL holds the business rules, and a Next.js website uses types generated from that API. It runs on a local machine for now, with stand-ins for sign-in codes and seller identity checks. The project is open source: pull the code from GitHub, run it yourself and change it however you like.",
    highlights: [
      "Sole engineer: design, Go API, database, website and tests",
      "Item records with a warranty bar: time used against warranty left, on every card",
      "Reservations: many buyers can ask, but the database allows only one accepted hold per item",
      "Private by default: location data stripped from photos, and papers shown only to the accepted buyer",
      "Chat window on every page, plus notifications, blocking and reporting",
      "Admin pages for reports, disputed handovers and suspended accounts",
      "Unit, integration and browser tests against a real PostgreSQL database",
    ],
    tech: ["Go", "PostgreSQL", "Next.js", "React", "TypeScript", "OpenAPI", "Docker"],
    repo: "https://github.com/HuyNguyen2305/DoLanh",
    image: "/work/dolanh/homepage.webp",
    gallery: [
      { src: "/work/dolanh/homepage.webp", caption: "Home: new items with price, original price and warranty left." },
      { src: "/work/dolanh/itempage.webp", caption: "Item page: the purchase and warranty record, flaws, papers and a verified seller." },
      { src: "/work/dolanh/saveditems.webp", caption: "Saved items: a list kept on the device, no account needed." },
      { src: "/work/dolanh/additem.webp", caption: "Add an item: photos, purchase details, warranty and insurance." },
      { src: "/work/dolanh/profile.webp", caption: "Account: seller verification, items, reservations, messages and admin." },
      { src: "/work/dolanh/footer.webp", caption: "How it works: check the record, reserve a pickup, inspect before paying." },
    ],
  },
];
