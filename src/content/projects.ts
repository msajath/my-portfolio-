import type { Project } from "./types";

/**
 * The projects, in the order the site shows them.
 *
 * Every number comes from a report in the project's own repository. Don't add one without a source.
 */
export const projects: Project[] = [
  {
    slug: "agentic-sre",
    name: "Agentic SRE",
    tagline: "Finds out why a service failed, and proposes one safe fix",
    summary:
      "When a service in a Kubernetes cluster fails, a team of software agents looks for the cause, shows the evidence and proposes one fix. After a person approves it, the platform makes the change and checks that the service recovered.",
    team: { kind: "solo", aiAssistant: "yes" },
    period: "October to December 2026",
    code: { access: "private" },
    problem:
      "When a service fails, an engineer opens the metrics, the logs, the traces and the deployment history, and connects them by hand. The symptom often shows up in a different service from the cause. A program can collect the same facts in seconds. The hard parts are to conclude only what the facts support, and to change a live system without causing a second failure.",
    built: [
      "Seven steps from the alert to the report, each with its own code and its own rights. PostgreSQL saves every step, so another worker continues if one stops.",
      "A React dashboard that shows the evidence for and against each explanation, where a lead approves or rejects the plan.",
      "A demo shop with three services and six real failures, to test the whole path.",
      "A check for every change to the code. It installs everything on a new cluster, breaks a service and confirms that it gets repaired.",
    ],
    decisions: [
      {
        title: "Agents can only read",
        text: "One small service can write. It takes the ID of an approved plan, not a command. It checks the approval again, and it can make three kinds of change on three named deployments.",
      },
      {
        title: "Rules decide, and the AI model advises",
        text: "Every explanation earns points for evidence, so the scoring can be read and tested. An explanation that only the model believes stays below the line. The price is that the platform knows only the failures somebody wrote rules for.",
      },
      {
        title: "Recovery is measured, never assumed",
        text: "After a change, three healthy checks in a row close the incident. Otherwise the agents look again, or hand over to a person.",
      },
    ],
    results: {
      title: "Six failures, six recoveries",
      text: "On 28 December 2026 all six scenarios passed on a local test cluster. The first full run, a day earlier, passed five.",
      points: [
        "The cause was known within three seconds in five of the six.",
        "Nothing changed without an approval.",
      ],
      figure: "recovery",
    },
    breaks: [
      "It knows six kinds of failure. For anything else it reports what it saw and hands over to a person.",
      "The rules were written with these six failures in mind. The results show that the whole path works, not how often it would be right about something new.",
      "It has only run on a local test cluster, never in a cloud or in production.",
      "The test approves each plan within a second. A person takes longer, and recovery would take longer too.",
      "Only small, free AI models have been tried, and they made no result better than the rules alone.",
    ],
    taught:
      "A live run exposed a mistake in the rules. The platform blamed the version that a rollback had just restored, and its plan brought the broken one back. A test now covers that case.",
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "PostgreSQL",
      "Redis",
      "TypeScript",
      "React",
      "Vite",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "GitHub Actions",
      "pytest",
      "Playwright",
      "k6",
    ],
  },
  {
    slug: "reddrop",
    name: "RedDrop",
    tagline: "Matches urgent blood requests with donors who agreed to be asked",
    summary:
      "A blood donation platform for Sri Lanka, with a website and a phone app. When a hospital posts an urgent request, RedDrop finds compatible donors nearby and asks them. The hospital sees how many answered, not who they are.",
    team: { kind: "solo", aiAssistant: "yes" },
    period: "September to December 2026",
    code: { access: "private" },
    problem:
      "A hospital that needs blood urgently has to find people with the right blood group, close by, who are able and willing to donate. A public list of donors would make that easy, and it would expose private health data.",
    built: [
      "A website for donors, hospitals and administrators, with urgent requests, matching, appointments, donation campaigns and a digital donation booklet.",
      "A phone app for donors on iPhone and Android that uses the same backend.",
      "A directory of 822 hospitals and blood centres in 25 districts, with blood shortages reported by the hospitals themselves.",
    ],
    decisions: [
      {
        title: "Rules choose the donors, not machine learning",
        text: "A wrong match can cost a life, so every rule can be read and checked: blood group, consent, availability, age and time since the last donation. Matching stays off until a named medical reviewer has approved the rules.",
      },
      {
        title: "One promise for each donor",
        text: "If a donor accepts two requests at the same moment, the database lets only one through.",
      },
      {
        title: "Donors stay anonymous",
        text: "For each match, a hospital sees a code, the blood group and a rough distance. Names, email addresses and phone numbers are never sent to it, and a test checks that.",
      },
    ],
    results: {
      title: "Faster after the load tests",
      text: "Load and attack tests found eight defects that the ordinary tests had missed. Seven are fixed, and the eighth is on the list below. After the fixes, 200 simulated people used the site for three minutes. None of the 29,805 requests failed, and 95 of 100 were answered within 8 milliseconds. The two fixes that made the largest difference:",
      figure: "before-after",
    },
    breaks: [
      "It isn’t hosted yet. It still needs versioned database changes, backups and monitoring.",
      "Matching is switched off until a transfusion service approves the medical rules.",
      "About a thousand silent connections can still block the site, so the hosting has to put a proxy in front of it.",
      "The phone app can’t receive a notification while it is closed.",
    ],
    taught:
      "All 168 backend tests passed, and the first round of load tests still found five defects. One of them let anybody stop the application by sending very large requests.",
    stack: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "JavaScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Expo",
      "JUnit",
      "Playwright",
      "JMeter",
    ],
  },
  {
    slug: "mednexus",
    name: "MedNexus",
    tagline: "Books and manages doctor appointments",
    summary:
      "Patients find a doctor and book, move or cancel an appointment. Doctors manage their hours and leave. Administrators approve doctors and record payments, but they can’t open medical records.",
    team: { kind: "solo", aiAssistant: "a little" },
    period: "June to October 2026",
    code: { access: "public", url: "https://github.com/msajath/MedNexus" },
    live: { url: "https://med-nexus-pi.vercel.app", label: "med-nexus-pi.vercel.app" },
    problem:
      "An appointment system holds two things people care about: their health and their money. Staff need enough access to do their work and no more, and every fee has to be counted exactly once.",
    built: [
      "Separate areas for patients, doctors and administrators, with sign-up, profiles and password recovery.",
      "Booking on weekdays from each doctor’s real hours, with moving and cancelling.",
      "Doctor approval, leave requests, messages, and earnings in rupees and dollars that are kept apart.",
    ],
    decisions: [
      {
        title: "Administrators can’t read medical records",
        text: "The server lets only patients and doctors near them. A doctor also needs a confirmed or completed appointment with that patient, and never sees a record the patient marked as private.",
      },
      {
        title: "A consultation pays once",
        text: "A completed consultation is credited one time, and every amount keeps the currency it was recorded in.",
      },
      {
        title: "Tests never touch real data",
        text: "The database tests create their own database, use made-up people and throw everything away afterwards.",
      },
    ],
    results: {
      title: "Who can do what",
      text: "The server checks each of these rules on every request. Hiding a button in the browser would not be enough.",
      figure: "access",
    },
    breaks: [
      "Payout requests are recorded, but no bank is connected, so no money moves.",
      "It is a demonstration, not a certified medical system. Please don’t enter real health data.",
      "Appointments can only be booked on weekdays.",
      "The automated tests cover less of the backend than of the frontend. The accepted minimum is 62% of the lines against 77%.",
    ],
    taught:
      "I changed the default currency from US dollars to rupees late in the project. Old receipts and earnings had to keep the currency they were made in, and it took several fixes to get every screen right.",
    stack: [
      "JavaScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Express",
      "MongoDB",
      "Docker",
      "GitHub Actions",
      "Jest",
      "Vitest",
      "Playwright",
    ],
  },
  {
    slug: "ev-battery-failure",
    name: "EV battery failure",
    tagline: "Spots failing electric car batteries in fleet data",
    summary:
      "A machine learning project from my university course, built by a team of four. From 63 measurements for each car, the model decides whether the battery is failing. On 4,000 simulated cars it had never seen, it caught 259 of 277 failures.",
    team: {
      kind: "team",
      people: 4,
      myPart:
        "I compared seven algorithms, tested ways to prepare the data, and tuned the best model. My teammates audited the data, set the alarm threshold, ran the final evaluation and built the API.",
    },
    period: "October to November 2026",
    code: { access: "public", url: "https://github.com/msajath/Ev_Battery_ML_Project" },
    problem:
      "Only 7 in 100 batteries in the data are failing. A model that always answers “healthy” would be right 93% of the time, and useless.",
    built: [
      "A comparison of seven algorithms on the same training data, scored by how well they find the rare failures.",
      "Experiments with missing values and with measurements that repeat each other.",
      "A search for the best settings of the winning model, using training data only.",
    ],
    decisions: [
      {
        title: "The test data was opened once",
        text: "I worked with 60% of the data. The rest was split into parts for calibration, for the alarm threshold, and for one final test that nobody touched before the end.",
      },
      {
        title: "No answers hidden in the questions",
        text: "The data came with eight ready-made scores, for example for thermal risk. We left them out, because they may already contain the answer.",
      },
      {
        title: "A missed failure is worse than a false alarm",
        text: "The threshold favours catching failures, so the model raises an alarm from a probability of 10%.",
      },
    ],
    results: {
      title: "4,000 cars the model had never seen",
      text: "It caught 259 of the 277 failing batteries and missed 18. It also raised 294 false alarms among the 3,723 healthy ones.",
      figure: "test-set",
    },
    breaks: [
      "The data is simulated. Nothing here is proven on a real battery.",
      "The data has no dates, so nobody can say how early the model would warn.",
      "More than half of its alarms are false: 294 of 553.",
    ],
    taught:
      "One good number can hide a bad one. The model separates failing from healthy cars well, with a ROC AUC of 0.976, and more than half of its alarms are still false.",
    stack: ["Python", "scikit-learn", "pandas", "Jupyter", "pytest"],
  },
  {
    slug: "platformops",
    name: "PlatformOps",
    tagline: "One place to register, release and watch over services",
    summary:
      "An internal platform for engineering teams, built by two people. A team registers a service, moves a version from development to staging to production, and tracks incidents in one place.",
    team: {
      kind: "team",
      people: 2,
      myPart:
        "I built the first version of the React interface, its detail pages and their connection to the API. I also set up Docker Compose and the GitHub Actions checks, and audited the API. My teammate built most of the backend, and the AWS and Kubernetes deployment.",
    },
    period: "September to December 2026",
    code: { access: "public", url: "https://github.com/msajath/PlatformOps" },
    problem:
      "When releases, environments and incidents live in different tools, nobody sees the whole picture. Who released what, and did it break something?",
    built: [
      "Pages for services, releases, environments, incidents and people, connected to the real API.",
      "One command that starts the database, the backend and the website together.",
      "Automatic checks for every pull request: lint, tests against PostgreSQL, and container builds.",
      "An audit script with 120 checks that uses every documented operation of the running API.",
    ],
    decisions: [
      {
        title: "Production only takes what worked in staging",
        text: "The backend refuses a production release unless the same version has already run in staging.",
      },
      {
        title: "The page updates by itself",
        text: "The server pushes every change to the open pages, so a release shows its progress live.",
      },
      {
        title: "The audit works from the outside",
        text: "It sees only what the API answers. It tries wrong passwords, missing rights and invalid input, not just the normal path.",
      },
    ],
    results: {
      title: "120 checks, three failures",
      text: "All 35 automated tests passed. Then I audited the running API, and three checks failed. The code now has a fix for each.",
      points: [
        "Sign-up accepted a password of one character.",
        "A password that was too long caused a server error instead of a message.",
        "A disabled account could keep working until its session ran out.",
      ],
      figure: "audit",
    },
    breaks: [
      "Releases are simulated. Pressing the button shows realistic steps, but it builds and ships nothing.",
      "Someone with direct access to the database can still change the audit log.",
      "The website has no automated tests of its own.",
    ],
    taught:
      "35 passing tests said nothing about the three failures, because nobody had written a test for them.",
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    slug: "construction-scm",
    name: "Construction SCM",
    tagline: "Follows steel from the request to the building site",
    summary:
      "A supply chain platform for construction companies. A site asks for material, buyers compare quotations, the warehouse receives the goods and a truck delivers them. An AI assistant answers questions about all of it, and can’t change any of it.",
    team: { kind: "solo", aiAssistant: "yes" },
    period: "December 2026",
    code: { access: "private" },
    problem:
      "On a building site, missing steel stops the work. What is known about it is spread between the site, the buyers, the warehouse and the drivers.",
    built: [
      "The whole path from request to delivery: approval limits, quotations, purchase orders, partial deliveries, stock, vehicles and drivers.",
      "Sign-in with Keycloak, and rights that depend on the project and the building site.",
      "A dashboard with shortage warnings and supplier scores.",
      "An assistant that answers questions, forecasts demand and ranks quotations.",
    ],
    decisions: [
      {
        title: "The assistant can’t write",
        text: "It has no access to the database and no tool that changes anything. It works with the rights of the person who asks.",
      },
      {
        title: "Every number needs a source",
        text: "A check compares each number in an answer with the data the assistant really received, and reports any number it can’t find.",
      },
      {
        title: "Stock history can’t be rewritten",
        text: "The program’s database account may add stock movements, but it has no right to change or delete one.",
      },
    ],
    results: {
      title: "Choosing a forecast",
      text: "I tested three ways to predict how much material a site will use, on five patterns of demand. No method won every pattern, so I chose the one with the smallest worst case.",
      figure: "forecast",
    },
    breaks: [
      "The website shows the dashboard and the assistant. Requests, orders and deliveries work in the API but have no pages yet.",
      "The forecast was tested on made-up demand, not on the records of a real company.",
      "The assistant is tested with ten questions. That is a start, not proof.",
    ],
    taught:
      "The long-run average was the best method for steady demand, and the worst as soon as demand jumped. A single test pattern would have given me the wrong answer.",
    stack: [
      "TypeScript",
      "NestJS",
      "Next.js",
      "React",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Keycloak",
      "Python",
      "FastAPI",
      "Docker",
      "GitHub Actions",
      "Vitest",
      "pytest",
    ],
  },
  {
    slug: "research-agents",
    name: "Research agents",
    tagline: "Four AI agents that research a topic and write a report",
    summary:
      "You type a topic. A planner splits it into questions, researchers search the web at the same time, a writer turns their notes into a report with sources, and a reviewer can send it back.",
    team: { kind: "solo", aiAssistant: "yes" },
    period: "November to December 2026",
    code: { access: "private" },
    problem:
      "One long prompt to a language model gives a confident answer and no way to check it. Splitting the work shows who found what, and where.",
    built: [
      "A workflow in LangGraph with a planner, several researchers working in parallel, a writer and a reviewer.",
      "Two tools for the researchers: a web search, and a reader for web pages.",
      "A command line program, and a web page that shows the progress of each agent.",
      "Tests that replace the language model and the web with scripted answers, so they run in seconds and need no API key.",
    ],
    decisions: [
      {
        title: "The reviewer can say no, but not forever",
        text: "A rejected draft goes back to the writer with comments. After a set number of rewrites the run ends, so it can’t go round in circles and spend money.",
      },
      {
        title: "Sources come from the research, not the writer",
        text: "The list at the end is built from the researchers’ notes and search results. The writer can’t add to it.",
      },
      {
        title: "A public version needs a password",
        text: "Anyone with the link could spend the API credit, so the web page can ask for a password first.",
      },
    ],
    results: {
      title: "How a report is made",
      text: "With the default settings, the planner may ask four questions, two researchers work at a time, and the reviewer may send the draft back once.",
      figure: "agent-loop",
    },
    breaks: [
      "The reviewer is a language model too. Its score is an opinion, not a fact check.",
      "Nothing measures yet how often the reports are right.",
      "On free hosting, saved reports disappear when the server restarts.",
    ],
    taught:
      "Researchers that work in parallel finish in any order. Their notes have to be sorted back into the order of the plan before the writer sees them.",
    stack: ["Python", "LangChain", "LangGraph", "Streamlit", "Docker", "GitHub Actions", "pytest"],
  },
  {
    slug: "supply-chain-system",
    name: "Supply chain system",
    tagline: "Buys and delivers material for construction sites",
    summary:
      "A web application for construction companies. It covers projects and sites, material requests, suppliers, quotations, deliveries and reports, with different rights for each role.",
    team: {
      kind: "team",
      people: 4,
      myPart:
        "I built the sign-in, the roles and password recovery, the pages for projects, materials and requests, and the comparison of quotations. My teammates worked on administration, supplier approval, procurement and documentation.",
    },
    period: "October to December 2026",
    code: { access: "private" },
    problem:
      "Buyers, storekeepers, drivers, suppliers and auditors all share one system. Each of them must see their own work and nothing else.",
    built: [
      "Sign-in with an email address or a username, password recovery, and an email when a new device signs in.",
      "Access for twelve roles, limited to each person’s company, projects and sites.",
      "A catalogue of materials with search and filters.",
      "A page that compares quotations side by side.",
    ],
    decisions: [
      {
        title: "One limit for wrong passwords",
        text: "Failed sign-ins count for the account, whether someone types the email address or the username. Otherwise an attacker would get twice as many tries.",
      },
      {
        title: "Small changes, checked every time",
        text: "Tasks came from a shared Jira board and arrived as pull requests. Each one ran the tests against a fresh PostgreSQL database.",
      },
    ],
    breaks: [
      "Some database changes can’t be undone automatically, because nobody wrote the reverse script.",
      "Two pairs of database changes share a number, so their order depends on the file name.",
    ],
    taught:
      "Twice, two of us gave different database changes the same number. A shared sequence needs one owner, or a timestamp instead of a number.",
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Express",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
      "Vitest",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** The project after this one. The last one leads back to the first. */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
