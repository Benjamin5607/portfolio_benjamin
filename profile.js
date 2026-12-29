/* Profile source of truth (English — from current LinkedIn / resume) */
const LINKEDIN_EN = {
  name: "Wonbin Shim",
  headline:
    "CX Project Manager (AI & Tech Solution) @ Cisco | Previously Partner Program Manager @ ByteDance Trust & Safety",
  location: "WP. Kuala Lumpur, Federal Territory of Kuala Lumpur, Malaysia",
  totalExperience: "10 years 6 months",
  linkedinUrl: "https://www.linkedin.com/in/wonbin-s-34191613b/",
  /* LinkedIn Contact info → Websites (order & labels match profile) */
  websiteLinks: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/wonbin-s-34191613b/", hero: true, footer: true },
    { label: "GitHub", url: "https://github.com/Benjamin5607", hero: true, footer: true },
    { label: "Zerro AI", url: "https://zerroai.space/", hero: false, footer: true },
  ],
  aboutParagraphs: [
    "CX Project Manager (AI & Tech Solution) at Cisco. Previously Partner Program Manager / Trust & Safety at ByteDance, with 10+ years building and governing large-scale platform operations across ByteDance, Google (Webhelp), and Meta (Accenture).",
    "At Cisco, oversees complex, high-stakes projects and programs across multiple accounts: infrastructure delivery, customer proposals, and Cisco PMO methods. Uses AI assistants and prompt engineering for meeting intelligence, action tracking, and status reporting.",
    "At ByteDance, owned global partner programs and BPO operations for Trust & Safety — performance governance, KPIs, escalation models, and risk controls across APAC. Continues building AI systems that connect operational excellence with technical delivery.",
  ],
  mission:
    "Turns fragmented, high-risk operations into scalable, measurable delivery — from ByteDance partner and Trust & Safety programs to Cisco AI and tech solution projects.",
  keyStrengths: [
    "Cisco CX project & program delivery",
    "ByteDance partner program ownership & execution",
    "Trust & Safety & policy-driven operations",
    "AI-assisted PMO, prompt engineering & delivery risk control",
    "APAC & cross-regional leadership",
    "Process optimization & risk management",
  ],

  aiSkills: [
    {
      group: "Agentic AI & Multi-Agent Orchestration",
      items: [
        "Zerro AI — Dev Studio (web + Windows), Swarm, Legal/L10n, Ops (/ops), NVIDIA NIM nano-omni + live catalog heal, CLI diagnose-and-recover, work environment, SDK 0.1.9",
        "Jekyll & Hyde — Dual-persona LLM agents with independent belief states",
        "Agent Mina — Lobster multi-agent chat center with Discord & tool hooks",
        "LangChain · LangGraph · MCP (Model Context Protocol)",
      ],
    },
    {
      group: "LLM, RAG & Model Engineering",
      items: [
        "Groq · NVIDIA NIM (nemotron-3-nano-omni) · Gemini · Native JSON schema tool calling",
        "Gemma 2 2B + LoRA fine-tuning · self-hosted inference",
        "Supabase pgvector RAG · auto-compression · long-term memory",
        "ReAct agent loops · prompt engineering · dual-persona design",
      ],
    },
    {
      group: "Agent Apps & AI Product UI",
      items: [
        "Streamlit agents — Emily PM Agent, Mina automation (KO/EN)",
        "Flutter Web — Emily's AI Pantheon (tarot, feng shui, saju)",
        "Halal Plane PWA — Amina AI guide (Groq) + GPS + Leaflet maps",
        "Gradio · Next.js · GitHub Actions CI/CD for AI workflows",
      ],
    },
    {
      group: "Integrations & Agent Tooling",
      items: [
        "Notion API · Slack · Discord webhooks · GitHub API",
        "Lark/Feishu Bitable · Google Sheets · BeautifulSoup crawlers",
        "moviepy + gTTS content automation · DuckDuckGo search tools",
        "Cisco AI delivery & ByteDance Trust & Safety — policy-driven AI workflow design",
      ],
    },
  ],
  languages: [
    "Korean — Native or bilingual proficiency",
    "English — Full professional proficiency",
  ],
  education: [
    {
      school: "Kyungpook National University",
      degree: "Bachelor's degree, Automotive Engineering Technology/Technician",
      period: "March 2007 — August 2015",
      location: "South Korea",
    },
    {
      school: "University of the Visayas",
      degree: "Language course, English Language and Literature/Letters",
      period: "2012 — 2012",
      location: "Cebu, Philippines",
    },
  ],
  certifications: [
    { name: "Agentic AI with LangChain and LangGraph", issuer: "Coursera / IBM", issued: "2025" },
    { name: "Build AI Agents using MCP", issuer: "Coursera", issued: "2025" },
    { name: "Advanced RAG with Vector Databases and Retrievers", issuer: "Coursera", issued: "2025" },
    { name: "Fundamentals of Building AI Agents", issuer: "Coursera", issued: "2025" },
    { name: "RAG and Agentic AI Capstone Project", issuer: "Coursera", issued: "2025" },
    { name: "Vector Databases for RAG: An Introduction", issuer: "Coursera", issued: "2025" },
    { name: "Google Project Management Professional Certificate", issuer: "Coursera / Google", issued: "Jun 2021" },
    { name: "Google Cloud Digital Leader Training", issuer: "Coursera / Google", issued: "Jun 2021" },
    { name: "Getting Started with Azure", issuer: "Coursera", issued: "Jun 2021" },
    { name: "Getting Started with Google Workspace", issuer: "Coursera / Google", issued: "Jun 2021" },
  ],
  companies: {
    cisco: {
      id: "cisco",
      name: "Cisco",
      domain: "cisco.com",
      logo: "assets/logos/cisco.svg",
      industry: "Networking · Cybersecurity · AI",
      summary:
        "Worldwide technology leader connecting and protecting organizations in the AI era. Builds AI-powered networking, security, and collaboration platforms used globally.",
      meta: "80K+ employees · Founded 1984 · San Jose, United States",
    },
    bytedance: {
      id: "bytedance",
      name: "ByteDance",
      domain: "bytedance.com",
      logo: "assets/logos/bytedance.svg",
      industry: "Software · Internet",
      summary:
        "Global technology company behind TikTok and Douyin. Builds platforms that inspire creativity and enrich life across 68+ countries.",
      meta: "25K+ employees · Founded 2012 · Beijing, China",
    },
    webhelp: {
      id: "webhelp",
      name: "Webhelp APAC",
      domain: "webhelp.com",
      logo: "assets/logos/webhelp.png",
      logoBg: "#000000",
      industry: "CX · BPO · Outsourcing",
      summary:
        "International customer experience and BPO provider. Partnered with Google for Workspace and Google Home technical support across APAC.",
      meta: "10K+ employees · Paris HQ · 94 countries",
    },
    accenture: {
      id: "accenture",
      name: "Accenture",
      domain: "accenture.com",
      logo: "assets/logos/accenture.svg",
      industry: "Consulting · Technology Services",
      summary:
        "Global professional services firm in strategy, consulting, technology, and operations — including YouTube platform operations support.",
      meta: "400K+ employees · Dublin HQ · 174 countries",
    },
    hwaseung: {
      id: "hwaseung",
      name: "Hwaseung R&A",
      domain: "hwaseung.co.kr",
      logo: "assets/logos/hwaseung.png",
      logoBg: "#ffffff",
      industry: "Automotive · Manufacturing",
      summary:
        "South Korean automotive parts manufacturer specializing in motor vehicle components and production line operations.",
      meta: "100+ employees · Yangsan, South Korea",
    },
  },
  experience: [
    {
      companyId: "cisco",
      date: "Nov 2026 — Present",
      title: "CX Project Manager (AI & Tech Solution)",
      org: "Cisco · WP. Kuala Lumpur, Federal Territory of Kuala Lumpur, Malaysia",
      highlights: [
        "Oversee complex, high-stakes projects and programs across multiple accounts, aligning delivery with global business objectives and long-term customer success.",
        "Manage large infrastructure projects and lead cross-functional teams to resolve systemic delivery issues across business units, technology areas, and global theatres.",
        "Leverage AI assistants and prompt engineering to automate project management work, including meeting intelligence, action-item tracking, and status reporting.",
        "Use Digitized Delivery and AI-driven insights to manage project lifecycles and mitigate risks before they affect timelines.",
        "Define next-generation project management methods under Cisco's PMO framework, building a culture of innovation and AI fluency.",
      ],
    },
    {
      companyId: "bytedance",
      date: "Mar 2023 — Aug 2026",
      title: "Partner Program Manager / Trust&Safety",
      org: "ByteDance · WP. Kuala Lumpur, Federal Territory of Kuala Lumpur, Malaysia",
      highlights: [
        "Own global partner programs for a designated Line of Business, driving operational excellence, performance governance, and scalable execution across regions.",
        "Lead cross-functional collaboration with internal stakeholders (Policy, Product, Regional Ops) and external partners.",
        "Design and optimize global program frameworks, KPIs, escalation models, and risk controls.",
      ],
    },
    {
      companyId: "bytedance",
      date: "Apr 2022 — Mar 2023",
      title: "Partner Operations Manager",
      org: "ByteDance · Kuala Lumpur, Federal Territory of Kuala Lumpur, Malaysia",
      highlights: [
        "Managed large-scale BPO partner operations supporting platform and trust-related workflows.",
        "Led vendor performance management, capacity planning, quality frameworks, and compliance governance.",
        "Acted as the primary bridge between internal teams and external partners across the APAC region.",
      ],
    },
    {
      companyId: "webhelp",
      date: "Jan 2019 — Mar 2022",
      title: "Operations Team Lead",
      org: "Webhelp APAC · Kuala Lumpur",
      highlights: [
        "Led APAC-level technical support operations for Google Workspace.",
        "Managed multi-country teams, performance metrics, escalations, and stakeholder alignment with Google.",
        "Drove process standardization, quality improvement, and regional scaling initiatives.",
      ],
    },
    {
      companyId: "webhelp",
      date: "Jan 2019 — Jun 2019",
      title: "AI Device Technical Support",
      org: "Webhelp APAC · Kuala Lumpur, Malaysia",
      highlights: [
        "Provided technical support for Google Home AI devices.",
        "Developed deep understanding of AI-enabled consumer platforms and end-user issue patterns.",
      ],
    },
    {
      companyId: "accenture",
      date: "Nov 2016 — Nov 2018",
      title: "Business Operations Specialist",
      org: "Accenture · Kuala Lumpur",
      highlights: [
        "Supported YouTube platform operations with a focus on policy-driven workflows and platform integrity.",
        "Worked within Trust & Safety operations, enforcing platform policies at scale.",
        "Built foundational expertise in policy interpretation, risk assessment, and content governance.",
      ],
    },
    {
      companyId: "hwaseung",
      date: "Oct 2015 — Sep 2016",
      title: "Assistant Production Manager",
      org: "Hwaseung R&A · Enterprise, Alabama, United States",
      highlights: [
        "Production Scheduling & Planning: Coordinated production schedules and ensured alignment with quality control standards.",
        "Equipment Maintenance: Monitored and maintained production lines and equipment to ensure continuous operation.",
        "Issue Resolution: Analyzed and resolved operational issues promptly to minimize production downtime.",
        "Daily Shipping: Ensured timely completion of daily shipping requirements.",
        "Production & Quality Targets: Worked to meet daily and weekly production and quality targets based on forecasts.",
        "MES Development & Updates: Led the development and updates of the Manufacturing Execution System (MES) for optimal workflow.",
      ],
    },
  ],
};
