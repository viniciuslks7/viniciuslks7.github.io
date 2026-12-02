"use strict";
(() => {
  const asset = (path) => window.__VO_EMBEDDED_ASSETS__?.[path] || path;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];
  const storage = {
    get(key) {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch {
        /* Private browsing remains functional. */
      }
    },
  };
  let language = storage.get("vo-language") === "en" ? "en" : "pt";
  let activeFilter = "all";
  let toastTimer;
  let requestTimer;
  let retryCount = 0;
  let activeProject;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let motionDisabled =
    storage.get("vo-motion") === "off" || prefersReduced.matches;
  const originals = new Map();
  $$("[data-i18n]").forEach((node) => {
    if (!originals.has(node.dataset.i18n))
      originals.set(node.dataset.i18n, node.innerHTML);
  });
  $$("[data-i18n-aria]").forEach((node) =>
    originals.set(node.dataset.i18nAria, node.getAttribute("aria-label")),
  );
  $$("[data-i18n-alt]").forEach((node) =>
    originals.set(node.dataset.i18nAlt, node.alt),
  );
  $$("[data-i18n-placeholder]").forEach((node) =>
    originals.set(node.dataset.i18nPlaceholder, node.placeholder),
  );
  const english = {
    caseShare: "Copy case study link",
    caseShareLabel: "Case study link",
    appearanceLabel: "Customize appearance",
    appearanceTitle: "Appearance",
    appearanceButton: "Theme",
    lightTheme: "Paper",
    darkTheme: "Night",
    systemTheme: "System",
    accentTitle: "Accent color",
    accentRed: "Red",
    accentTeal: "Teal",
    accentIndigo: "Indigo",
    accentCustom: "Custom",
    chooseColor: "Choose a color",
    doneAppearance: "Done",
    brandLabel: "Vinicius Oliveira, home",
    mobileNavLabel: "Mobile navigation",
    skip: "Skip to content",
    brandSub: "BACKEND DEVELOPER",
    navStory: "Story",
    mobileSearch: "Search the portfolio",
    mobileAgentLink: "How I work with AI",
    navProjects: "Projects",
    navCredentials: "Credentials",
    navContact: "Contact",
    navLabel: "Main navigation",
    commandLabel: "Open quick navigation",
    introRole: "Software developer",
    introDescription:
      "At Ciplafe, I built the system that replaced the reception logbook and fleet spreadsheets. I also develop integrations and migrate TOTVS Protheus databases.",
    exploreProjects: "View projects",
    heroKeel: "What if I send R$50 twice?",
    heroKeelDemo: "Keel demo",
    quickView: "Professional summary",
    portraitLocation: "Brazil",
    highlightsLabel: "Portfolio highlights",
    highlightExperience: "Current role",
    highlightEducation: "Education",
    highlightCourse: "Completion badge",
    highlightCollection: "Interactive collection",
    highlightDragon: "Dragon flight",
    storyKicker: "Background",
    storyTitle: "From ETEC<br>to backend.",
    storyIntro:
      "I began studying chemistry at technical school in 2017. By the time I earned my degree in Internet Systems in 2026, I had worked on the Auxilium prototype and built backend applications for SESI’s education programs.",
    originTitle: "From chemistry to Auxilium",
    originBody:
      "At ETEC Professor Armando José Farinazzo, I studied Chemistry from 2017 to 2019. In 2019, I joined the CROWS Formula Drone team in administration and operations. Observing assembly and programming sparked my curiosity about technology.",
    award: "AUXILIUM",
    awardPlace: "2ND PLACE",
    awardEvent: "ACADEMIC HACKATHON · ROBOTICS · 2022",
    journeyLabel: "EDUCATION",
    ciplafeDate: "JUL 2026 — PRESENT",
    ciplafeRole: "Junior Software Developer",
    ciplafeBody:
      "TOTVS Protheus, ADVPL/TLPP, SQL Server, and RM BI. Integrations and internal tools with Python and Node.js.",
    sesiRole: "Internship · Backend & IT",
    sesiBody:
      "Python and PostgreSQL applications, process automation, and infrastructure support.",
    education: "Technology degree in Internet Systems.",
    philosophyTitle: "How I work<br>with AI",
    philosophyBody:
      "Before delegating, I define the problem and what a successful result looks like. I give agents clear responsibilities for investigation, implementation, and review. I then integrate their changes and test the result end to end.",
    agentMotto: "Whatever the problem, I’ll find a way to solve it.",
    agentOrchestration: "Agent orchestration",
    receptionReviewTitle: "How do I review a return after midnight?",
    receptionReviewBody: "A vehicle leaves at 23:58 and returns at 00:07 the following day. At shift change, the front desk needs both dates on the same trip. I use this rule from Ciplafe’s reception system to show how I guide an AI-assisted review.",
    fleetReviewMore: "Follow the review from scope to acceptance",
    fleetScopeTitle: "AGENTS.md · sample scope",
    fleetScopeRule: "Limit the change to fleet returns. Close the vehicle’s open trip and preserve its original departure date and time.",
    fleetReviewTaskTitle: "Reviewer’s task",
    fleetReviewTask: "Record DEMO-01 leaving on May 12 at 23:58 and returning on May 13 at 00:07. Check that the lookup finds the previous day’s open trip and saving the return preserves the original departure.",
    fleetAcceptTitle: "Acceptance criteria",
    fleetAccept: "I accept the result when the vehicle has one trip with the two timestamps below. A duplicate record or an overwritten date fails the test.",
    fleetDeparture: "Departure",
    fleetReturn: "Return",
    fleetLocalNote: "Portfolio example with fictional data. The test runs in memory in your browser.",
    fleetRun: "Run the test",
    agentMethodMore: "Tools and how I use them",
    agentInstructionsTitle: "Instructions, skills, and MCP",
    agentInstructions: "I write <code>AGENTS.md</code> and <code>CLAUDE.md</code> files that set the project scope, repository conventions, and verification commands. I turn recurring procedures into skills and use MCP to connect agents to the tools and data each task needs.",
    agentToolsTitle: "Development environments",
    agentTools: "I use Cursor as my IDE and work with Codex and Claude Code to investigate code, implement changes, and review the results.",
    resumeDownload: "Download résumé (PDF)",
    philosophyFooter: "LEARNING IS PART OF THE PROCESS.",
    projectsKicker: "CASE STUDIES",
    projectsTitle: "Selected projects",
    projectsIntro:
      "Try a Keel transfer, explore the Auxilium donation demo or step into a 3D expedition.",
    filterLabel: "Filter projects",
    filterAll: "All",
    filterMobile: "Mobile",
    filterData: "Data",
    keelKind: "Transactional backend",
    keelSummary: "I implemented double-entry transfers. Retrying the same request returns the original receipt without debiting the account again.",
    readCase: "How it was built",
    keelInlineAction: "Test a retry",
    starwarsKind: "API integration",
    starwarsTest: "Read the cache tests",
    starwarsSummary: "I integrated SWAPI in Python, caching film data for 24 hours and other resources for one hour.",
    auxiliumKind: "Mobile product",
    auxiliumDemo: "Explore the web demo",
    auxiliumSummary: "I was responsible for the architecture and data model of Auxilium, a donation app we prototyped as a team.",
    analyticsKind: "Data visualization",
    analyticsSummary: "For the delivery chart’s “Outros” (Other) bar, I weighted each neighborhood’s average delivery time by its order count.",
    analyticsSource: "Read the React chart",
    analyticsTry: "Try the calculation",
    analyticsDemoTitle: "How long does a delivery take?",
    analyticsIntro: "Two fictional neighborhoods. The simple average gives each neighborhood equal weight. The weighted average counts every order.",
    analyticsNorth: "North neighborhood",
    analyticsSouth: "South neighborhood",
    analyticsFixedOrders: "10 orders",
    analyticsInput: "Orders in the South",
    analyticsEqual: "Match at 10 orders",
    analyticsSimple: "Simple average",
    analyticsWeighted: "Weighted average",
    keelCover: "Woodblock-style print of a ledger on indigo cloth. Each page holds a stack of square-holed copper coins.",
    starwarsCover: "Woodblock-style star chart. Dunes ripple across a desert planet beneath twin red suns and a small blue moon.",
    auxiliumCover: "An indigo cloth parcel bears the Auxilium logo. Beside it, a phone shows a book donation from the demo.",
    analyticsCover: "A paper scroll shows delivery times by neighborhood. In the sample data, the three grouped neighborhoods have a weighted average of 37.5 minutes.",
    retsuCover: "Woodblock-style view of the Retsu Sanctuary. A bell hangs from the red gate between two stone lanterns on the path to the clan’s blades.",
    retsuKind: "3D exploration",
    retsuSummary: "I built the Retsu clan’s dunes in code. Come for the view, explore the nine blades or follow Lia to the ruined archive.",
    retsuDemo: "Enter the 3D sanctuary",
    allRepositories: "All repositories on GitHub",
    sandboxKicker: "LOCAL LAB",
    sandboxTitle: "Make a request.<br>See the reasoning.",
    sandboxIntro:
      "This portfolio simulator generates sample API responses in your browser. Pick an endpoint to inspect the JSON.",
    sandboxNote:
      "Anime missions and amounts are fictional. The name and links are mine; this experiment does not represent a deployed backend or professional availability.",
    endpointLabel: "Choose an experiment",
    run: "Run →",
    healthExplanation:
      "A health check tells you whether the service is available.",
    skillsKicker: "Technologies",
    skillsTitle: "Tools I<br>work with.",
    skillsIntro:
      "I use ADVPL, TLPP and SQL Server to work on Ciplafe’s ERP.",
    skillBackend: "INPUT VALIDATION AND BUSINESS RULES",
    skillDataTitle: "Data & ERP",
    skillData: "PROTHEUS CUSTOMIZATION AND SQL QUERIES",
    skillCloud: "SERVER AUTOMATION AND CLOUD TRAINING",
    skillPracticeTitle: "Engineering practice",
    skillPractice: "TESTING CACHE BEHAVIOR AND BUSINESS RULES",
    credentialsKicker: "Continuing education",
    credentialsTitle: "Courses and<br>credentials.",
    credentialsIntro:
      "The first card shows my most recently issued badge. Check the issuer’s record, browse earlier badges, or choose one for the dragon to deliver.",
    courseCompletion: "COMPLETED COURSES",
    viewCertificates: "View certificates",
    cyberTitle: "Introduction to Cybersecurity",
    aiCourseTitle: "AI & development",
    credentialNote:
      "Learning badges, issuer credentials, and completed courses are listed separately. Check each issuer for current status.",
    certificateCollection: "Courses & certificates",
    contactKicker: "Contact",
    contactTitle: "Let’s <span>talk.</span>",
    contactDescription:
      "If you’d like to discuss a backend role or an integration project, get in touch by email or on LinkedIn. I’d like to hear about the problem your team is working on and the systems involved.",
    copyEmail: "Copy email",
    backTop: "Back to top",
    footer: "ONE CHAPTER AT A TIME.",
    keyboard: "Keyboard shortcuts",
    closeLabel: "Close",
    quickKicker: "PROFESSIONAL SUMMARY",
    quickRole: "Software Engineering",
    quickSummary:
      "At Ciplafe, I build internal applications, migrate Protheus databases, and develop tools for IT updates. At SESI, I worked on Python and PostgreSQL backends, supported Linux servers, and used AI in teaching.",
    quickCurrent: "CURRENTLY",
    quickCurrentValue:
      "Junior Software Developer at Ciplafe Móveis · Jul/2026 – present",
    quickEducation: "EDUCATION",
    quickEducationValue:
      "Technology degree in Internet Systems · FATEC · Jul/2026",
    quickProjects: "EXPLORE",
    emailMe: "Send an email",
    commandTitle: "WHERE TO NEXT?",
    commandSearchLabel: "Search destinations",
    commandPlaceholder: "Find a project, technology or section…",
    commandHint: "↑ ↓ navigate · Enter open · Esc close · Ctrl/⌘ K search",
    awsExamSummary: "I earned the <strong>AWS Certified Cloud Practitioner</strong> certification by examination. The AWS Cloud Quest: Cloud Practitioner badge records completion of the hands-on learning path.",
    awsLearningType: "LEARNING BADGES",
    awsBadgeTitle: "AWS learning paths",
    awsBadgeBody:
      "Public badges shared on my GitHub profile. Cloud Quest is a learning badge, not an AWS certification exam.",
    oracleType: "ISSUER CREDENTIALS · 2023",
    oracleTitle: "Oracle Cloud foundations",
    oracleBody:
      "Foundations credentials from 2023. Open the issuer’s page to check the credential and its current status.",
    coursesType: "COMPLETED COURSES",
    coursesTitle: "Always learning",
    coursesBody:
      "AWS Lambda & API Gateway · Cisco Introduction to Cybersecurity · Prompt Engineering · Spec-Driven Development.",
    badgeLink: "Open on Credly",
    oracleLink: "Open issuer record",
    collectionLink: "View course collection",
  };
  Object.assign(english, {
    dragonMotionConsent: "Full motion demonstration in this scene",
    dragonArtTitle: "Serpentine paper dragon inspired by Chinese dragons",
    dragonLoopLabel: "Repeat the flight with a different credential",
    dragonInspect: "Inspect the dragon ↗",
    dragonInspectTitle: "FOLD BY FOLD.",
    dragonInspectIntro:
      "Look closely at the forked antlers above the brow, the curved fangs, and the rows of scales that narrow toward the tail.",
    dragonInspectViews: "Dragon illustration views",
    dragonInspectHead: "Face & antlers",
    dragonInspectBody: "Scales & claws",
    dragonInspectTail: "Tail & folds",
    dragonInspectWhole: "Whole dragon",
    dragonInspectNote:
      "A static illustration study. The flying sequence pauses while you look closer.",
    oct2025: "OCT 2025",
    openSourceLabel: "OPEN SOURCE",
    workKicker: "WORK EXPERIENCE",
    workTitle: "Software in<br>daily operations.",
    workSummary:
      "At SESI, I combined software development and server automation with the use of AI in teaching. At Ciplafe, I work on the company’s manufacturing ERP and build applications for its property management and IT teams.",
    workDirection:
      "I want to keep broadening this toolkit in software engineering, cloud, and useful products. Contact channels for project and opportunity discussions are in the final chapter.",
    workCurrent: "JUL 2026 — PRESENT",
    workCiplafe1:
      "I adapt TOTVS Protheus routines and fields using ADVPL and TLPP. I also apply patches and maintain the ERP environments.",
    workCiplafe2:
      "I migrate Protheus databases and refresh the data in ERP environments. I write SQL Server queries and use TOTVS RM BI to organize the information our teams use in their daily work.",
    workCiplafe3:
      "I automate tasks with Python and build internal applications with Node.js for both business operations and the IT team.",
    workSesi1:
      "I built backend services for educational applications and internal systems using Python and PostgreSQL.",
    workSesi2:
      "I wrote Python scripts for server tasks, automated administrative workflows, and supported physical servers and Linux and Windows environments.",
    architectureKicker: "KEEL · LOCAL DEMO",
    architectureTitle: "What does the<br>request key protect?",
    architectureIntro:
      "Send R$50 from account A to B. Retry as if the response had been lost. Then try sending R$60 with the same key and check the ledger.",
    keelAccountA: "A · Sender",
    keelAccountB: "B · Recipient",
    keelReceipt: "Transfer receipt",
    keelKey: "Request key",
    keelId: "Transaction ID",
    keelEntries: "Ledger entries",
    keelConflict: "Try R$60 with the same key",
    keelReset: "Reset example",
    keelLayers: "Inside the transfer",
    keelReplaySource: "View the retry in code ↗︎",
    traceRequest: "Follow the four layers",
    architectureLabel: "Architecture layers",
    layerHttp: "VALIDATED INPUT",
    layerUsecaseTitle: "USE CASE",
    layerUsecase: "ORCHESTRATION",
    layerDomainTitle: "DOMAIN",
    layerDomain: "BUSINESS RULES",
    layerPersistenceTitle: "ADAPTERS",
    layerPersistence: "MEMORY / POSTGRES",
    architectureNote:
      "Local model with fictional accounts. The four panels summarize Keel’s implementation.",
    architectureSource: "Read the idempotency decision ↗︎",
    singleLearningBadge: "LEARNING BADGE",
    singleIssuerCredential: "ISSUER CREDENTIAL · 2023",
    verifyCredly: "Check on Credly",
    verifyOracle: "Check with issuer",
    courseShelfTitle: "The toolkit keeps growing.",
    courseShelfIntro:
      "Additional training in serverless, security, AI, and software engineering. Completion evidence is collected in the public folder.",
    ciscoCourse: "Cisco · Introduction to Cybersecurity",
    scrumCourse: "Especialista Scrum · 12-hour course",
    secretMarginLabel: "Examine the margin annotation",
    secretMarginHint:
      "Some margins hide extras. Examine the same annotation a few times.",
    bonusKicker: "YOU FOUND A PAGE OUTSIDE THE SCRIPT.",
    bonusTitle: "SECRET CHAPTER.",
    bonusTabsLabel: "Secret panels",
    bonusHunterTab: "Bug hunter",
    bonusNote:
      "A local extra, just for fun. No data is sent and no real systems are changed.",
    chapterDockLabel: "Turn the panels",
    previousPanel: "Previous panel",
    nextPanel: "Next panel",
    dragonKicker: "The credential dragon",
    dragonGreetLabel: "Greet the paper dragon",
    dragonGreet: "Greet the dragon",
    dragonCaption:
      "Folded paper. Real learning. The badges stay still for you to explore.",
  });
  Object.assign(english, {
    studentCredential: "COURSE / STUDENT CREDENTIAL",
    participationCredential: "PARTICIPATION",
    professionalRecognition: "PROFESSIONAL RECOGNITION",
    singleLearningBadge: "TRAINING BADGE",
    singleIssuerCredential: "HISTORICAL CREDENTIAL · 2023",
    oracleInactive: "Inactive since 15 JAN 2026",
    educationBadgeIntro:
      "Recognition in the 2025–2026 edition, publicly documented on Credly.",
    ciscoBadgeIntro:
      "Five course credentials and one participation badge. These are student-level learning credentials, not CCNA or CCST examination certifications.",
    awsBadgeBody:
      "AWS training badges with issuer-verified titles, dates, and earning criteria. Cloud Quest is a learning path.",
    oracleHistoryIntro:
      "Achievements from the 2023 edition. The AI credential has been inactive since January 2026; current validity of the others was not confirmed.",
    credentialFilterLabel: "Filter credentials",
    credentialSecurity: "Networks & security",
    credentialEducation: "Education",
    credentialHistory: "Historical",
    academicTitle: "Academic presentation · FATEC Jales",
    academicBody:
      "Work presented at the 8th Academic, Scientific and Technological Conference: microcontroller-based vehicle control and a reduced-scale physical environment to support driver training.",
    dragonMissionLabel: "Which credential should the guardian fetch?",
    dragonStart: "Fly & deliver",
    dragonReset: "Restart ↺",
    dragonScrubLabel: "Delivery route",
    dragonDeliveryLabel: "Collection · 15 badges",
    galleryIssuers: "Credly and Oracle",
    dragonCaptionV3:
      "Each badge lands in its own slot. Open a slot to read the credential or ask the guardian to bring it.",
    verifiedProfile: "Verified Credly profile",
    courseShelfIntro:
      "Additional training in serverless, security, AI, and software engineering. Titles and dates were checked against the completion evidence.",
  });
  Object.assign(english, {
    recordHours: "DURATION",
    recordIssuer: "ISSUER",
    recordDate: "DATE / PERIOD",
    recordKind_course: "Course / learning",
    recordKind_event: "Participation / event",
    recordKind_award: "Award",
    recordKind_academic: "Authorship / presentation",
    formationKicker: "LEARNING IS AN ONGOING STORY",
    formationTitle: "59 learning records",
    claudeCompletion: "Completion badge",
    verifyClaudeBadge: "Verify the Claude 101 badge",
    verifyBadge: "Verify badge",
    claudeIssued: "October 28, 2026",
    claudeIssuedLabel: "ISSUED",
    claudeCourseTopics:
      "The course covers writing prompts for Claude, organizing context in projects, and creating artifacts.",
    claudeCourseLink: "View the course syllabus",
    formationIntro:
      "Courses, events, projects, awards, and presentations, with checked titles and issuers. Some records also have a badge; counts are kept separate.",
    formationSearchLabel: "Search learning records",
    formationSearchPlaceholder: "Search technology, course, or event…",
    formationTypeLabel: "Record type",
    recordAllTypes: "All types",
    recordCourses: "Courses",
    recordEvents: "Events / participation",
    recordAcademic: "Authorship / presentation",
    recordAwards: "Awards",
    formationEmpty: "No records found. Try another word or type.",
    formationMore: "Show all records +",
    formationNote:
      "This catalog distinguishes course completion, participation, authorship, and awards. It does not turn every record into a professional examination certification.",
  });
  const t = (pt, en) => (language === "en" ? en : pt);
  const translate = (key) =>
    language === "en"
      ? english[key] || originals.get(key) || key
      : originals.get(key) || key;
  Object.assign(english, {
    originComputing:
      "During the IT technical course (2022–2023), that curiosity became projects. Auxilium began at ETEC with team Starshooting in the 2022 hackathon.",
    hardwareTitle: "Volunteer experience · hardware & networks",
    hardwareBody:
      "At ETEC’s hardware and networking lab, I helped test power supplies and equipment, assemble and organize components, prepare donated computers, apply thermal paste, and support server/network configuration with RJ45 cabling.",
    educationChemistry:
      "Technical qualification in Chemistry. Formula Drone connected science, teamwork, and technology.",
    educationComputing:
      "Technical qualification in Information Technology, completed in July 2023. Programming, hardware, and Auxilium as a team project.",
    workMigrate:
      "I co-founded MigrateDev and served as technical lead for Auxilium. I worked with the team on the application architecture and the prototype’s data model.",
    independentTitle: "Independent projects",
    independentDate: "JAN 2023 — PRESENT",
    independentBody:
      "I develop and maintain APIs, web applications and interactive experiences that people can explore and use.",
    skillWebTitle: "Web & interfaces",
    skillWeb: "REGISTRATION FORMS AND INTERACTIVE CHARTS",
    skillLanguagesTitle: "Other languages",
    skillLanguages: "COURSEWORK AND PRACTICE PROJECTS",
    skillInfraTitle: "Infrastructure, cloud & workflow",
    sandboxOwner: "VINICIUS OLIVEIRA · DEVELOPER MODE",
    sandboxLocal: "LOCAL · ILLUSTRATIVE",
    sandboxMissionLabel: "Choose a fictional mission",
    missionPaper: "Paper Dojo",
    missionPiribull: "Perebull Protocol",
    missionWakanda: "WAKANDA Archive",
  });
  Object.assign(english, {
    skillBackend: "INPUT VALIDATION AND BUSINESS RULES",
    skillData: "PROTHEUS CUSTOMIZATION AND SQL QUERIES",
    skillCloud: "SERVER AUTOMATION AND CLOUD TRAINING",
    healthExplanation:
      "An illustrative health check, without querying a real server.",
    workSesi3: "I mentored learners in programming, supported the use of AI in teaching, and worked on harness engineering for AI.",
    ciplafeProjectsLink: "View Ciplafe’s internal projects",
    ciplafeProjectsTitle: "Internal projects at Ciplafe",
    ciplafeReceptionTitle: "Reception System",
    ciplafeReceptionBody: "I built the Node.js application that front desk staff use to log visitors and fleet movements. The team can search the history and export records to Excel.",
    ciplafeReceptionData: "SQLite stores the records locally. SQL Server receives a copy for reporting and audits, so the front desk can keep working while the mirror is unavailable.",
    ciplafePropertyTitle: "Property Management System",
    ciplafePropertyBody: "I built a web application with Node.js and SQLite to track urban and rural properties, along with their taxes, contracts, and documents. The data model keeps the property, its land registry record, and its tax registration distinct so each retains its own history.",
    ciplafePropertyStatus: "Undergoing operational validation. The next step is to verify that the services start and stop correctly on the pilot server.",
    ciplafeErpTitle: "Protheus Update Console",
    ciplafeErpBody: "I built a console that compares ERP versions and checks packages before installation. An execution log ties each update to its environment, package, and operator, giving the team a record for checking backup steps, resuming work, and investigating failures.",
    ciplafeErpStatus: "Assisted pilot. The rehearsal used a real package and simulated patch installation and service operations. The first live maintenance window is pending.",
    ciplafeInfraTitle: "Workstation Update Console",
    ciplafeInfraBody: "I built a console for remotely updating Claude, Node.js, and Python on networked workstations. From the same console, IT can check whether Claude and each workstation’s MCP connections are working.",
    workMigrateDate: "MAY 2023 — JAN 2025",
  });
  const projectData = {
    keel: {
      title: "Keel",
      category: "Backend",
      number: "001",
      tags: ["TypeScript", "Fastify", "PostgreSQL", "Vitest"],
      repo: "https://github.com/viniciuslks7/Keel",
      demo: "https://viniciuslks7.github.io/Keel/",
      demoLabel: { pt: "Abrir a carteira completa", en: "Open the full wallet demo" },
      evidence: {
        href: "https://github.com/viniciuslks7/Keel/blob/main/docs/adr/0004-idempotency-and-locking.md",
        pt: "Ler a decisão de arquitetura", en: "Read the architecture decision",
      },
      pt: {
        summary:
          "Carteira digital em TypeScript que registra débitos e créditos em PostgreSQL e calcula o saldo a partir desses lançamentos.",
        challenge:
          "Uma transferência pode ser concluída mesmo quando o cliente perde a resposta. O serviço precisa reconhecer a nova tentativa e proteger o saldo quando chegam operações simultâneas.",
        decisions: [
          "Armazenar valores em centavos usando números inteiros",
          "Vincular a chave de idempotência ao conteúdo da operação",
          "Bloquear as contas por ordem de identificador antes de verificar o saldo",
        ],
        implementation:
          "O Fastify valida o pedido e chama o caso de uso. No adaptador PostgreSQL, a verificação da chave e os lançamentos participam da mesma transação.",
        proof:
          "A decisão de arquitetura ADR-0004 explica por que enviar os mesmos dados devolve a transação original e por que mudar o valor com a mesma chave gera um conflito HTTP 409.",
        note: "A demo executa o mesmo domínio com contas fictícias em memória. Recarregar a página reinicia os saldos.",
      },
      en: {
        summary:
          "A digital wallet service with a TypeScript ledger and PostgreSQL persistence.",
        challenge:
          "A transfer can succeed even if the client loses the response. The service must recognize a retry and protect the available balance when requests arrive at the same time.",
        decisions: [
          "Represent amounts in integer minor units",
          "Bind the idempotency key to the request contents",
          "Lock accounts in ID order before checking the balance",
        ],
        implementation:
          "Fastify validates the request and invokes the use case. In PostgreSQL, the key check and the entries are part of the same transaction.",
        proof:
          "Architecture decision ADR-0004 explains why resending identical data returns the original transaction and why changing the amount under the same key returns HTTP 409 Conflict.",
        note: "The demo runs the same domain code with fictional accounts in memory. Reloading the page resets their balances.",
      },
    },
    starwars: {
      title: "Star Wars API",
      category: "Backend",
      number: "002",
      tags: ["Python", "HTTPX", "Pydantic", "Google Cloud", "Pytest"],
      repo: "https://github.com/viniciuslks7/API-Starwars",
      evidence: {
        href: "https://github.com/viniciuslks7/API-Starwars/blob/main/tests/unit/test_cache_service.py",
        pt: "Ler os testes do cache", en: "Read the cache tests",
      },
      pt: {
        summary:
          "Serviço REST para pesquisar personagens, ordenar naves e consultar a cronologia dos filmes com dados da SWAPI.",
        challenge:
          "Montar uma busca ou um ranking pode exigir várias páginas da fonte. A escolha do prazo de cache afeta tanto o número de chamadas quanto a atualização dos resultados.",
        decisions: [
          "Usar a URL consultada como chave de cache",
          "Guardar filmes por 24 horas e os demais recursos por uma hora",
          "Manter o acesso à SWAPI em um cliente assíncrono com HTTPX",
        ],
        implementation:
          "O cliente procura a URL no cache antes da chamada HTTP. Ao buscar os dados na SWAPI, guarda a resposta em memória. Cada instância da aplicação mantém sua própria cópia.",
        proof:
          "Em test_cache_service.py, os testes cobrem a leitura de uma entrada válida, a expiração e a execução com o cache desativado.",
        note: "O README traz as instruções para executar a API e os testes localmente.",
      },
      en: {
        summary:
          "A REST service for searching characters, ranking starships and exploring film timelines with data from SWAPI.",
        challenge:
          "Building a search result or ranking can take several pages from the upstream API. The cache lifetime affects both the number of requests and how quickly a change becomes visible.",
        decisions: [
          "Use the upstream URL as the cache key",
          "Cache film data for 24 hours and other resources for one hour",
          "Keep SWAPI access in an asynchronous HTTPX client",
        ],
        implementation:
          "The client checks the cache before making an HTTP request. After a fetch, it stores the response in memory. Each application instance maintains its own copy.",
        proof:
          "In test_cache_service.py, the tests cover reading a valid entry, expiration and operation with caching disabled.",
        note: "The README explains how to run the API and the tests locally.",
      },
    },
    auxilium: {
      title: "Auxilium",
      category: "Mobile / Web",
      number: "003",
      repo: "https://github.com/viniciuslks7/Aulas-de-React",
      repoLabel: { pt: "Código do protótipo mobile", en: "Mobile prototype source" },
      demo: "https://viniciuslks7.github.io/auxilium-demo/",
      tags: ["ETEC 2022", "MigrateDev 2023–2025", "React Native / Expo"],
      pt: {
        summary:
          "Projeto de doações criado em equipe na ETEC em 2022 e desenvolvido depois pela equipe da MigrateDev.",
        challenge:
          "Quem oferece uma doação e quem pede ajuda precisam fornecer informações diferentes. A equipe organizou o cadastro a partir dessa escolha inicial.",
        decisions: [
          "Separar os percursos por perfil",
          "Dividir o cadastro em etapas",
          "Pedir nome, endereço, idade e ao menos uma categoria antes de avançar no cadastro de quem recebe",
        ],
        implementation:
          "De maio de 2023 a janeiro de 2025, atuei como cofundador e responsável técnico na MigrateDev. Minha contribuição incluiu a arquitetura da aplicação e a modelagem dos dados.",
        proof:
          "O repositório Aulas-de-React preserva as telas do protótipo em Expo. A Oracle Academy registra o 2º lugar da equipe Starshooting com o Auxilium no hackathon de robótica de 2022.",
        note: "A demo web é uma versão de portfólio em HTML, CSS e JavaScript. Usa itens fictícios e mantém os favoritos em memória até a página ser recarregada.",
      },
      en: {
        summary:
          "A team donation project started at ETEC in 2022 and later developed as a MigrateDev initiative.",
        challenge:
          "People offering donations and people requesting help need to supply different information. The team used that initial choice to structure registration.",
        decisions: [
          "Provide a separate path for each role",
          "Split registration into steps",
          "Require a name, address, age and at least one donation category before the recipient can continue",
        ],
        implementation:
          "From May 2023 to January 2025, I worked as a cofounder and technical lead at MigrateDev. My contribution included application architecture and data modeling.",
        proof:
          "The Aulas-de-React repository preserves the Expo prototype screens. Oracle Academy records team Starshooting’s second place with Auxilium at the 2022 robotics hackathon.",
        note: "The web demo is a separate HTML, CSS and JavaScript portfolio version. It uses fictional listings and keeps favorites in memory until the page reloads.",
      },
    },
    analytics: {
      title: "Analytics Dashboard",
      category: "Analytics",
      number: "004",
      tags: ["React", "TypeScript", "ECharts", "FastAPI", "PostgreSQL"],
      repo: "https://github.com/viniciuslks7/Analytics-Dashboard",
      evidence: {
        href: "https://github.com/viniciuslks7/Analytics-Dashboard/blob/main/frontend/src/components/Charts/DeliveryMetricsChart.tsx",
        pt: "Ler o componente do gráfico", en: "Read the chart component",
      },
      pt: {
        summary: "Painel para restaurantes acompanharem vendas e entregas. A API em FastAPI recebe os filtros e o frontend em React apresenta os resultados por bairro.",
        challenge: "Um bairro com poucos pedidos pode ter um tempo de entrega atípico. Ao combinar vários bairros, a média precisa refletir quantos pedidos cada um representa.",
        decisions: ["Consultar a média e a quantidade de vendas juntas", "Ponderar o tempo de cada bairro pela quantidade de pedidos", "Abrir o detalhamento somente para bairros individuais"],
        implementation: "A consulta traz até 50 bairros por volume de vendas. O gráfico destaca os dez primeiros. Para os demais, multiplica cada tempo médio pelo volume correspondente, soma os resultados e divide pelo total de pedidos do grupo.",
        proof: "Em DeliveryMetricsChart.tsx, acompanhe o cálculo de totalTime e totalQtd até a barra “Outros” e a identificação do grupo no detalhe do gráfico.",
        note: "O README descreve como executar o painel, a API e o PostgreSQL localmente.",
      },
      en: {
        summary: "A restaurant dashboard for tracking sales and deliveries. The FastAPI service receives the filters, and the React frontend displays the results by neighborhood.",
        challenge: "An area with few orders can have an unusual delivery time. When several neighborhoods are combined, the average needs to reflect how many orders each one represents.",
        decisions: ["Request both average time and sales count", "Weight each area’s delivery time by its order count", "Enable drill-down for individual neighborhoods only"],
        implementation: "The query returns up to 50 neighborhoods by sales volume. The chart shows the top ten individually. For the rest, it multiplies each mean by the corresponding volume, sums those values and divides by the group’s total orders.",
        proof: "In DeliveryMetricsChart.tsx, follow totalTime and totalQtd into the “Outros” bar and the tooltip identifying it as a grouped result.",
        note: "The README explains how to run the dashboard, API and PostgreSQL locally.",
      },
    },
    "santuario-retsu": {
      title: "Santuário Retsu",
      category: "3D",
      number: "005",
      tags: ["Three.js", "React Three Fiber", "TypeScript"],
      repo: "https://github.com/viniciuslks7/santuario-retsu",
      demo: "https://viniciuslks7.github.io/santuario-retsu/",
      evidence: [
        {
          href: "https://viniciuslks7.github.io/santuario-retsu/?eco=archive",
          pt: "Seguir a pista de Lia no arquivo", en: "Follow Lia’s clue in the archive",
        },
        {
          href: "https://github.com/viniciuslks7/santuario-retsu/blob/main/frontend/src/components/scene/DesertEnvironment.tsx",
          pt: "Código do deserto", en: "Desert scene code",
        },
        {
          href: "https://github.com/viniciuslks7/santuario-retsu/blob/main/docs/research.md",
          pt: "Direção artística", en: "Art direction",
        },
      ],
      pt: {
        summary: "Uma expedição de fantasia sobre memória, juramentos e o que um clã deixa para quem vem depois. As histórias estão espalhadas pelo deserto.",
        challenge: "Como contar a história de um lugar que a pessoa pode visitar em qualquer ordem? O primeiro convite é olhar em volta. Cada objeto dá uma razão para chegar mais perto.",
        decisions: [
          "Dar a cada uma das nove lâminas um herdeiro e uma história que se abre durante a inspeção",
          "Ligar o portal, o arquivo e o oásis pelas lembranças de Lia",
          "Manter as crônicas disponíveis para leitura mesmo quando o navegador não consegue desenhar a cena 3D",
        ],
        implementation: "A cena usa React Three Fiber e Three.js. O terreno é gerado em código. Pisos e escombros que se repetem compartilham geometria por meio de instâncias, reduzindo as chamadas de desenho.",
        proof: "No arquivo em ruínas, Lia procura uma receita da mãe. Leia as pistas e repare nas pequenas luas na margem de uma folha. A descoberta fica salva neste navegador.",
        note: "O som começa desligado. Nas configurações você pode mudar a luz, reduzir o movimento ou escolher o modo leve.",
      },
      en: {
        summary: "A fantasy expedition about memory, promises and what a clan leaves to the people who come after it. Its stories are scattered across the desert.",
        challenge: "How do you tell the story of a place people can explore in any order? The first invitation is to look around. Each object gives you a reason to come closer.",
        decisions: [
          "Give each of the nine blades an heir and a story you can open while inspecting it",
          "Connect the gate, archive and oasis through Lia’s memories",
          "Keep the chronicles readable even when the browser cannot render the 3D scene",
        ],
        implementation: "The scene uses React Three Fiber and Three.js. The terrain is generated in code. Repeated floor tiles and pieces of rubble share geometry through instancing to reduce draw calls.",
        proof: "In the ruined archive, Lia is looking for her mother’s recipe. Read the clues and look for the little moons in the margin of a page. Your discovery is saved in this browser.",
        note: "The expedition is in Portuguese. Sound starts muted. In settings you can change the light, reduce motion or switch to a lighter rendering mode.",
      },
    },
  };
  function applyLanguage() {
    document.documentElement.lang = language === "en" ? "en" : "pt-BR";
    $$("[data-i18n]").forEach((node) => {
      node.innerHTML = translate(node.dataset.i18n);
    });
    $$("[data-i18n-alt]").forEach((node) => {
      node.alt = translate(node.dataset.i18nAlt);
    });
    $$("[data-i18n-aria]").forEach((node) =>
      node.setAttribute("aria-label", translate(node.dataset.i18nAria)),
    );
    $$("[data-i18n-placeholder]").forEach(
      (node) => (node.placeholder = translate(node.dataset.i18nPlaceholder)),
    );
    $("#language").textContent = language === "en" ? "PT" : "EN";
    $("#language").lang = language === "en" ? "pt-BR" : "en";
    $("#language").setAttribute(
      "aria-label",
      t("Switch to English", "Mudar para português"),
    );
    $$("[data-badge-en]").forEach((node) => {
      node.textContent = language === "en" ? node.dataset.badgeEn : node.dataset.badgePt;
    });
    updateMenuLabel();
    $$(".badge-art-link[data-badge-open], [data-badge-slot]").forEach((link) => {
      const id = link.dataset.badgeSlot || link.dataset.badgeOpen;
      const badge = badgeData.find((item) => item.id === id);
      if (badge)
        link.setAttribute(
          "aria-label",
          `${badge.title}: ${t("abrir detalhes", "open details")}`,
        );
    });
    document.title = t(
      "Vinicius Oliveira — Desenvolvedor de software",
      "Vinicius Oliveira — Software developer",
    );
    $(".portrait-print img").alt = t(
      "Retrato de Vinicius Oliveira",
      "Portrait of Vinicius Oliveira",
    );
    updateProjectCount();
    updateMotion();
    renderKeelTransfer();
    renderAnalyticsDemo();
    renderFleetReviewResult();
    renderArchitecture(architectureIndex);
    updateCredentialCount();
    filterFormation();
    updateDragonStatus();
    if (activeBadge) renderBadge(activeBadge);
    if ($("#bonus-dialog").open) renderBonus(activeBonus);
    renderCommands();
    if (activeProject) renderProject(activeProject);
    renderResponse($("#endpoint").value, false);
  }
  let fleetReviewResult;
  function recordFleetEvent(movements, vehicle, type, timestamp) {
    if (type === "departure") {
      const movement = { id: movements.length + 1, vehicle, departedAt: timestamp, returnedAt: null };
      movements.push(movement);
      return movement.id;
    }
    const openTrip = movements.find(trip => trip.vehicle === vehicle && trip.returnedAt === null);
    if (!openTrip) return null;
    openTrip.returnedAt = timestamp;
    return openTrip.id;
  }
  function renderFleetReviewResult() {
    if (!fleetReviewResult) return;
    const { passed, count, trip } = fleetReviewResult;
    const result = $("#revisao-frota-resultado");
    result.dataset.result = passed ? "pass" : "fail";
    if (passed) {
      const departure = trip.departedAt.replace("T", " ");
      const arrival = trip.returnedAt.replace("T", " ");
      result.textContent = t(
        `Aceito · ${count} movimento para ${trip.vehicle}. Saída ${departure}. Retorno ${arrival}.`,
        `Passed · ${count} trip for ${trip.vehicle}. Departure ${departure}. Return ${arrival}.`,
      );
    } else {
      result.textContent = t("Reprovado. O registro final diverge do critério de aceite.",
        "Failed. The final record does not match the acceptance criteria.");
    }
  }
  const runFleetReview = $("#revisao-frota-executar");
  runFleetReview.hidden = false;
  runFleetReview.addEventListener("click", () => {
    const movements = [];
    const vehicle = "DEMO-01";
    const departure = "2026-05-12T23:58";
    const arrival = "2026-05-13T00:07";
    const departureId = recordFleetEvent(movements, vehicle, "departure", departure);
    const returnId = recordFleetEvent(movements, vehicle, "return", arrival);
    const trip = movements.find(movement => movement.id === departureId);
    const passed = movements.length === 1 && returnId === departureId &&
      trip?.vehicle === vehicle && trip.departedAt === departure && trip.returnedAt === arrival;
    fleetReviewResult = { passed, count: movements.length, trip };
    renderFleetReviewResult();
  });
  function showToast(message) {
    clearTimeout(toastTimer);
    $("#toast").textContent = message;
    $("#toast").classList.add("visible");
    toastTimer = setTimeout(
      () => $("#toast").classList.remove("visible"),
      3500,
    );
  }
  function updateMotion() {
    document.body.classList.toggle("motion-off", motionDisabled);
    document.documentElement.classList.toggle("motion-off", motionDisabled);
    document.body.classList.toggle("motion-allowed", !motionDisabled);
    $("#motion").setAttribute("aria-pressed", String(motionDisabled));
    $("#motion").setAttribute(
      "aria-label",
      prefersReduced.matches
        ? t("Movimento reduzido pelo sistema", "Motion reduced by your system")
        : motionDisabled
          ? t("Ativar animações", "Enable animations")
          : t("Pausar animações", "Pause animations"),
    );
    $("#motion").innerHTML =
      `<span aria-hidden="true">${motionDisabled ? "▷" : "Ⅱ"}</span>`;
    if (motionDisabled)
      $$(".reveal.pending").forEach((n) => n.classList.remove("pending"));
    syncDragonMotion();
  }
  $("#language").addEventListener("click", () => {
    language = language === "pt" ? "en" : "pt";
    storage.set("vo-language", language);
    applyLanguage();
  });
  $("#motion").addEventListener("click", () => {
    if (prefersReduced.matches && $("#dragon-full-motion").checked) {
      $("#dragon-full-motion").checked = false;
      syncDragonMotion();
      showToast(
        t("Demonstração de movimento pausada", "Motion demonstration paused"),
      );
      return;
    }
    if (prefersReduced.matches) {
      showToast(
        t(
          "Movimento reduzido respeita a preferência do seu sistema",
          "Reduced motion follows your system preference",
        ),
      );
      return;
    }
    motionDisabled = !motionDisabled;
    if (motionDisabled) $("#dragon-full-motion").checked = false;
    storage.set("vo-motion", motionDisabled ? "off" : "on");
    updateMotion();
    showToast(
      motionDisabled
        ? t("Animações pausadas", "Animations paused")
        : t("Animações ativadas", "Animations enabled"),
    );
  });
  prefersReduced.addEventListener("change", () => {
    motionDisabled =
      prefersReduced.matches || storage.get("vo-motion") === "off";
    updateMotion();
  });
  function updateMenuLabel() {
    $("#menu-toggle").setAttribute(
      "aria-label",
      $("#mobile-nav").hidden
        ? t("Abrir menu", "Open menu")
        : t("Fechar menu", "Close menu"),
    );
  }
  function closeMobile() {
    $("#mobile-nav").hidden = true;
    $("#menu-toggle").setAttribute("aria-expanded", "false");
    updateMenuLabel();
  }
  $("#menu-toggle").addEventListener("click", () => {
    const isOpen = !$("#mobile-nav").hidden;
    $("#mobile-nav").hidden = isOpen;
    $("#menu-toggle").setAttribute("aria-expanded", String(!isOpen));
    updateMenuLabel();
  });
  $$("#mobile-nav a").forEach((a) => a.addEventListener("click", closeMobile));
  $("#mobile-command-open").addEventListener("click", () => {
    $("#menu-toggle").focus({ preventScroll: true });
    openCommands();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.isComposing) return;
    const dialog = event.target.closest("dialog[open]");
    if (dialog) {
      event.preventDefault();
      closeDialog(dialog);
    } else if (!$("#mobile-nav").hidden) {
      closeMobile();
      $("#menu-toggle").focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (
      !$("#mobile-nav").hidden &&
      !event.target.closest(".site-header") &&
      !event.target.closest(".mobile-nav")
    )
      closeMobile();
  });
  function updateProjectCount() {
    const count = $$(".project-card").filter((n) => !n.hidden).length;
    $("#project-grid").dataset.visibleCount = String(count);
    $("#project-count").textContent =
      `0${count} ${t(count === 1 ? "PROJETO" : "PROJETOS", count === 1 ? "PROJECT" : "PROJECTS")}`;
  }
  $$(".filter").forEach((button) =>
    button.addEventListener("click", (event) => {
      activeFilter = button.dataset.filter;
      $$(".filter").forEach((n) => {
        n.classList.toggle("active", n === button);
        n.setAttribute("aria-pressed", String(n === button));
      });
      $$(".project-card").forEach((n) => {
        n.hidden =
          activeFilter !== "all" && n.dataset.category !== activeFilter;
        n.classList.remove("pending");
      });
      updateProjectCount();
      if (event.detail > 0 && activeFilter !== "all" && matchMedia("(max-width: 619px)").matches) {
        const action = $(".project-card:not([hidden]) .project-proof");
        if (action && action.getBoundingClientRect().bottom > window.innerHeight) {
          $(".project-toolbar").scrollIntoView({ block: "start", behavior: "instant" });
        }
      }
    }),
  );
  function openDialog(dialog) {
    if ($("#mobile-nav").contains(document.activeElement))
      $("#menu-toggle").focus();
    closeMobile();
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    document.body.classList.add("dialog-open");
    syncDragonMotion();
  }
  function closeDialog(dialog) {
    if (dialog.id === "project-dialog" && activeProject) dismissProjectCase();
    else dialog.close();
  }
  const analyticsOrders = $("#analytics-orders");
  const savedOrderCount = Number(storage.get("vo-analytics-orders"));
  if (Number.isInteger(savedOrderCount) && savedOrderCount >= 1 && savedOrderCount <= 100)
    analyticsOrders.value = savedOrderCount;
  function renderAnalyticsDemo() {
    const northOrders = 10;
    const southOrders = analyticsOrders.valueAsNumber;
    const northMinutes = 20;
    const southMinutes = 40;
    const totalOrders = northOrders + southOrders;
    const totalMinutes = northOrders * northMinutes + southOrders * southMinutes;
    const mean = totalMinutes / totalOrders;
    const duration = mean.toLocaleString(t("pt-BR", "en-US"), { maximumFractionDigits: 1 }) + " min";
    const ordersLabel = southOrders === 1 ? t("1 pedido", "1 order") : t(`${southOrders} pedidos`, `${southOrders} orders`);
    $("#analytics-south-count").textContent = ordersLabel;
    analyticsOrders.setAttribute("aria-valuetext", ordersLabel);
    $("#analytics-weighted").textContent = duration;
    $("#analytics-weighted-bar").style.width = `${mean / southMinutes * 100}%`;
    const equals = (totalMinutes * 10) % totalOrders === 0 ? "=" : "≈";
    $("#analytics-equation").textContent =
      `(${northOrders} × ${northMinutes} + ${southOrders} × ${southMinutes}) ÷ ${totalOrders} ${equals} ${duration}`;
  }
  const analyticsTrigger = $("#analytics-open");
  analyticsTrigger.hidden = false;
  analyticsTrigger.addEventListener("click", () => openDialog($("#analytics-demo")));
  analyticsOrders.addEventListener("input", renderAnalyticsDemo);
  analyticsOrders.addEventListener("change", () => storage.set("vo-analytics-orders", analyticsOrders.value));
  $("#analytics-equal").addEventListener("click", () => {
    analyticsOrders.value = "10";
    storage.set("vo-analytics-orders", analyticsOrders.value);
    renderAnalyticsDemo();
  });
  function revealLinkedProject() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.closest(".project-card[hidden]")) return;
    $('.filter[data-filter="all"]').click();
    target.scrollIntoView({ block: "start" });
  }
  window.addEventListener("hashchange", revealLinkedProject);
  $$("dialog").forEach((dialog) => {
    dialog.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;
      const focusable = $$(
        ":is(button,a[href],input,select,textarea,[tabindex]):not(:disabled,[tabindex='-1'])",
        dialog,
      ).filter((node) => node.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
    dialog.addEventListener("close", () => {
      if ($("dialog[open]")) return;
      document.body.style.overflow = "";
      document.body.classList.remove("dialog-open");
      syncDragonMotion();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (
          event.clientX < r.left ||
          event.clientX > r.right ||
          event.clientY < r.top ||
          event.clientY > r.bottom
        )
          closeDialog(dialog);
      }
    });
    $("[data-close]", dialog).addEventListener("click", () =>
      closeDialog(dialog),
    );
  });
  function renderProject(id) {
    const project = projectData[id];
    const data = project[language];
    const demoLabel = project.demoLabel?.[language] || t("Experimentar a demo", "Try the demo");
    const repoLabel = project.repoLabel?.[language] || t("Explorar no GitHub", "Explore on GitHub");
    const sources = Array.isArray(project.evidence) ? project.evidence : [project.evidence];
    const evidence = sources.filter(Boolean).map(source =>
      `<a class="text-button" href="${source.href}" target="_blank" rel="noopener noreferrer">${source[language]} ↗</a>`
    ).join("");
    $("#project-dialog-content").innerHTML =
      `<p class="chapter-kicker">CASE_${project.number} / ${project.category}</p><h2 id="project-dialog-title">${data.title ?? project.title}</h2><p class="dossier-subtitle">${data.summary}</p><ul class="tags">${project.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul><div class="dossier-grid"><div><h3>${t("01 / O DESAFIO", "01 / THE CHALLENGE")}</h3><p>${data.challenge}</p></div><div><h3>${t("02 / AS DECISÕES", "02 / THE DECISIONS")}</h3><ul>${data.decisions.map((item) => `<li>${item}</li>`).join("")}</ul></div><div><h3>${t("03 / A IMPLEMENTAÇÃO", "03 / THE IMPLEMENTATION")}</h3><p>${data.implementation}</p></div><div><h3>${t("04 / PARA CONFERIR", "04 / THE EVIDENCE")}</h3><p>${data.proof}</p><div class='dossier-evidence'>${evidence}</div></div></div><p class="dossier-footnote">${data.note}</p><div class="dialog-actions">${project.demo ? `<a class="button button-primary" href="${project.demo}" target="_blank" rel="noopener noreferrer">${demoLabel} ↗︎</a>` : ""}${project.repo ? `<a class="button button-light" href="${project.repo}" target="_blank" rel="noopener noreferrer">${repoLabel} ↗︎</a>` : `<a class="button button-primary" href="mailto:vinicius.oliveiratwt@gmail.com">${t("Conversar sobre o projeto", "Talk about the project")} ↗︎</a>`}</div>`;
  }
  const projectDialog = $("#project-dialog");
  const caseTriggers = new Map($$("[data-project-open]").map((link) => [link.dataset.projectOpen, link]));
  const canonicalPage = $('link[rel="canonical"]').href;
  function caseShareURL(id) {
    const url = new URL(location.protocol === "file:" ? canonicalPage : location.href);
    url.search = "";
    url.hash = "case-" + id;
    return url.href;
  }
  let caseReturnHash;

  function focusProjectCard(trigger) {
    if ($("dialog[open]")) return;
    trigger.focus({ preventScroll: true });
    const rect = trigger.getBoundingClientRect();
    if (rect.top < $(".site-header").getBoundingClientRect().bottom || rect.bottom > innerHeight) {
      trigger.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }
  function syncProjectRoute() {
    const id = location.hash.startsWith("#case-") ? location.hash.slice(6) : "";
    const trigger = caseTriggers.get(id);
    if (trigger) {
      if (activeProject === id && projectDialog.open) return;
      if (trigger.closest(".project-card").hidden) $('.filter[data-filter="all"]').click();
      const previous = $("dialog[open]");
      if (previous && previous !== projectDialog) previous.close();
      activeProject = id;
      caseReturnHash = history.state?.portfolioCase === id ? history.state.caseFrom : null;
      $("#project-share-status").textContent = "";
      $("#project-share-url").hidden = true;
      $("#project-share-url").value = caseShareURL(id);
      renderProject(id);
      if (!projectDialog.open) {
        trigger.focus({ preventScroll: true });
        openDialog(projectDialog);
      }
      projectDialog.scrollTop = 0;
      $("[data-close]", projectDialog).focus({ preventScroll: true });
    } else if (activeProject) {
      const previousTrigger = caseTriggers.get(activeProject);
      activeProject = undefined;
      projectDialog.close();
      // Browser Back should return to the triggering card. A different
      // explicit fragment, such as #contact, keeps its own scroll destination.
      if (location.hash === caseReturnHash) {
        focusProjectCard(previousTrigger);
        requestAnimationFrame(() => {
          if (location.hash === caseReturnHash) focusProjectCard(previousTrigger);
        });
      }
    }
  }
  function dismissProjectCase() {
    const id = activeProject;
    const trigger = caseTriggers.get(id);
    const from = caseReturnHash;
    activeProject = undefined;
    projectDialog.close();
    if (history.state?.portfolioCase === id) {
      // Only traverse an entry pushed by a case link in this document.
      window.addEventListener("popstate", () => requestAnimationFrame(() => {
        if (location.hash === from) focusProjectCard(trigger);
      }), { once: true });
      history.back();
    } else {
      const title = $("h3[id]", trigger.closest(".project-card"));
      history.replaceState(history.state, "", "#" + title.id);
    }
    focusProjectCard(trigger);
  }
  for (const [id, link] of caseTriggers) {
    if (location.protocol === "file:") link.href = caseShareURL(id);
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const hash = "#case-" + id;
      if (location.hash !== hash) {
        history.pushState({ ...history.state, portfolioCase: id, caseFrom: location.hash }, "", hash);
      }
      syncProjectRoute();
    });
  }
  projectDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog(projectDialog);
  });
  window.addEventListener("popstate", syncProjectRoute);
  window.addEventListener("hashchange", syncProjectRoute);
  $("#project-share").addEventListener("click", async () => {
    const id = activeProject;
    const field = $("#project-share-url");
    const status = $("#project-share-status");
    try {
      await navigator.clipboard.writeText(caseShareURL(id));
      if (activeProject !== id) return;
      field.hidden = true;
      status.textContent = t("Link copiado.", "Link copied.");
    } catch {
      if (activeProject !== id) return;
      field.hidden = false;
      field.focus();
      field.select();
      status.textContent = t("Copie o endereço selecionado.", "Copy the selected address.");
    }
  });
  $$("[data-open]").forEach((button) =>
    button.addEventListener("click", () => {
      if (button.dataset.open === "quick") openDialog($("#quick-dialog"));
      else if (button.dataset.open === "appearance") openDialog($("#appearance-dialog"));
      else openCommands();
    }),
  );
  let copyFeedbackTimer;
  $("#copy-email").addEventListener("click", async ({ currentTarget: button }) => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText("vinicius.oliveiratwt@gmail.com");
      button.classList.add("copied");
      const mark = button.querySelector("[aria-hidden]");
      mark.textContent = "✓";
      clearTimeout(copyFeedbackTimer);
      copyFeedbackTimer = setTimeout(() => {
        button.classList.remove("copied");
        mark.textContent = "▣";
      }, 2500);
      showToast(t("E-mail copiado!", "Email copied!"));
    } catch {
      showToast(
        t(
          "Não foi possível copiar. Use o link de e-mail acima.",
          "Could not copy. Use the email link above.",
        ),
      );
    }
  });
  function renderResponse(type, announce = true) {
    const mission = $("#sandbox-mission").value;
    const missionNames = {
      paper: t("Dojo de Papel", "Paper Dojo"),
      piribull: t("Protocolo Perebull", "Perebull Protocol"),
      wakanda: t("Arquivo WAKANDA", "WAKANDA Archive"),
    };
    const identity = {
      name: "Vinicius Oliveira",
      mode: "developer",
      runtime: "local-demo",
    };
    const results = {
      profile: {
        body: {
          ...identity,
          focus: "backend",
          toolkit: ["Python", "JavaScript", "TypeScript", "Node.js", "SQL"],
          github: "https://github.com/viniciuslks7",
          mission: missionNames[mission],
          fictionalMission: true,
        },
        explanation: t(
          "O perfil usa meu nome e repertório. A missão é um cenário fictício; esta resposta é montada no navegador.",
          "The profile uses my name and toolkit. The mission is fictional; this response is assembled in your browser.",
        ),
      },
      opportunities: {
        body: {
          ...identity,
          discussionTopics: [
            "backend",
            "integrations",
            "automation",
            "web_and_mobile_interfaces",
          ],
          contact: {
            email: "vinicius.oliveiratwt@gmail.com",
            github: "https://github.com/viniciuslks7",
          },
          mission: missionNames[mission],
          fictionalMission: true,
        },
        explanation: t(
          "Assuntos para uma conversa sobre projetos e oportunidades. Não informa vagas, agenda, horas disponíveis ou status profissional em tempo real.",
          "Topics for a conversation about projects and opportunities. It does not report vacancies, schedules, available hours, or real-time professional status.",
        ),
      },
      health: {
        body: {
          status: "ok",
          ...identity,
          mission: missionNames[mission],
          fictionalMission: true,
          message: t(
            "Pronto para explorar o próximo capítulo.",
            "Ready to explore the next chapter.",
          ),
        },
        explanation: t(
          "Um health check ilustrativo: simula uma resposta saudável, sem consultar um servidor real.",
          "An illustrative health check: it simulates a healthy response without querying a real server.",
        ),
      },
      ledger: {
        body: {
          ...identity,
          mission: missionNames[mission],
          fictionalMission: true,
          currency: "BRL",
          amountsAreFictional: true,
          entries: [
            {
              side: "DEBIT",
              account: t("Equipamentos do dojo", "Dojo equipment"),
              amountCents: 4000,
            },
            {
              side: "CREDIT",
              account: t("Fundo da missão", "Mission fund"),
              amountCents: 4000,
            },
          ],
          sumCents: 0,
          balanced: true,
        },
        explanation: t(
          "Missão fictícia, regra real de partidas dobradas: débito e crédito se equilibram. Os valores não representam dinheiro ou contas reais.",
          "Fictional mission, real double-entry rule: debit and credit balance. These amounts do not represent real money or accounts.",
        ),
      },
      retry: {
        body: {
          ...identity,
          mission: missionNames[mission],
          fictionalMission: true,
          idempotencyKey: "demo-001",
          transactionId: "tx-local-001",
          attempt: retryCount || 1,
          replayed: retryCount > 1,
          postedTransactions: 1,
        },
        explanation: t(
          "Execute novamente: a mesma chave retorna a mesma transação fictícia. A tentativa aumenta, o lançamento não.",
          "Run again: the same key returns the same fictional transaction. Attempts increase; postings do not.",
        ),
      },
    };
    const result = results[type] || results.profile;
    $("#response-output").textContent = JSON.stringify(result.body, null, 2);
    $("#response-status").textContent = "200 OK · LOCAL";
    $("#response-explanation").textContent = result.explanation;
    if (announce)
      $("#response-output").setAttribute(
        "aria-label",
        t(
          "Resposta JSON ilustrativa local",
          "Illustrative local JSON response",
        ),
      );
  }
  $("#sandbox-mission").addEventListener("change", () => {
    clearTimeout(requestTimer);
    retryCount = 0;
    $("#run-request").disabled = false;
    $("#run-request").textContent = t("Executar →", "Run →");
    renderResponse($("#endpoint").value);
  });
  $("#run-request").addEventListener("click", () => {
    const button = $("#run-request");
    button.disabled = true;
    button.textContent = t("Executando…", "Running…");
    $("#response-status").textContent = t(
      "PROCESSANDO LOCALMENTE…",
      "PROCESSING LOCALLY…",
    );
    clearTimeout(requestTimer);
    requestTimer = setTimeout(
      () => {
        if ($("#endpoint").value === "retry") retryCount++;
        renderResponse($("#endpoint").value);
        button.disabled = false;
        button.textContent = t("Executar →", "Run →");
      },
      motionDisabled ? 0 : 350,
    );
  });
  $("#endpoint").addEventListener("change", () => {
    clearTimeout(requestTimer);
    $("#run-request").disabled = false;
    $("#run-request").textContent = t("Executar →", "Run →");
    renderResponse($("#endpoint").value);
  });
  let commandIndex = 0;
  let filteredCommands = [];
  function commandItems() {
    return [
      {
        label: t("Início / Prólogo", "Home / Prologue"),
        hint: "00",
        hash: "#home",
      },
      {
        label: t("Projetos & laboratório", "Projects & playground"),
        hint: "01",
        hash: "#projects",
      },
      {
        label: t("História & experiência", "Story & experience"),
        hint: "02",
        hash: "#story",
      },
      {
        label: t("Como trabalho com IA", "How I work with AI"),
        keywords: "IA AI agentes agents AGENTS.md CLAUDE.md MCP skills orquestração orchestration harness engineering",
        hint: t("Experiência", "Experience"),
        hash: "#como-trabalho-com-ia",
      },
      { label: "GitHub / @viniciuslks7", hint: "↗︎", hash: "#github" },
      {
        label: t("Ferramentas & habilidades", "Tools & skills"),
        hint: "03",
        hash: "#skills",
      },
      {
        label: t("Cursos & credenciais", "Courses & credentials"),
        hint: "04",
        hash: "#credentials",
      },
      { label: t("Contato", "Contact"), hint: "05", hash: "#contact" },
      { label: t("Voo do dragão e badges", "Dragon flight and badges"), hint: "✷", hash: "#dragon" },
      { label: t("Aparência, temas e cores", "Appearance, themes and colors"), hint: "◐", action: "appearance-open" },
      {
        label: t("Visão rápida para recrutadores", "Recruiter quick view"),
        hint: "↗︎",
        action: "quick",
      },
      {
        label: t("Alternar idioma", "Switch language"),
        hint: "PT / EN",
        action: "language",
      },
      {
        label: motionDisabled
          ? t("Ativar animações", "Enable animations")
          : t("Pausar animações", "Pause animations"),
        hint: "Ⅱ",
        action: "motion",
      },
    ];
  }
  function commandWords(text) {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[\s/&·,–-]+/).filter(Boolean);
  }
  function renderCommands() {
    const search = $("#command-search");
    const terms = commandWords(search.value);
    const items = commandItems();
    if (terms.length) {
      for (const [id, project] of Object.entries(projectData)) {
        const matchedTag = project.tags.find(tag => commandWords(tag).some(word => terms.includes(word)));
        items.push({
          label: project[language].title ?? project.title,
          keywords: project.tags.join(" "),
          hint: matchedTag || t("Estudo", "Case study"),
          projectId: id,
        });
      }
    }
    filteredCommands = items.filter(item => {
      const words = commandWords(item.label + " " + (item.keywords || ""));
      return terms.every(term => words.some(word =>
        term.length > 2 ? word.includes(term) : word.startsWith(term)
      ));
    });
    commandIndex = Math.min(
      commandIndex,
      Math.max(0, filteredCommands.length - 1),
    );
    const options = filteredCommands
      .map(
        (item, index) =>
          `<button type="button" role="option" id="command-option-${index}" class="command-result" data-command="${index}" tabindex="-1"><span>${item.label}</span><small${item.projectId ? "" : ' aria-hidden="true"'}>${item.hint}</small></button>`,
      )
      .join("");
    $("#command-results").innerHTML =
      `<div id="command-options" role="listbox" aria-label="${t("Destinos e ações", "Destinations and actions")}" ${options ? "" : "hidden"}>${options}</div>` +
      (options
        ? ""
        : `<p role="status" class="command-hint">${t("Nenhum destino encontrado.", "No destinations found.")}</p>`);
    search.setAttribute("aria-expanded", String(Boolean(options)));
    selectCommand(commandIndex);
    $$("[data-command]").forEach((button) =>
      button.addEventListener("click", () =>
        executeCommand(Number(button.dataset.command)),
      ),
    );
  }
  function selectCommand(index) {
    commandIndex = index;
    const search = $("#command-search");
    const options = $$("#command-options [role='option']");
    options.forEach((option, i) => {
      option.setAttribute("aria-selected", String(i === index));
      option.classList.toggle("selected", i === index);
    });
    if (options[index])
      search.setAttribute("aria-activedescendant", options[index].id);
    else search.removeAttribute("aria-activedescendant");
  }
  function openCommands() {
    commandIndex = 0;
    $("#command-search").value = "";
    renderCommands();
    openDialog($("#command-dialog"));
    $("#command-search").focus();
  }
  function executeCommand(index) {
    const item = filteredCommands[index];
    if (!item) return;
    $("#command-dialog").close();
    if (item.projectId) {
      $(`[data-project-open="${item.projectId}"]`).click();
    } else if (item.hash) {
      location.hash = item.hash;
      const section = $(item.hash);
      const heading = $("h1,h2,h3", section);
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      } else {
        $("a[href]", section)?.focus({ preventScroll: true });
      }
      section.scrollIntoView({
        behavior: motionDisabled ? "instant" : "smooth",
        block: "start",
      });
    } else if (item.action === "quick") {
      openDialog($("#quick-dialog"));
    } else {
      $(`#${item.action}`).click();
    }
  }
  $("#command-open").addEventListener("click", openCommands);
  $("#command-search").addEventListener("input", () => {
    commandIndex = 0;
    renderCommands();
  });
  $("#command-search").addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!filteredCommands.length) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      selectCommand(
        (commandIndex + step + filteredCommands.length) % filteredCommands.length,
      );
      $("#command-option-" + commandIndex).scrollIntoView({ block: "nearest" });
    }
    if (event.key === "Enter") {
      event.preventDefault();
      executeCommand(commandIndex);
    }
  });
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      const open = $("dialog[open]");
      if (open) closeDialog(open);
      openCommands();
    }
  });
  // The two accounts and key stay fixed. Only the amount changes in the conflict example.
  const keelRequest = { key: "keel-50", amountCents: 5000 };
  const keelChangedAmountCents = 6000;
  const keelLedger = new Map();
  let keelNextId = 1;
  let keelAttempts = 0;
  let keelResult = "empty";
  function renderKeelTransfer() {
    const record = keelLedger.get(keelRequest.key);
    const format = new Intl.NumberFormat(language === "en" ? "en-US" : "pt-BR", {
      style: "currency", currency: "BRL",
    });
    const money = (cents) => format.format(cents / 100);
    const before = t("Saldo inicial", "Starting balance");
    const after = t("Após o envio", "After sending");
    const balances = { A: 10000, B: 0 };
    for (const entry of record?.entries ?? []) {
      balances[entry.account] += entry.direction === "DEBIT" ? -entry.amountCents : entry.amountCents;
    }
    $("#keel-balance-a").textContent = money(balances.A);
    $("#keel-balance-b").textContent = money(balances.B);
    $("#keel-preview-a").textContent = record
      ? before + " · " + money(10000)
      : after + " · " + money(balances.A - keelRequest.amountCents);
    $("#keel-preview-b").textContent = record
      ? before + " · " + money(0)
      : after + " · " + money(balances.B + keelRequest.amountCents);
    $("#keel-transaction-id").textContent = record?.id ?? "—";
    $("#keel-entry-count").textContent = String(record?.entries.length ?? 0);
    $("#keel-transfer").textContent = record
      ? t("Repetir a mesma transferência", "Retry the same transfer")
      : t("Transferir R$ 50", "Transfer R$50");
    $("#keel-conflict").hidden = !record;
    $("#keel-conflict").disabled = !record;
    let status = keelResult === "reset"
      ? t("Exemplo reiniciado. Extrato vazio.", "Example reset. Empty ledger.")
      : t("Nenhuma transferência enviada.", "No transfer sent yet.");
    if (keelResult === "posted") {
      status = t(`ID ${record.id} · R$ 50 transferidos`, `ID ${record.id} · R$50 transferred`);
    } else if (keelResult === "replayed") {
      status = t(`Mesmo ID ${record.id} · nenhum débito novo`, `Same ID ${record.id} · no new debit`);
    } else if (keelResult === "conflict") {
      status = t(
        "409 · Conflito. A chave keel-50 já registra R$ 50. O pedido de R$ 60 foi recusado. O extrato mantém os dois lançamentos.",
        "409 · Conflict. The key keel-50 already records R$50. The R$60 request was rejected. The ledger still has its original two entries.",
      );
    }
    $("#keel-outcome").textContent = status;
    $("#keel-attempt").textContent = keelAttempts > 1
      ? t(` Tentativa ${keelAttempts}.`, ` Attempt ${keelAttempts}.`)
      : "";
    $("#keel-status").dataset.result = record ? keelResult : "empty";
  }
  function submitKeelTransfer(amountCents, button) {
    const original = keelLedger.get(keelRequest.key);
    if (original) {
      keelResult = amountCents === original.amountCents ? "replayed" : "conflict";
    } else {
      keelLedger.set(keelRequest.key, {
        id: "TX-" + String(keelNextId++).padStart(4, "0"),
        amountCents,
        entries: [
          { account: "A", direction: "DEBIT", amountCents },
          { account: "B", direction: "CREDIT", amountCents },
        ],
      });
      keelResult = "posted";
    }
    keelAttempts++;
    renderKeelTransfer();
    stopTrace();
    renderArchitecture(1);
    if (matchMedia("(max-width: 760px)").matches) {
      const status = $("#keel-status").getBoundingClientRect();
      const header = $(".site-header").getBoundingClientRect();
      if (status.top < header.bottom || button.getBoundingClientRect().bottom > window.innerHeight) {
        $(".keel-actions").scrollIntoView({ block: "center", behavior: "instant" });
      }
    }
  }
  $("#keel-transfer").addEventListener("click", (event) => {
    submitKeelTransfer(keelRequest.amountCents, event.currentTarget);
  });
  $("#keel-conflict").addEventListener("click", (event) => {
    submitKeelTransfer(keelChangedAmountCents, event.currentTarget);
  });
  $("#keel-reset").addEventListener("click", () => {
    keelLedger.clear();
    keelAttempts = 0;
    keelResult = "reset";
    renderKeelTransfer();
    stopTrace();
    renderArchitecture(0);
  });

  // The four panels follow the latest request. Snippets summarize the original implementation.
  let architectureIndex = 0;
  let traceTimer;
  let traceRunning = false;
  const architectureData = [
    {
      file: "infrastructure / http",
      pt: {
        title: "A porta de entrada",
        body: "A rota POST /transfers recebe as duas contas e o valor em centavos. A chave vem no cabeçalho Idempotency-Key. Observe o valor do último pedido enviado com essa chave.",
      },
      en: {
        title: "The entry point",
        body: "POST /transfers receives the two accounts and the amount in integer cents. The key arrives in the Idempotency-Key header. Check the amount in the latest request sent with that key.",
      },
      code: 'POST /transfers\nIdempotency-Key: keel-50\n\nfromAccountId: accountA.id\ntoAccountId: accountB.id',
    },
    {
      file: "application / use-cases",
      pt: {
        title: "A chave já foi usada?",
        body: "O caso de uso procura a chave e compara as contas e o valor. Se tudo coincidir, devolve a transação original. Um valor diferente para a mesma chave gera um conflito antes de qualquer lançamento.",
      },
      en: {
        title: "Has this key been used?",
        body: "The use case looks up the key and compares the accounts and amount. An exact match returns the original transaction. A different amount for the same key causes a conflict before any entries are posted.",
      },
      code: "const original = await findReplayedTransaction(\n  transactions, idempotencyKey, expectedLegs\n);\nif (original) return original;",
    },
    {
      file: "domain / rules",
      pt: {
        title: "Um débito, um crédito",
        body: "O domínio representa R$ 50 como 5.000 centavos. Para o primeiro envio, cria uma transação com dois lançamentos de mesmo valor: débito na conta A e crédito na B. No reenvio, o caso de uso já retornou o resultado.",
      },
      en: {
        title: "One debit, one credit",
        body: "The domain represents R$50 as 5,000 integer cents. The first request creates one transaction with two equal entries: a debit for account A and a credit for B. On a retry, the use case has already returned the result.",
      },
      code: 'const legs = [\n  { accountId: accountA.id, direction: "DEBIT", amount },\n  { accountId: accountB.id, direction: "CREDIT", amount }\n];',
    },
    {
      file: "infrastructure / persistence",
      pt: {
        title: "O que fica gravado",
        body: "O serviço em PostgreSQL grava a chave e os lançamentos na mesma transação. A demo do Keel usa um adaptador em memória. Em ambos, a repetição encontra o registro anterior e os saldos ficam iguais.",
      },
      en: {
        title: "What gets stored",
        body: "On the server, PostgreSQL stores the key and entries in the same transaction. Keel’s browser demo uses an in-memory adapter. In both cases a retry finds the original record and the balances stay the same.",
      },
      code: "await transactions.save(transaction);\n\n// PostgreSQL: server\n// InMemoryUnitOfWork: browser demo",
    },
  ];
  function renderArchitecture(index) {
    architectureIndex = index;
    const layer = architectureData[index];
    $$("[data-architecture]").forEach((button) => {
      const selected = Number(button.dataset.architecture) === index;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
      if (selected) button.setAttribute("aria-describedby", "architecture-description keel-layer-result");
      else button.removeAttribute("aria-describedby");
    });
    $("#architecture-file").textContent = layer.file;
    $("#architecture-detail-title").textContent = layer[language].title;
    $("#architecture-description").textContent = layer[language].body;
    const receipt = keelLedger.get(keelRequest.key);
    const observations = [
      t("Envios com a chave keel-50: ", "Requests with key keel-50: ") + keelAttempts,
      receipt
        ? (keelResult === "conflict" ? t("409 · ID original preservado: ", "409 · Original ID retained: ")
            : keelResult === "replayed" ? t("ID recuperado: ", "Replayed ID: ") : t("ID criado: ", "New ID: ")) + receipt.id
        : t("A chave keel-50 está disponível.", "The key keel-50 is available."),
      receipt
        ? t("Conta A: −R$ 50 · Conta B: +R$ 50", "Account A: −R$50 · Account B: +R$50")
        : t("Aguardando o primeiro débito e crédito.", "Waiting for the first debit and credit."),
      t("Lançamentos desta transferência: ", "Entries for this transfer: ") + (receipt?.entries.length ?? 0),
    ];
    $("#keel-layer-result").textContent = observations[index];
    $("#architecture-code").textContent = index === 0
      ? layer.code + "\namountCents: " + (keelResult === "conflict" ? keelChangedAmountCents : keelRequest.amountCents)
      : layer.code;
    $("#architecture-code").setAttribute(
      "aria-label",
      t("Exemplo ilustrativo de código", "Illustrative code example"),
    );
  }
  function stopTrace() {
    clearTimeout(traceTimer);
    traceRunning = false;
    $("#trace-request").disabled = false;
    $("#trace-request").innerHTML =
      `<span data-i18n="traceRequest">${translate("traceRequest")}</span> →`;
    $(".architecture-lab").classList.remove("tracing");
  }
  $$("[data-architecture]").forEach((button) => {
    button.setAttribute("aria-controls", "keel-layer-detail");
    button.addEventListener("click", () => {
      stopTrace();
      renderArchitecture(Number(button.dataset.architecture));
    });
    button.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        stopTrace();
        const index =
          (Number(button.dataset.architecture) +
            (event.key === "ArrowRight" ? 1 : -1) +
            4) %
          4;
        renderArchitecture(index);
        $(`[data-architecture="${index}"]`).focus();
      }
    });
  });
  $("#trace-request").addEventListener("click", () => {
    stopTrace();
    traceRunning = true;
    $("#trace-request").disabled = true;
    $("#trace-request").textContent = t("Percorrendo as camadas…", "Following the layers…");
    $(".architecture-lab").classList.add("tracing");
    let step = 0;
    const advance = () => {
      renderArchitecture(step);
      if (step === 3) {
        stopTrace();
        showToast(
          t(
            "Percurso concluído na camada de persistência.",
            "Trace complete at the persistence layer.",
          ),
        );
        return;
      }
      step++;
      traceTimer = setTimeout(advance, motionDisabled ? 0 : 430);
    };
    advance();
  });

  // A single coordinated, native Web Animations timeline articulates the paper dragon.
  // Banner anchors never move; only the paper creature and non-interactive decoration do.
  const badgeData = JSON.parse($("#badge-catalog").textContent);
  const badgeMarkup = (value) => String(value).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
  const dragon = {
    travel: null,
    animations: [],
    raf: 0,
    state: "ready",
    userPaused: false,
    generation: 0,
    progress: 0,
    played: false,
    selected: $("#dragon-mission").value,
    duration: 14800,
    metrics: null,
    visible: false,
    cycle: 0,
    readPaused: false,
    variant: 0,
    launch: null,
    releasePose: null,
    landed: false,
    exited: false,
    lastDelivered: null,
    deliveryBeforeFlight: null,
  };
  let dragonGreetingTimer;
  let activeBadge;
  function dragonCanMove() {
    return !motionDisabled || $("#dragon-full-motion").checked;
  }
  function dragonMetrics() {
    const stage = $("#dragon-stage");
    const bounds = stage.getBoundingClientRect();
    const dock = $("#dragon-delivery").getBoundingClientRect();
    const stacked = matchMedia("(max-width: 700px)").matches;
    const flightWidth = stacked ? bounds.width : dock.left - bounds.left;
    const scale = Math.min(0.82, Math.max(0.22, (flightWidth - 15) / 1050));
    const y = stacked ? 40 : 54;
    const endX = flightWidth - 1050 * scale - 6;
    const destination = dragonSlot().querySelector("[data-slot-art]").getBoundingClientRect();
    const targetX = destination.left + destination.width / 2 - bounds.left;
    const targetY = destination.top + destination.height / 2 - bounds.top;
    // Fly along the cabinet on a wide page; descend over the correct column
    // on a stacked page. The cargo then covers the final distance to its pocket.
    const releaseX = stacked
      ? Math.max(-0.27 * flightWidth, Math.min(endX + 15, targetX - 590 * scale))
      : endX - 30 + 40 * (targetX - flightWidth) / Math.max(1, dock.width);
    const dockTop = dock.top - bounds.top;
    const releaseY = stacked
      ? Math.max(y + 22, Math.min(dockTop - 185 * scale - 60 + (targetY - dockTop) * 0.1, 108))
      : Math.max(y - 18, Math.min(112, targetY - 110 * scale - 16));
    return { width: stage.clientWidth, scale, y, endX, releaseX, releaseY,
      startX: -1000 * scale, exitX: stage.clientWidth + 50 };
  }
  function caravanTransform(x, y, m, bank = 0) {
    return `translate(${x}px,${y}px) scale(${m.scale}) translate(525px,135px) rotate(${bank}deg) translate(-525px,-135px)`;
  }
  function dragonBadge() {
    return (
      badgeData.find((badge) => badge.id === dragon.selected) || badgeData[0]
    );
  }
  function renderDragonMission() {
    const selected = dragonBadge();
    $("#dragon-mission").value = selected.id;
    const index = badgeData.indexOf(selected);
    const carried = [0, 1, 2, 3].map(
      (i) => badgeData[(index + i) % badgeData.length],
    );
    const anchors = [
      [330, 129],
      [484, 148],
      [721, 112],
      [919, 100],
    ];
    $("#dragon-cargo").innerHTML = carried
      .map((badge, i) => {
        const [x, y] = anchors[i];
        const ratio = 1050 / 1240;
        const left = 1050 - x * ratio - 54;
        const top = y * ratio + 46;
        return `<div class="cargo-hinge" data-cargo-segment="${[0, 1, 3, 5][i]}" style="left:${left}px;top:${top}px"><span class="cargo-anchor" aria-hidden="true"></span><span class="banner-rope" aria-hidden="true"></span><a class="dragon-badge-banner" data-badge-open="${badge.id}" href="${badgeMarkup(badge.url)}" target="_blank" rel="noopener noreferrer" aria-label="${badgeMarkup(badge.title)}: ${t("abrir detalhes", "open details")}"><span class="mail-packet"><i class="envelope-shell" aria-hidden="true"><i class="envelope-fold"></i></i><img src="${asset(`assets/badges/${badge.image}`)}" alt="" width="50" height="50"/></span><span class="sr-only">${badgeMarkup(badge.title)}</span></a></div>`;
      })
      .join("");
    const previous = $("[data-slot-destination]");
    if (previous) {
      previous.removeAttribute("data-slot-destination");
      clearFolderPose(previous);
    }
    const slot = dragonSlot();
    slot.setAttribute("data-slot-destination", "");
    // Scroll only the collection itself. Page position and keyboard focus stay with the reader.
    const grid = $("#dragon-delivery-content");
    const bounds = grid.getBoundingClientRect();
    const target = slot.getBoundingClientRect();
    if (target.bottom > bounds.bottom) grid.scrollTop += target.bottom - bounds.bottom;
    else if (target.top < bounds.top) grid.scrollTop -= bounds.top - target.top;
    updateDragonStatus();
  }
  function dragonSlot() {
    return document.querySelector(`[data-badge-slot="${dragon.selected}"]`);
  }
  function markDragonDelivery() {
    dragonSlot().dataset.deliveredBadge = dragon.selected;
    dragon.lastDelivered = dragon.selected;
    dragon.landed = true;
    $("#dragon-stage").dataset.landedCredential = dragon.selected;
  }
  function flightPhase(progress) {
    if (progress >= receivedAt) return "filed";
    if (progress >= releaseAt) return "released";
    return progress >= .44 ? "aiming" : "approaching";
  }
  function dragonStatusText() {
    if (!dragonCanMove() && dragon.state === "delivered")
      return t("Badge entregue sem movimento, conforme sua preferência.", "Badge delivered without motion, following your preference.");
    if (dragon.readPaused)
      return t("Voo pausado enquanto você consulta a coleção.", "Flight paused while you read the collection.");
    if (dragon.state === "delivered")
      return t("Badge na pasta. Abra a ficha para consultar os detalhes.", "Badge filed. Open its record for details.");
    if (dragon.state !== "walking")
      return t("Escolha uma badge. O guardião cuida do caminho.", "Choose a badge. The guardian takes care of the journey.");

    const phase = flightPhase(dragon.progress);
    let caption = t("O guardião se aproxima com o envelope.", "The guardian approaches with the envelope.");
    if (phase === "aiming")
      caption = t("O guardião baixa as garras sobre a pasta escolhida.", "The guardian lowers its claws toward the selected folder.");
    else if (phase === "released")
      caption = t("Envelope solto, a caminho da pasta.", "Envelope released and heading for its folder.");
    else if (phase === "filed")
      caption = t("Badge na pasta. O guardião se afasta.", "Badge filed. The guardian flies on.");
    return dragon.userPaused || !dragonCanMove()
      ? t("Voo pausado. ", "Flight paused. ") + caption
      : caption;
  }
  function dragonToggleText() {
    if (!dragonCanMove()) return t("Entregar sem voo", "Deliver without flight");
    if (dragon.state === "delivered") return t("Repetir voo", "Replay flight");
    if (dragon.state !== "walking") return t("Iniciar voo", "Start flight");
    if (dragon.userPaused) return t("Continuar voo", "Resume flight");
    return dragon.readPaused
      ? t("Pausa para leitura", "Paused for reading")
      : t("Pausar voo", "Pause flight");
  }
  function updateDragonStatus() {
    const moving =
      dragon.state === "walking" &&
      !dragon.userPaused &&
      dragonCanMove() &&
      !document.hidden &&
      dragon.visible &&
      !dragon.readPaused &&
      !document.body.classList.contains("dialog-open");
    $("#dragon-cargo").inert = moving;
    $("#dragon-cargo").setAttribute("aria-hidden", String(moving));
    $(".dragon-scene").classList.toggle("dragon-moving", moving);
    $("#dragon-toggle").textContent = dragonToggleText();
    $("#dragon-start").innerHTML =
      `<span>${t("Voar & entregar", "Fly & deliver")}</span> →`;
    const key = dragonStatusText();
    const scene = $(".dragon-scene");
    scene.dataset.dragonState = dragon.state;
    scene.dataset.dragonCycle = String(dragon.cycle);
    scene.dataset.dragonCredential = dragon.selected;
    const cycleNote = t(
      `VOO ${String(dragon.cycle || 1).padStart(2, "0")} · ${dragonBadge().title.replace(" - Training Badge", "")}`,
      `FLIGHT ${String(dragon.cycle || 1).padStart(2, "0")} · ${dragonBadge().title.replace(" - Training Badge", "")}`,
    );
    if ($("#dragon-cycle-note").textContent !== cycleNote)
      $("#dragon-cycle-note").textContent = cycleNote;
    if ($("#dragon-status").textContent !== key)
      $("#dragon-status").textContent = key;
  }
  function cancelDragonMotion() {
    dragon.generation++;
    cancelAnimationFrame(dragon.raf);
    dragon.raf = 0;
    dragon.animations.forEach((animation) => animation.cancel());
    dragon.animations = [];
    dragon.travel = null;
    dragon.launch = null;
    dragon.releasePose = null;
    const stage = $("#dragon-stage");
    delete stage.dataset.launchOrigin;
    delete stage.dataset.launchCredential;
    delete stage.dataset.landingContinuity;
    const target = $("[data-slot-destination]");
    if (target) clearFolderPose(target);
    $("#dragon-flight-layer").replaceChildren();
  }
  function applyRestPose() {
    const baseline =
      "M245 135L330 129L484 148L624 117L721 112L824 119L919 100L990 94";
    $("#dragon-spine-link").setAttribute("d", baseline);
    $("#dragon-spine-fill").setAttribute("d", baseline);
    dragon.metrics = dragonMetrics();
    $("#dragon-caravan").style.transform = caravanTransform(
      dragon.exited ? dragon.metrics.exitX : dragon.metrics.endX,
      dragon.metrics.y,
      dragon.metrics,
    );
  }
  function resetDragon() {
    cancelDragonMotion();
    dragon.state = "ready";
    dragon.exited = false;
    dragon.lastDelivered = null;
    delete $("#dragon-stage").dataset.landedCredential;
    $$("[data-delivered-badge]").forEach((slot) => slot.removeAttribute("data-delivered-badge"));
    dragon.userPaused = false;
    dragon.progress = 0;
    $("#dragon-scrub").value = "0";
    $("#dragon-progress").value = "0%";
    applyRestPose();
    renderDragonMission();
  }
  function addDragonAnimation(target, frames, options, start) {
    const animation = target.animate(frames, { fill: "both", ...options });
    animation.startTime = start;
    dragon.animations.push(animation);
    return animation;
  }
  const dragonAnchors = [
    [330, 129],
    [484, 148],
    [624, 117],
    [721, 112],
    [824, 119],
    [919, 100],
    [990, 94],
  ];
  // These cuts are inside the artwork's original overlaps. Give both
  // sides of each cut the same displacement so the skin cannot pull apart.
  const dragonSeams = [230, 404, 565, 673, 755, 863, 951, 1010, 1232];
  const waveCycle = 2750;
  const flightSamples = 240;
  const releaseAt = 0.55, receivedAt = 0.71;
  function dragonWave(x, time) {
    const length = 790, tau = Math.PI * 2;
    const position = (x - 230) / length;
    const phase = tau * (time / waveCycle - position) + dragon.variant * 0.6;
    // Keep the leading head steady and let the bends build toward the tail.
    const amplitude = 12 + 27 * position + 8 * position ** 2;
    const amplitudeSlope = 27 + 16 * position;
    const wave = Math.sin(phase) + 0.12 * Math.sin(2 * phase + 0.7);
    const derivative = Math.cos(phase) + 0.24 * Math.cos(2 * phase + 0.7);
    // The snout sights the pocket first. The neck follows and settles while
    // the rear of the body still carries the travelling wave.
    const p = time / dragon.duration;
    const lag = Math.max(0, position) * .09;
    const nearHead = Math.max(0, 1 - position * 1.38);
    const cue = smooth((p - .34 - lag) / .12) * (1 - smooth((p - .58 - lag) / .11));
    const brace = cue * nearHead;
    return {
      y: amplitude * wave * (1 - .89 * brace) + 35 * brace,
      angle: Math.atan((amplitudeSlope * wave - tau * amplitude * derivative) / length) * 180 / Math.PI
        * (1 - .89 * brace) - 18 * brace,
    };
  }

  function dragonRoute(m) {
    const { releaseX: dockX, releaseY: dockY } = m;
    const distance = dockX - m.startX;
    const lift = Math.min(42, 62 * m.scale);
    // The keys describe the guardian's centre and pitch. Cubic Hermite
    // interpolation shares the velocity on both sides of every key.
    const keys = [
      [0, m.startX, m.y + lift, -5],
      [0.22, m.startX + distance * 0.55, m.y - lift * 0.92, -6],
      [0.36, dockX - distance * 0.25, m.y - lift * 1.15, -2],
      [0.46, dockX - distance * 0.065, dockY - lift * .55, 10],
      [0.51, dockX - 2 * m.scale, dockY, 5],
      [releaseAt, dockX, dockY + m.scale, 3],
      [0.59, dockX, dockY, 2],
      [0.68, dockX - 9 * m.scale, dockY - lift * .46, -6],
      [0.79, dockX + distance * 0.14, dockY - lift * 1.12, -8],
      [1, m.exitX, m.y - lift, -2],
    ];
    return (progress) => {
      const i = keys.findIndex(([time], index) => index > 0 && progress <= time);
      const a = keys[i - 1], b = keys[i], before = keys[Math.max(0, i - 2)];
      const after = keys[Math.min(keys.length - 1, i + 1)];
      const span = b[0] - a[0], t = (progress - a[0]) / span;
      const t2 = t * t, t3 = t2 * t;
      const value = (axis) => {
        const v0 = (b[axis] - before[axis]) * span / (b[0] - before[0]);
        const v1 = (after[axis] - a[axis]) * span / (after[0] - a[0]);
        return (2*t3 - 3*t2 + 1)*a[axis] + (t3 - 2*t2 + t)*v0
          + (3*t2 - 2*t3)*b[axis] + (t3 - t2)*v1;
      };
      return { x: value(1), y: value(2), bank: value(3) };
    };
  }
  function flightFrames(sample, samples) {
    return Array.from({ length: samples + 1 }, (_, index) => {
      const progress = index / samples;
      return { transform: sample(progress * dragon.duration, progress), offset: progress };
    });
  }
  function updateDragonRibbon(time) {
    const points = [[245, 135], ...dragonAnchors].map(([x, y], index) => [
      x,
      y + dragonSectionPose(Math.max(0, index - 1), x, time).y,
    ]);
    let d = `M${points[0][0]} ${points[0][1].toFixed(2)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[Math.max(0, i - 1)],
        b = points[i],
        c = points[i + 1],
        e = points[Math.min(points.length - 1, i + 2)];
      d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(2)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(2)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(2)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(2)} ${c[0]} ${c[1].toFixed(2)}`;
    }
    $("#dragon-spine-link").setAttribute("d", d);
    $("#dragon-spine-fill").setAttribute("d", d);
  }
  function renderDragonFrame(time) {
    const previous = dragon.progress;
    dragon.progress = unit(time / dragon.duration);
    const percent = Math.round(dragon.progress * 100);
    if (percent !== Math.round(previous * 100)) {
      $("#dragon-scrub").value = String(percent);
      $("#dragon-progress").value = percent + "%";
    }
    applyDragonDelivery();
    updateDragonRibbon(time);
    if (flightPhase(previous) !== flightPhase(dragon.progress)) updateDragonStatus();
  }
  function dragonTick() {
    dragon.raf = 0;
    if (!dragon.travel) return;
    renderDragonFrame(dragon.travel.currentTime || 0);
    if (dragon.state === "walking" && dragon.travel.playState === "running")
      dragon.raf = requestAnimationFrame(dragonTick);
  }
  const unit = (n) => Math.min(1, Math.max(0, n));
  function smooth(n) {
    const t = unit(n);
    return t * t * (3 - 2 * t);
  }
  function poseTranslation(pose, turn = pose.angle) {
    return `translateY(${pose.y}px) rotate(${turn}deg)`;
  }
  function dragonSectionPose(index, x, time) {
    const left = dragonSeams[index];
    const right = dragonSeams[index + 1];
    const offset = dragonWave(left, time).y;
    const slope = (dragonWave(right, time).y - offset) / (right - left);
    return {
      y: offset + slope * (x - left),
      angle: Math.atan(slope) * 180 / Math.PI,
    };
  }
  function dragonSkinTransform(index, pivot, time) {
    const pose = dragonSectionPose(index, pivot, time);
    return `translateY(${pose.y}px) skewY(${pose.angle}deg)`;
  }

  function animateDragonSpine(track) {
    $$(".dragon-segment").forEach((segment, index) => {
      const [joint] = dragonAnchors[index];
      track(segment, time => dragonSkinTransform(index, joint, time));
    });
  }
  function animateDragonHead(track) {
    track($(".dragon-head"), time => {
      const neck = dragonWave(230, time);
      return poseTranslation(neck, neck.angle * 0.8);
    });
  }
  function animateDragonPaws(track) {
    $$(".dragon-limb").forEach(limb => {
      const fore = limb.dataset.leg.startsWith("fore");
      const far = limb.dataset.leg.endsWith("far");
      const jointX = parseFloat(limb.style.transformOrigin);
      const section = fore ? 0 : 4;
      const lag = (far ? 0.014 : 0) + (fore ? 0 : 0.055);
      track(limb, (time, progress) => {
        const joint = dragonSectionPose(section, jointX, time);
        const reach = smooth((progress - 0.39 - lag) / 0.095);
        const retract = smooth((progress - releaseAt - lag) / 0.105);
        const extension = reach * (1 - retract);
        const idle = 7 * Math.sin((time / waveCycle) * 2 * Math.PI - (far ? 1.6 : 0));
        const curl = (fore ? -37 : 33) + extension * (fore ? 38 : -15)
          + idle * (1 - extension);
        return poseTranslation(joint, curl + joint.angle);
      });
    });
  }
  function animateDragonTail(track) {
    track($(".dragon-tail"), time => dragonSkinTransform(dragonAnchors.length, dragonAnchors.at(-1)[0], time));
  }
  function animateDragonDetails(track) {
    const oscillate = (amplitude, lag) => time => {
      const phase = (time / waveCycle) * 2 * Math.PI - lag;
      return `rotate(${amplitude * Math.sin(phase)}deg)`;
    };
    [
      [".dragon-whisker", 8, 0.6],
      [".dragon-mane", 5, 0.85],
      [".dragon-beard", 7, 1.05],
      [".dragon-tail-tassel", 10, 1.55],
    ].forEach(([selector, amplitude, lag]) => track($(selector), oscillate(amplitude, lag), flightSamples / 2));
    $$(".dragon-fin").forEach((fin, index) => track(fin, oscillate(4, index * 0.6 + 0.8), flightSamples / 2));
  }
  function cargoTransform(section, route, time, progress) {
    const [joint] = dragonAnchors[section];
    const body = dragonSectionPose(section, joint, time);
    const bank = route(Math.max(0, progress - 0.014)).bank;
    const elapsed = Math.max(0, time - dragon.duration * releaseAt) / 1000;
    const recoil = 9 * Math.exp(-1.6 * elapsed) * Math.sin(5.9 * elapsed);
    const swing = -0.78 * bank - 0.40 * dragonWave(joint, time - 180).angle + recoil;
    return poseTranslation({ y: body.y * 1050 / 1240, angle: swing });
  }
  function animateDragonCargo(track, route) {
    $$(".cargo-hinge").forEach(hinge => {
      const section = Number(hinge.dataset.cargoSegment);
      track(hinge, (time, progress) => cargoTransform(section, route, time, progress));
    });
  }
  function clearFolderPose(slot) {
    for (const property of ["--flap-angle", "--pocket-dip", "--ink-impact"]) {
      slot.style.removeProperty(property);
    }
    delete slot.dataset.folderPhase;
  }
  function poseFolder(slot, progress) {
    const reception = unit((progress - receivedAt) / 0.11);
    const open = smooth((progress - 0.43) / 0.18) * (1 - smooth(reception));
    const tap = Math.sin(reception * Math.PI * 2) * (1 - reception) ** 3;
    const phase = progress < 0.43 ? "closed" : progress < receivedAt ? "open" : reception < 1 ? "settling" : "filed";
    if (slot.dataset.folderPhase === phase && (phase === "closed" || phase === "filed")) return;
    slot.dataset.folderPhase = phase;
    slot.style.setProperty("--flap-angle", (open * -72 + tap * 10).toFixed(2) + "deg");
    slot.style.setProperty("--pocket-dip", (tap * 5).toFixed(2) + "px");
    slot.style.setProperty("--ink-impact", Math.sin(Math.PI * unit(reception / 0.5)).toFixed(3));
  }
  function sampleDragonRelease(route, metrics) {
    const hinge = $(".cargo-hinge");
    const source = $(".mail-packet", hinge);
    const hingeStyle = getComputedStyle(hinge);
    const [pivotX, pivotY] = hingeStyle.transformOrigin.split(" ").map(parseFloat);
    const left = parseFloat(hingeStyle.left), top = parseFloat(hingeStyle.top);
    // Read the unanimated mount once, before the flight tracks are installed.
    const layer = $("#dragon-flight-layer").getBoundingClientRect();
    const art = source.getBoundingClientRect();
    const restTransform = getComputedStyle($("#dragon-caravan")).transform;
    const rest = new DOMMatrix(restTransform === "none" ? undefined : restTransform);
    const mount = rest.inverse().transformPoint(new DOMPoint(
      art.left + art.width / 2 - layer.left,
      art.top + art.height / 2 - layer.top,
    ));
    const section = Number(hinge.dataset.cargoSegment);
    const carriage = progress => {
      const pose = route(progress);
      const body = new DOMMatrix(caravanTransform(pose.x, pose.y, metrics, pose.bank));
      const tether = new DOMMatrix(cargoTransform(section, route, progress * dragon.duration, progress));
      return body.translate(left + pivotX, top + pivotY)
        .multiply(tether).translate(-pivotX, -pivotY);
    };
    const matrix = carriage(releaseAt);
    const packet = new DOMPoint(mount.x - left, mount.y - top);
    const center = matrix.transformPoint(packet);
    const sampleStep = 1 / flightSamples;
    const before = carriage(releaseAt - sampleStep).transformPoint(packet);
    const after = carriage(releaseAt + sampleStep).transformPoint(packet);
    const velocityScale = (receivedAt - releaseAt) / (2 * sampleStep);
    const width = source.offsetWidth * Math.hypot(matrix.a, matrix.b);
    const height = source.offsetHeight * Math.hypot(matrix.c, matrix.d);
    return {
      x: center.x, y: center.y, width, height,
      vx: (after.x - before.x) * velocityScale,
      vy: (after.y - before.y) * velocityScale,
      angle: Math.atan2(matrix.b, matrix.a) * 180 / Math.PI,
    };
  }
  function launchDragonCredential() {
    const source = $(".cargo-hinge .mail-packet");
    const layer = $("#dragon-flight-layer");
    const pose = dragon.releasePose;
    const card = source.cloneNode(true);
    card.classList.add("dragon-flight-card");
    card.setAttribute("aria-hidden", "true");
    card.style.width = pose.width + "px";
    card.style.height = pose.height + "px";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "courier-streaks");
    svg.setAttribute("aria-hidden", "true");
    const trail = document.createElementNS(svg.namespaceURI, "path");
    svg.append(trail);
    layer.replaceChildren(svg, card);
    dragon.launch = {
      ...pose, card, trail,
      target: $("[data-slot-art]", dragonSlot()),
    };
    const radians = pose.angle * Math.PI / 180;
    const boundsWidth = Math.abs(pose.width * Math.cos(radians)) + Math.abs(pose.height * Math.sin(radians));
    const boundsHeight = Math.abs(pose.width * Math.sin(radians)) + Math.abs(pose.height * Math.cos(radians));
    $("#dragon-stage").dataset.launchOrigin = JSON.stringify({
      x: pose.x - boundsWidth / 2, y: pose.y - boundsHeight / 2, width: boundsWidth,
    });
    $(".cargo-hinge").style.visibility = "hidden";
    $("#dragon-stage").dataset.launchCredential = dragon.selected;
  }
  function courierBezier(a, b, c, d, t) {
    const u = 1 - t;
    return u ** 3 * a + 3 * u ** 2 * t * b + 3 * u * t ** 2 * c + t ** 3 * d;
  }
  function courierPoint(f, target, bend, progress) {
    // Drop before crossing the face. Both curves share their horizontal
    // velocity at the low point. The envelope settles at the folder.
    const t = progress + 0.50 * progress ** 2 * (1 - progress);
    const dropEnd = 0.39;
    const crossSpeed = (target.x - f.x) * 1.2;
    if (t < dropEnd) {
      const q = t / dropEnd;
      return {
        x: courierBezier(f.x, f.x + f.vx * dropEnd / 3, bend.x - crossSpeed * dropEnd / 3, bend.x, q),
        y: courierBezier(f.y, f.y + f.vy * dropEnd / 3, bend.y, bend.y, q),
      };
    }
    const q = (t - dropEnd) / (1 - dropEnd);
    return {
      x: courierBezier(bend.x, bend.x + crossSpeed * (1 - dropEnd) / 3, target.x, target.x, q),
      y: courierBezier(bend.y, bend.y, target.y, target.y, q),
    };
  }
  function drawCourier(f, q) {
    const stage = $("#dragon-flight-layer").getBoundingClientRect();
    const target = f.target.getBoundingClientRect();
    const destination = {
      x: target.left + target.width / 2 - stage.left,
      y: target.top + target.height / 2 - stage.top,
    };
    const bend = {
      x: f.x + (destination.x - f.x) * 0.07,
      y: Math.min(stage.height - 48, Math.max(
        f.y + Math.max(56, f.width * 3),
        f.y + (destination.y - f.y) * 0.25,
      )),
    };
    const { x, y } = courierPoint(f, destination, bend, q);
    const t = smooth(q);
    const width = f.width + (target.width - f.width) * t;
    const height = f.height + (target.height - f.height) * t;
    const turn = Math.sin(Math.PI * t) * (28 - 55 * t);
    const rotation = f.angle * (1 - t) + turn;
    f.card.style.transform = `translate(${x - f.width / 2}px,${y - f.height / 2}px) rotate(${rotation}deg) scale(${width / f.width},${height / f.height})`;
    f.card.style.setProperty("--envelope-ink", String(1 - smooth((q - 0.76) / 0.22)));
    f.card.dataset.flightProgress = q.toFixed(3);

    // Three tapered strokes trace the letter's recent path, including when
    // the reader scrubs backwards. They have no independent animation clock.
    const marks = [-1, 0, 1].map((line) => {
      const end = Math.max(0, q - 0.027 - Math.abs(line) * 0.022);
      const start = Math.max(0, end - 0.13 + Math.abs(line) * 0.034);
      const samples = Array.from({ length: 7 }, (_, i) => {
        const p = courierPoint(f, destination, bend, start + (end - start) * i / 6);
        return [p.x, p.y + line * (2 + i * 0.6)];
      });
      const trace = samples.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`);
      const edge = samples.reverse().map(([px, py], i) => `${px.toFixed(1)},${(py + 1.65 * (1 - i / 6)).toFixed(1)}`);
      return "M" + [...trace, ...edge].join(" L") + "Z";
    });
    f.trail.setAttribute("d", marks.join(" "));
    f.trail.style.opacity = String(0.75 * smooth(q / 0.12) * (1 - smooth((q - 0.68) / 0.25)));
    return target;
  }
  function applyDragonDelivery() {
    const slot = dragonSlot();
    if (dragon.progress < receivedAt && dragon.landed) {
      dragon.landed = false;
      const before = dragon.deliveryBeforeFlight;
      if (!before.delivered) slot.removeAttribute("data-delivered-badge");
      dragon.lastDelivered = before.lastDelivered;
      if (before.lastDelivered) $("#dragon-stage").dataset.landedCredential = before.lastDelivered;
      else delete $("#dragon-stage").dataset.landedCredential;
      delete $("#dragon-stage").dataset.landingContinuity;
    }
    if (dragon.progress < releaseAt) {
      if (dragon.launch) $("#dragon-flight-layer").replaceChildren();
      dragon.launch = null;
      $(".cargo-hinge").style.visibility = "";
      poseFolder(slot, dragon.progress);
      return;
    }
    if (dragon.landed) {
      poseFolder(slot, dragon.progress);
      return;
    }
    if (!dragon.launch) launchDragonCredential();
    const f = dragon.launch;
    const q = unit((dragon.progress - releaseAt) / (receivedAt - releaseAt));
    const target = drawCourier(f, q);
    poseFolder(slot, dragon.progress);
    if (q < 1) return;

    const landed = f.card.getBoundingClientRect();
    $("#dragon-stage").dataset.landingContinuity = JSON.stringify({
      dx: landed.left - target.left, dy: landed.top - target.top,
      dw: landed.width - target.width, dh: landed.height - target.height,
    });
    markDragonDelivery();
    $("#dragon-flight-layer").replaceChildren();
    dragon.launch = null;
  }
  function finishDragon(token, { manual = false } = {}) {
    if (token !== dragon.generation) return;
    const loop = $("#dragon-loop").checked && dragonCanMove() && !manual;
    if (!dragon.landed) markDragonDelivery();
    cancelDragonMotion();
    if (loop) {
      dragon.selected =
        badgeData[
          (badgeData.findIndex((b) => b.id === dragon.selected) + 1) %
            badgeData.length
        ].id;
      startDragonJourney({ preserveDelivery: true });
      return;
    }
    dragon.state = "delivered";
    dragon.exited = true;
    dragon.progress = 1;
    dragon.userPaused = manual;
    applyRestPose();
    markDragonDelivery();
    $(".cargo-hinge").style.visibility = "hidden";
    $("#dragon-scrub").value = "100";
    $("#dragon-progress").value = "100%";
    updateDragonStatus();
  }
  function startDragonJourney({
    paused = false,
    preserveDelivery = false,
    continuation = false,
    progress = 0,
  } = {}) {
    cancelDragonMotion();
    dragon.played = true;
    dragon.state = "walking";
    dragon.exited = false;
    dragon.userPaused = paused;
    dragon.progress = progress;
    const percent = Math.round(progress * 100);
    $("#dragon-scrub").value = String(percent);
    $("#dragon-progress").value = percent + "%";
    if (!continuation) {
      dragon.cycle++;
      dragon.deliveryBeforeFlight = {
        delivered: dragonSlot().hasAttribute("data-delivered-badge"),
        lastDelivered: dragon.lastDelivered,
      };
    }
    dragon.variant = (dragon.cycle - 1) % 3;
    dragon.landed = false;
    dragon.readPaused =
      $("#dragon-delivery").contains(document.activeElement) ||
      ($("#dragon-delivery").matches(":hover") &&
        preserveDelivery &&
        Boolean($("[data-delivered-badge]")));
    renderDragonMission();
    dragon.metrics = dragonMetrics();
    if (!dragonCanMove() || !Element.prototype.animate) {
      dragon.state = "delivered";
      dragon.progress = 1;
      applyRestPose();
      markDragonDelivery();
      $(".cargo-hinge").style.visibility = "hidden";
      $("#dragon-scrub").value = "100";
      $("#dragon-progress").value = "100%";
      updateDragonStatus();
      return;
    }
    const metrics = dragon.metrics;
    const route = dragonRoute(metrics);
    const token = dragon.generation;
    const duration = dragon.duration;
    // The route is the clock. Each body track samples the same timeline,
    // and the folder and envelope render from the route's current frame.
    const start = document.timeline.currentTime - progress * duration;
    const track = (element, sample, samples = flightSamples) =>
      addDragonAnimation(element, flightFrames(sample, samples), { duration, easing: "linear" }, start);
    dragon.releasePose = sampleDragonRelease(route, metrics);
    dragon.travel = track($("#dragon-caravan"), (_time, progress) => {
      const pose = route(progress);
      return caravanTransform(pose.x, pose.y, metrics, pose.bank);
    });
    animateDragonSpine(track);
    animateDragonHead(track);
    animateDragonPaws(track);
    animateDragonTail(track);
    animateDragonDetails(track);
    animateDragonCargo(track, route);
    renderDragonFrame(progress * duration);
    dragon.travel.onfinish = () => finishDragon(token);
    syncDragonMotion();
  }
  function syncDragonMotion() {
    const scene = $(".dragon-scene");
    const blocked =
      !dragonCanMove() ||
      document.hidden ||
      !dragon.visible ||
      dragon.readPaused ||
      document.body.classList.contains("dialog-open");
    if (dragon.state === "walking") {
      if (blocked || dragon.userPaused) {
        cancelAnimationFrame(dragon.raf);
        dragon.raf = 0;
      }
      dragon.animations.forEach((animation) => {
        if (blocked || dragon.userPaused) animation.pause();
        else animation.play();
      });
      if (!blocked && !dragon.userPaused && !dragon.raf) dragonTick();
    }
    updateDragonStatus();
    if (!blocked && !dragon.played && !motionDisabled) {
      startDragonJourney();
    }
  }
  function greetDragon() {
    clearTimeout(dragonGreetingTimer);
    $("#dragon-speech").hidden = false;
    $("#dragon-speech").textContent = t(
      "Escolha uma credencial. Vou buscá-la nas margens.",
      "Choose a credential. I will fetch it from the margins.",
    );
    dragonGreetingTimer = setTimeout(
      () => ($("#dragon-speech").hidden = true),
      3800,
    );
  }
  const dragonDetailViews = {
    head: "0 0 310 315",
    body: "232 22 390 305",
    tail: "930 4 310 235",
    whole: "0 0 1240 340",
  };
  function selectDragonDetail(view) {
    $("#dragon-art-viewport svg").setAttribute(
      "viewBox",
      dragonDetailViews[view],
    );
    $$("[data-dragon-view]").forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.dragonView === view),
      ),
    );
    $("#dragon-art-viewport").dataset.view = view;
  }
  $("#dragon-inspect").addEventListener("click", () => {
    // Clone geometry, not animated state. Prefix all paint servers to preserve unique document IDs.
    const artwork = $(".paper-dragon").cloneNode(true);
    artwork.removeAttribute("class");
    artwork.setAttribute("class", "dragon-inspection-art");
    artwork.setAttribute("aria-labelledby", "detail-dragon-art-title");
    $$("#dragon-spine-link,#dragon-spine-fill", artwork).forEach((node) =>
      node.setAttribute(
        "d",
        "M245 135L330 129L484 148L624 117L721 112L824 119L919 100L990 94",
      ),
    );
    $$("[id]", artwork).forEach((node) => (node.id = `detail-${node.id}`));
    $$("*", artwork).forEach((node) => {
      node.removeAttribute("class");
      node.removeAttribute("data-segment");
      node.removeAttribute("data-leg");
      for (const attribute of [...node.attributes]) {
        if (attribute.value.includes("url(#"))
          node.setAttribute(
            attribute.name,
            attribute.value.replaceAll("url(#", "url(#detail-"),
          );
      }
    });
    $("#dragon-art-viewport").replaceChildren(artwork);
    selectDragonDetail("head");
    openDialog($("#dragon-inspect-dialog"));
  });
  $$("[data-dragon-view]").forEach((button) =>
    button.addEventListener("click", () =>
      selectDragonDetail(button.dataset.dragonView),
    ),
  );
  function revealDragonFlight() {
    if (!dragonCanMove()) return;
    const frame = matchMedia("(max-width: 700px)").matches
      ? $(".dragon-scene-heading") : $("#dragon-stage");
    // Settle the scene before the reader can point at a badge to pause the flight.
    frame.scrollIntoView({ block: "start", behavior: "instant" });
  }
  $("#dragon-start").addEventListener("click", () => {
    revealDragonFlight();
    startDragonJourney();
  });
  $("#dragon-toggle").addEventListener("click", () => {
    if (!dragonCanMove()) {
      startDragonJourney();
      return;
    }
    if (dragon.state !== "walking") {
      startDragonJourney();
      return;
    }
    dragon.userPaused = !dragon.userPaused;
    syncDragonMotion();
  });
  $("#dragon-reset").addEventListener("click", () => {
    resetDragon();
    if (dragonCanMove()) {
      revealDragonFlight();
      startDragonJourney();
    }
  });
  $("#dragon-greet").addEventListener("click", greetDragon);
  $("#dragon-mission").addEventListener("change", () => {
    dragon.selected = $("#dragon-mission").value;
    revealDragonFlight();
    startDragonJourney({ paused: dragon.userPaused });
  });
  $("#dragon-scrub").addEventListener("input", () => {
    if (!dragonCanMove()) {
      startDragonJourney();
      return;
    }
    const percent = Number($("#dragon-scrub").value);
    if (!dragon.travel) startDragonJourney({ paused: true });
    dragon.userPaused = true;
    dragon.animations.forEach((animation) => {
      animation.pause();
      animation.currentTime = (percent / 100) * dragon.duration;
    });
    renderDragonFrame((percent / 100) * dragon.duration);
    $("#dragon-progress").value = percent + "%";
    if (percent >= 100) finishDragon(dragon.generation, { manual: true });
    else {
      dragon.state = "walking";
      updateDragonStatus();
    }
  });
  $("#dragon-cargo").addEventListener("click", (event) => {
    const link = event.target.closest("[data-badge-open]");
    if (
      !link ||
      $("#dragon-cargo").inert ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    openBadge(link.dataset.badgeOpen);
  });
  $("#dragon-full-motion").addEventListener("change", () => {
    if ($("#dragon-full-motion").checked) {
      revealDragonFlight();
      startDragonJourney();
    } else syncDragonMotion();
  });
  renderDragonMission();
  applyRestPose();
  let dragonWidth = $("#dragon-stage").clientWidth;
  window.addEventListener("resize", () => {
    const width = $("#dragon-stage").clientWidth;
    if (Math.abs(width - dragonWidth) < 2) return;
    dragonWidth = width;
    if (dragon.state === "walking") {
      startDragonJourney({
        paused: dragon.userPaused,
        preserveDelivery: true,
        continuation: true,
        progress: dragon.progress,
      });
    } else applyRestPose();
  });
  $("#dragon-loop").addEventListener("change", () => {
    if (
      $("#dragon-loop").checked &&
      dragonCanMove() &&
      dragon.state === "delivered"
    ) {
      if (dragon.lastDelivered === dragon.selected)
        dragon.selected =
          badgeData[
            (badgeData.findIndex((b) => b.id === dragon.selected) + 1) %
              badgeData.length
          ].id;
      revealDragonFlight();
      startDragonJourney({ preserveDelivery: true });
    }
    updateDragonStatus();
  });
  const dock = $("#dragon-delivery");
  dock.addEventListener("mouseenter", () => {
    dragon.readPaused = true;
    syncDragonMotion();
  });
  dock.addEventListener("mouseleave", () => {
    dragon.readPaused = dock.contains(document.activeElement);
    syncDragonMotion();
  });
  dock.addEventListener("focusin", () => {
    dragon.readPaused = true;
    syncDragonMotion();
  });
  dock.addEventListener("focusout", () =>
    requestAnimationFrame(() => {
      dragon.readPaused =
        dock.contains(document.activeElement) || dock.matches(":hover");
      syncDragonMotion();
    }),
  );

  function renderBadge(id) {
    const badge = badgeData.find((item) => item.id === id);
    if (!badge) return;
    const status = badge.inactive
      ? (badge.inactiveSince ? t(`Inativa desde ${badge.inactiveSince}`, `Inactive since ${badge.inactiveSince}`) : t("Inativa", "Inactive"))
      : badge.statusPt
        ? t(badge.statusPt, badge.statusEn)
        : t(
            "Registro público verificado no emissor",
            "Public issuer record verified",
          );

    $("#badge-dialog-content").innerHTML =
      `<p class="chapter-kicker">${badgeMarkup(badge.issuer)}</p><div class="badge-dossier"><img src="${asset(`assets/badges/${badge.image}`)}" alt="${badgeMarkup(badge.title)}" width="240" height="240"/><div><span class="credential-type">${badgeMarkup(t(...badge.typeLabel))}</span><h2 id="badge-dialog-title">${badgeMarkup(badge.title)}</h2><p>${badgeMarkup(badge[language])}</p><dl class="badge-record-facts"><div><dt>${t("EMISSÃO", "ISSUED")}</dt><dd>${badgeMarkup(badge.issued || t("Data não confirmada", "Date unconfirmed"))}</dd></div><div><dt>${t("STATUS", "STATUS")}</dt><dd>${badgeMarkup(status)}</dd></div></dl><h3 class="badge-detail-kicker">${t("CRITÉRIO DO EMISSOR", "ISSUER CRITERION")}</h3><p>${badgeMarkup(t(badge.criteriaPt, badge.criteriaEn))}</p><h3 class="badge-detail-kicker">${t("TEMAS DA CREDENCIAL", "CREDENTIAL TOPICS")}</h3><ul class="tags">${(badge.skills || []).map((skill) => `<li>${badgeMarkup(skill)}</li>`).join("")}</ul><div class="dialog-actions"><a class="button button-primary" href="${badgeMarkup(badge.url)}" target="_blank" rel="noopener noreferrer">${t("Verificar badge", "Verify badge")} ↗︎</a><button type="button" class="button button-light" data-deliver-badge="${badge.id}">${t("Trazer esta badge", "Deliver this badge")}</button></div><p class="badge-dossier-note">${t("Arte original. Consulte o emissor para todos os detalhes e a situação atual.", "Original artwork. Check the issuer for full details and current status.")}</p></div></div>`;
  }
  $("#badge-dialog").addEventListener("click", (event) => {
    const action = event.target.closest("[data-deliver-badge]");
    if (!action) return;
    closeDialog($("#badge-dialog"));
    dragon.selected = action.dataset.deliverBadge;
    $("#dragon-start").focus({ preventScroll: true });
    $("#dragon-stage").scrollIntoView({ block: "start", behavior: "instant" });
    startDragonJourney();
  });
  function openBadge(id) {
    activeBadge = id;
    renderBadge(id);
    $(".dragon-scene").classList.add("badge-selected");
    openDialog($("#badge-dialog"));
  }
  $$(".badge-art-link, [data-badge-slot]").forEach((link) => {
    const src = $("img", link).getAttribute("src");
    const badge = badgeData.find(
      (item) => item.id === (link.dataset.badgeSlot || link.dataset.badgeOpen) || src.endsWith(item.image),
    );
    if (!badge) return;
    if (!link.dataset.badgeSlot) link.dataset.badgeOpen = badge.id;
    link.removeAttribute("aria-hidden");
    link.removeAttribute("tabindex");
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      openBadge(badge.id);
    });
  });
  $("#badge-dialog").addEventListener("close", () => {
    activeBadge = undefined;
    $(".dragon-scene").classList.remove("badge-selected");
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        dragon.visible =
          entry.isIntersecting &&
          entry.intersectionRect.height >=
            Math.min(90, entry.boundingClientRect.height * 0.25);
        $(".dragon-scene").classList.toggle("loop-offscreen", !dragon.visible);
        syncDragonMotion();
      },
      { threshold: [0, 0.1, 0.25, 0.5, 1] },
    ).observe($("#dragon-stage"));
  } else {
    const check = () => {
      const r = $("#dragon-stage").getBoundingClientRect();
      dragon.visible = r.top < innerHeight - 90 && r.bottom > 90;
      syncDragonMotion();
    };
    window.addEventListener("scroll", check, { passive: true });
    check();
  }
  document.addEventListener("visibilitychange", syncDragonMotion);

  function updateCredentialCount() {
    const count = $$(".badge-card").filter((card) => !card.hidden).length;
    $("#credential-count").textContent =
      `${count} ${t("CREDENCIAIS", "CREDENTIALS")}`;
  }
  $$("[data-credential-filter]").forEach((button) =>
    button.addEventListener("click", () => {
      const category = button.dataset.credentialFilter;
      $$("[data-credential-filter]").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
        item.classList.toggle("active", item === button);
      });
      $$(".badge-card").forEach(
        (card) =>
          (card.hidden =
            category !== "all" && card.dataset.credentialCategory !== category),
      );
      $$(".badge-history-group").forEach((group) => {
        group.hidden = !$(".badge-card:not([hidden])", group);
      });
      updateCredentialCount();
    }),
  );
  let formationExpanded = false;
  function filterFormation() {
    const search = $("#formation-search")
      .value.trim()
      .toLocaleLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    const kind = $("#formation-type").value;
    const terms = search.split(/\s+/).filter(Boolean);
    let matched = 0;
    let shown = 0;
    $$(".formation-record").forEach((record) => {
      const text = record.textContent
        .toLocaleLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      const matches =
        terms.every((term) => text.includes(term)) &&
        (kind === "all" || record.dataset.recordKind === kind);
      if (matches) matched++;
      const visible =
        matches &&
        (formationExpanded || search || kind !== "all" || shown < 12);
      record.hidden = !visible;
      if (visible) shown++;
    });
    $("#formation-count").textContent =
      `${shown} / ${matched} ${t("REGISTROS", "RECORDS")}`;
    $("#formation-empty").hidden = matched > 0;
    $("#formation-more").hidden =
      Boolean(search) || kind !== "all" || matched <= 12;
    $("#formation-more").textContent = formationExpanded
      ? t("Mostrar menos registros −", "Show fewer records −")
      : translate("formationMore");
  }
  $("#formation-search").addEventListener("input", filterFormation);
  $("#formation-type").addEventListener("change", filterFormation);
  $("#formation-more").addEventListener("click", () => {
    formationExpanded = !formationExpanded;
    filterFormation();
  });
  // Margin annotations, old key sequences, and two owner-requested inside jokes.
  let activeBonus = "hunter";
  let caughtBugs = new Set();
  let marginCount = 0;
  let secretLetters = "";
  let secretKeys = [];
  const konami = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ];
  function renderBonus(type) {
    activeBonus = type;
    $$("[data-bonus]").forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.bonus === type),
      ),
    );
    if (type === "hunter") {
      $("#bonus-panel").innerHTML =
        `<p class="small-label">LOCAL BONUS / BUG HUNT</p><h3>${t("Caçador de bugs por profissão.<br>De monstros, por paixão.", "Bug hunter by profession.<br>Monster hunter by passion.")}</h3><p>${t("Três bugs escaparam para as margens. Encontre todos para fechar este capítulo.", "Three bugs escaped into the margins. Find them all to close this chapter.")}</p><div class="bug-arena">${[0, 1, 2].map((i) => `<button class="bug-target ${caughtBugs.has(i) ? "caught" : ""}" data-catch-bug="${i}" aria-label="${t("Capturar bug", "Catch bug")} ${i + 1}" ${caughtBugs.has(i) ? "disabled" : ""}><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M19 25l-11-8m11 20L7 40m17 6-8 10m25-31 11-8m-11 20 12 3m-17 6 8 10M26 17l-6-9m14 9 6-9" fill="none" stroke="currentColor" stroke-width="3"/><path d="M19 26l11-8 11 8v17l-11 8-11-8z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M30 20v29M20 33h20" stroke="currentColor" stroke-width="2"/></svg><span>bug_0${i + 1}</span></button>`).join("")}</div><div class="bug-game-footer"><span id="bug-count" aria-live="polite">${caughtBugs.size} / 3 ${t("CAPTURADOS", "CAUGHT")}</span><button class="text-button" id="reset-bugs">${t("Recomeçar a caçada", "Restart the hunt")} ↺</button></div><p class="hunt-complete" id="hunt-complete" ${caughtBugs.size === 3 ? "" : "hidden"}>${t("CAÇADA CONCLUÍDA. BUGS CAPTURADOS.", "HUNT COMPLETE. BUGS CAUGHT.")}</p>`;
      $$("[data-catch-bug]").forEach((button) =>
        button.addEventListener("click", () => {
          caughtBugs.add(Number(button.dataset.catchBug));
          button.classList.add("caught");
          button.disabled = true;
          $("#bug-count").textContent =
            `${caughtBugs.size} / 3 ${t("CAPTURADOS", "CAUGHT")}`;
          if (caughtBugs.size === 3) {
            $("#hunt-complete").hidden = false;
            $("#reset-bugs").focus();
          } else {
            $$("[data-catch-bug]")
              .find((item) => !item.disabled)
              ?.focus();
          }
        }),
      );
      $("#reset-bugs").addEventListener("click", () => {
        caughtBugs = new Set();
        renderBonus("hunter");
        $("[data-catch-bug]").focus();
      });
    } else if (type === "wakanda") {
      $("#bonus-panel").innerHTML =
        `<p class="small-label">SECRET_002 / WAKANDA</p><div class="wakanda-art" aria-hidden="true"><span>W</span><i></i><i></i><i></i></div><h3>WAKANDA!</h3><p>${t("Até o backend tem seu vibranium: testes, contratos e boas decisões de arquitetura.", "Even a backend has its vibranium: tests, contracts, and sound architecture decisions.")}</p><span class="bonus-stamp">${t("PAINEL DESBLOQUEADO", "PANEL UNLOCKED")}</span>`;
    } else {
      $("#bonus-panel").innerHTML =
        `<p class="small-label">SECRET_003 / PIRIBULL</p><div class="piribull-art" aria-hidden="true">PIRI<br>BULL<span>!</span></div><h3>Piribull. Perebull.</h3><p>${t("Se você entendeu a referência, este painel é seu. Algumas piadas não precisam de documentação.", "If you got the reference, this panel is yours. Some jokes do not need documentation.")}</p><span class="bonus-stamp">${t("ENCONTRADO NAS MARGENS", "FOUND IN THE MARGINS")}</span>`;
    }
  }
  function openBonus(type) {
    if ($("dialog[open]")) return;
    renderBonus(type);
    openDialog($("#bonus-dialog"));
  }
  $$("[data-bonus]").forEach((button) =>
    button.addEventListener("click", () => renderBonus(button.dataset.bonus)),
  );
  $("#secret-ink").addEventListener("click", () => {
    marginCount++;
    if (marginCount % 3 === 0) openBonus("hunter");
    else
      showToast(
        marginCount % 3 === 1
          ? t("Uma anotação curiosa…", "A curious annotation…")
          : t("Tem mais coisa nesta margem.", "There is more in this margin."),
      );
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.repeat ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.target.closest('input,textarea,select,[contenteditable="true"]') ||
      $("dialog[open]")
    )
      return;
    secretKeys.push(
      event.key.length === 1 ? event.key.toLowerCase() : event.key,
    );
    secretKeys = secretKeys.slice(-10);
    if (secretKeys.join("|") === konami.join("|")) {
      secretKeys = [];
      openBonus("hunter");
      return;
    }
    if (event.key.length === 1) {
      secretLetters = (secretLetters + event.key.toLowerCase()).slice(-12);
      if (secretLetters.endsWith("wakanda")) {
        secretLetters = "";
        openBonus("wakanda");
      } else if (
        secretLetters.endsWith("piribull") ||
        secretLetters.endsWith("perebull")
      ) {
        secretLetters = "";
        openBonus("piribull");
      }
    }
  });

  // Reader controls change pages without scroll hijacking; Back/Forward still use real anchors.
  const chapters = $$("main > section[id]");
  const chapterLinks = $$(".desktop-nav a[href^='#'], #mobile-nav a[href^='#']");
  let currentChapter = -1;
  function setChapter(index) {
    if (index === currentChapter) return;
    currentChapter = index;
    $("#chapter-position").textContent =
      `${String(index + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;
    $("#chapter-prev").disabled = index === 0;
    $("#chapter-next").disabled = index === chapters.length - 1;
    chapterLinks.forEach((link) => {
      const active = link.hash === "#" + chapters[index].id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function updateChapterDock() {
    const position = window.innerHeight * 0.35;
    const index = chapters.findLastIndex(
      (chapter) => chapter.getBoundingClientRect().top <= position,
    );
    const atBottom =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    setChapter(atBottom ? chapters.length - 1 : Math.max(0, index));
  }
  function turnPanel(direction) {
    const index = Math.max(
      0,
      Math.min(chapters.length - 1, currentChapter + direction),
    );
    const target = chapters[index];
    location.hash = "#" + target.id;
    target.scrollIntoView({
      behavior: motionDisabled ? "instant" : "smooth",
      block: "start",
    });
    if (!motionDisabled) {
      target.classList.remove("page-turning");
      void target.offsetWidth;
      target.classList.add("page-turning");
    }
    setChapter(index);
  }
  $("#chapter-prev").addEventListener("click", () => turnPanel(-1));
  $("#chapter-next").addEventListener("click", () => turnPanel(1));
  chapters.forEach((chapter) =>
    chapter.addEventListener("animationend", () =>
      chapter.classList.remove("page-turning"),
    ),
  );

  let scrollQueued = false;
  function updateProgress() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    $("#progress").style.width =
      `${total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0}%`;
    updateChapterDock();
    scrollQueued = false;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollQueued) {
        requestAnimationFrame(updateProgress);
        scrollQueued = true;
      }
    },
    { passive: true },
  );
  window.addEventListener("resize", () => {
    updateProgress();
    if (window.innerWidth > 820) closeMobile();
  });
  if ("IntersectionObserver" in window) {
    const loopObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          entry.target.classList.toggle(
            "loop-offscreen",
            !entry.isIntersecting,
          ),
        ),
      { threshold: 0 },
    );
    $$(".ticker,.cover-sun,.contact-asterisk,.scroll-symbol").forEach((node) =>
      loopObserver.observe(node),
    );
  }
  document.addEventListener("visibilitychange", () =>
    document.body.classList.toggle("tab-inactive", document.hidden),
  );
  document.body.classList.add("has-js");
  applyLanguage();
  syncProjectRoute();
  updateProgress();
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    $$(".section-heading.reveal").forEach((node) => {
      if (!motionDisabled) node.classList.add("pending");
      observer.observe(node);
    });
  }
})();
