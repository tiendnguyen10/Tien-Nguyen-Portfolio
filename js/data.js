/* ==========================================================================
   YOUR CONTENT: this is the file to edit when you want to change the website.
   Text goes between "quotes". Each { ... } block is one item; copy a block,
   paste it below, and change the text to add another. Keep the commas.
   Image paths start from the website folder, for example "assets/photos/x.webp".
   ========================================================================== */

/* ---------- 1. General settings ---------- */
const SITE = {
  name: "Tien Nguyen",
  logo: "assets/brand/tn-butterfly-logo.webp",

  // To update your resume, replace this PDF and keep the same file name.
  resumePdf: "assets/resume/Tien-Nguyen-Resume.pdf",

  // The website's live address, shown on its case study page.
  portfolioUrl: "https://tiendnguyen10.github.io/Tien-Nguyen-Portfolio/",
};

/* ---------- 2. Skills (Resume page) ---------- */
const SKILLS = [
  { title: "Project & Product Management", icon: "assets/icons/skills/skill-01.webp",
    items: ["Agile & Scrum Methodologies", "Project Planning & Execution", "Requirements Gathering", "Product Roadmapping", "Task Prioritization", "Risk Management"] },
  { title: "Data & Analytics", icon: "assets/icons/skills/skill-02.webp",
    items: ["Data Analysis & Visualization", "Data-Driven Decision-Making", "KPI & Performance Tracking", "Data Cleaning & Validation", "Operational Reporting", "Statistical Analysis"] },
  { title: "Technology & AI", icon: "assets/icons/skills/skill-03.webp",
    items: ["AI Innovation & Integration", "AI Adoption & Governance", "Process Automation", "Software Development", "Prompt Engineering", "Workflow Optimization"] },
  { title: "Leadership & Collaboration", icon: "assets/icons/skills/skill-04.webp",
    items: ["Cross-Functional Leadership", "Stakeholder Management", "Executive Communication", "Team Coordination", "Training & Mentorship", "Change Management"] },
  { title: "Business Operations & Strategy", icon: "assets/icons/skills/skill-05.webp",
    items: ["Business Process Improvement", "Strategic Planning", "Operational Efficiency", "Cost Optimization", "Resource Planning", "Business Analysis"] },
  { title: "Creative & Design", icon: "assets/icons/skills/skill-06.webp",
    items: ["Visual & Digital Design", "Website Design", "Creative Problem-Solving", "Presentation Design", "Design Thinking", "Visual Storytelling"] },
];

/* ---------- 3. Tool Box carousel (Resume page) ---------- */
const TOOLS = [
  { name: "Microsoft Tools", logo: "assets/tools/microsoft.webp" },
  { name: "Google Tools", logo: "assets/tools/google.webp" },
  { name: "Jira", logo: "assets/tools/jira.webp" },
  { name: "GitHub", logo: "assets/tools/github.webp" },
  { name: "GitLab", logo: "assets/tools/gitlab.webp" },
  { name: "KIRO", logo: "assets/tools/kiro.webp" },
  { name: "Claude", logo: "assets/tools/claude.webp" },
  { name: "ChatGPT", logo: "assets/tools/chatgpt.webp" },
  { name: "Canva", logo: "assets/tools/canva.webp" },
  { name: "C++", logo: "assets/tools/cpp.webp" },
  { name: "Python", logo: "assets/tools/python.webp" },
  { name: "SQL", logo: "assets/tools/sql.webp" },
];

/* ---------- 4. Experience timeline (Resume page) ----------
   The first job in the list is the one shown when the page opens.
   imageWidth is the photo's width in the design, in pixels.               */
const EXPERIENCE = [
  {
    organization: "Spectrum",
    organizationFull: "Spectrum (Charter Communications)",
    title: "Network Operational Analyst / Project Manager&nbsp;I",
    dates: "Jan 2026 - Current",
    location: "Greenwood Village, CO",
    logo: "assets/logos/spectrum.webp", logoShape: "wide",
    image: "assets/photos/spectrum-team.webp", imageAlt: "Tien with two Spectrum colleagues, all giving a thumbs up", imageWidth: 241,
    overview: [
      "As a Network Operational Analyst and Project Manager at Spectrum, I drive strategic initiatives within Network Engineering Operations, combining project management, data analysis, and technology innovation.",
      "My role focuses on leading cross-functional projects, advancing AI adoption, modernizing legacy applications, and optimizing business processes. I collaborate with engineers, business stakeholders, and senior leadership to transform complex challenges into scalable solutions that improve operational efficiency and deliver measurable business value.",
    ],
    impact: [
      ["AI Innovation & Leadership", "Founded and led a cross-functional AI program, driving governance, adoption strategies, initiative management, and executive alignment."],
      ["Organizational Change", "Facilitated an organization-wide Jira workflow rollout, training 300+ professionals to standardize processes and drive adoption."],
      ["Technology Modernization", "Led the modernization of a legacy application to streamline workflows and enhance productivity for 80+ network engineers."],
      ["Operational Excellence", "Partnered with Logistics to improve inventory visibility and data integrity across 600,000 Sparing and RMA records while supporting capital cost-avoidance initiatives."],
      ["Data-Driven Decision-Making", "Developed Excel-based tracking tools to strengthen portfolio visibility, project reporting, and executive decision-making."],
      ["Intelligent Automation", "Leading the development of a Kiro- and GitLab-powered automation system to streamline Jira ticket triage, optimize request routing, and reduce manual effort."],
    ],
    metrics: [
      { icon: "assets/icons/impact/training.webp", value: "300+", label: "Professionals Trained", note: "Organization-wide Jira adoption" },
      { icon: "assets/icons/impact/records.webp", value: "600K", label: "Operational Records", note: "Inventory and data integrity" },
      { icon: "assets/icons/impact/engineering.webp", value: "80+", label: "Network Engineers", note: "Target users of application modernization" },
      { icon: "assets/icons/impact/ai.webp", value: "AI", label: "Program Founder", note: "Cross-functional innovation and adoption" },
    ],
  },
  {
    organization: "Spectrum",
    organizationFull: "Spectrum (Charter Communications)",
    title: "Project Manager Intern",
    dates: "May 2025 - Aug 2025",
    location: "Greenwood Village, CO",
    logo: "assets/logos/spectrum.webp", logoShape: "wide",
    image: "assets/photos/spectrum-interns.webp", imageAlt: "The 2025 Spectrum internship group in front of a Spectrum presentation screen", imageWidth: 326,
    overview: [
      "As a Project Manager Intern at Spectrum, I supported strategic initiatives within Network Engineering Operations (NEO), focusing on process improvement, data analysis, knowledge management, and operational efficiency.",
      "Throughout my internship, I collaborated with cross-functional teams to develop innovative workflow solutions, identify capital cost-avoidance opportunities, and centralize project management resources. My work focused on improving operational processes, strengthening project visibility, and enabling data-driven decision-making for project managers and senior leadership.",
    ],
    impact: [
      ["Innovation & Process Improvement", "Co-led a cross-functional team to develop three Jira workflow improvement solutions, earning second place in a company-wide innovation challenge."],
      ["Cost Optimization", "Analyzed Sparing Program data to identify 10 critical components representing over $680,000 in potential capital cost avoidance."],
      ["Data & Knowledge Management", "Supported data migration from Smartsheet to Excel and consolidated historical project management documentation from Chalk into Microsoft SharePoint, establishing a centralized repository for the NEO PMO team to access resources, maintain daily trackers, and support leadership reporting."],
      ["Process Standardization", "Developed Jira documentation and onboarding resources to improve knowledge accessibility and promote consistent project management practices."],
      ["Data-Driven Decision-Making", "Developed analytical presentations and communicated operational findings to senior leadership to support strategic business decisions."],
      ["Operational Excellence", "Identified training opportunities and proposed Microsoft Office training improvements to enhance Network Engineering project managers' capabilities."],
    ],
    metrics: [
      { icon: "assets/icons/impact/trophy.webp", value: "2nd", label: "Innovation Challenge Intern Competition", note: "Company-wide recognition" },
      { icon: "assets/icons/impact/savings.webp", value: "$680K+", label: "Potential Cost Avoidance", note: "Sparing Program optimization" },
      { icon: "assets/icons/impact/idea.webp", value: "3", label: "Innovative Solutions", note: "Jira workflow improvements" },
      { icon: "assets/icons/impact/hub.webp", value: "1", label: "Centralized Knowledge Hub", note: "PMO documentation and daily trackers" },
    ],
  },
  {
    organization: "University of Colorado Denver",
    organizationFull: "University of Colorado Denver",
    title: "AANAPISI Project Manager Intern",
    // The mockup says "Oct 2025 - May 2025"; these dates come from the resume PDF.
    dates: "Sep 2024 - May 2025",
    location: "Denver, CO",
    logo: "assets/logos/cu-denver.webp", logoShape: "square",
    image: "assets/logos/aanapisi.webp", imageAlt: "AANAPISI program seal: Asian American and Native American Pacific Islander-Serving Institution", imageWidth: 259, imageFrame: false,
    overview: [
      "As a Project Management Intern at the University of Colorado Denver, I supported the Asian American and Native American Pacific Islander-Serving Institutions (AANAPISI) program, a $1 million initiative dedicated to advancing student success, engagement, and educational opportunities.",
      "My role focused on project coordination, Agile project management, operational improvement, and stakeholder collaboration. I worked alongside faculty, staff, and student leaders to streamline internal processes, strengthen team communication, and support the implementation of student-centered initiatives.",
    ],
    impact: [
      ["Program Management", "Supported the coordination and execution of a $1 million educational initiative focused on student success and academic engagement."],
      ["Agile Project Management", "Managed Scrum workflows and reorganized project boards across four program pillars to improve task visibility, accountability, and project coordination."],
      ["Process Standardization", "Developed organizational guidelines and documentation to establish consistent workflows and improve operational efficiency."],
      ["Stakeholder Collaboration", "Facilitated team meetings, documented key decisions, and coordinated action items to keep stakeholders aligned across the program."],
      ["Data & Research", "Supported student engagement research involving 239 usable survey responses to explore relationships between peer connections, program engagement, and academic outcomes."],
      ["Student Engagement", "Supported the coordination of mentorship programs, undergraduate research activities, and community-building events to enhance student experiences."],
    ],
    // The mockup repeated Spectrum's numbers here; these come from the text above.
    metrics: [
      { icon: "assets/icons/impact/savings.webp", value: "$1M", label: "Program Supported", note: "Student success initiative" },
      { icon: "assets/icons/impact/workflow.webp", value: "4", label: "Program Pillars", note: "Reorganized project boards" },
      { icon: "assets/icons/impact/records.webp", value: "239", label: "Survey Responses", note: "Student engagement research" },
      { icon: "assets/icons/impact/training.webp", value: "Scrum", label: "Workflows Managed", note: "Task visibility and coordination" },
    ],
  },
  {
    organization: "University of Colorado Denver",
    organizationFull: "University of Colorado Denver",
    title: "Student Ambassador",
    dates: "Aug 2022 - Jan 2025",
    location: "Denver, CO",
    logo: "assets/logos/cu-denver.webp", logoShape: "square",
    image: "assets/photos/student-ambassadors.webp", imageAlt: "Student ambassadors holding numbered group signs on campus", imageWidth: 301,
    overview: [
      "As a Student Ambassador at the University of Colorado Denver, I served as a primary point of contact for prospective, incoming, and current students, providing guidance throughout the admissions process and supporting their educational journeys.",
      "My role extended beyond student engagement to include admissions operations, process improvement, and stakeholder collaboration. I worked closely with admissions leadership to streamline communication workflows, improve service delivery, and ensure students received timely, accurate, and accessible support.",
    ],
    impact: [
      ["Admissions Operations", "Served as a top-performing Student Ambassador, managing over 100 daily email and phone inquiries while providing timely and accurate student support."],
      ["Process Improvement", "Developed standardized email templates and communication workflows to reduce response times, improve accuracy, and increase team productivity."],
      ["Leadership & Stakeholder Collaboration", "Collaborated directly with admissions deans and university departments to address student needs, resolve inquiries, and improve the admissions experience."],
      ["Student Experience & Advocacy", "Provided personalized guidance to prospective, incoming, and current students, helping them navigate admissions requirements, academic opportunities, and university resources."],
      ["Campus Engagement", "Conducted approximately 20 campus tours per semester, showcasing academic programs, student organizations, campus facilities, and university services."],
      ["Event Management", "Supported the planning and execution of major university recruitment events, including CU Denver Day and Admitted Student Day."],
    ],
    metrics: [
      { icon: "assets/icons/impact/inquiries.webp", value: "100+", label: "Daily Inquiries", note: "Admissions emails and phone calls" },
      { icon: "assets/icons/impact/campus.webp", value: "20+", label: "Campus Tours", note: "Conducted per semester" },
      { icon: "assets/icons/impact/award.webp", value: "Top Performer", label: "Admissions Support", note: "High-volume student assistance" },
      { icon: "assets/icons/impact/workflow.webp", value: "Optimized", label: "Communication Workflows", note: "Standardized templates and processes" },
    ],
  },
];

/* ---------- 5. What I Studied (Resume page) ---------- */
const STUDIES = [
  { kicker: "Major:", title: "Computer Science", text: "Building a technical foundation to solve complex problems and create meaningful solutions." },
  { kicker: "Minor:", title: "Data Science", text: "Turning information into actionable insights through analytical and critical thinking." },
  { kicker: "Minor / People & Purpose", title: "Honors & Leadership", text: "Developing a leadership philosophy centered on empathy, collaboration, and positive impact." },
];

/* ---------- 6. Certifications (Resume page) ---------- */
const CERTIFICATIONS = [
  { date: "November 2026", title: "IBM Data Analysis and Visualization Foundations", issuer: "IBM",
    image: "assets/certificates/ibm-data-analysis.webp",
    text: "Developed practical skills in data analysis, visualization, data summarization, and interactive dashboard development using Microsoft Excel and IBM Cognos Analytics." },
  { date: "September 2026", title: "Google Project Management Professional Certificate", issuer: "Google",
    image: "assets/certificates/google-project-management.webp",
    text: "Project planning, Agile methodologies, stakeholder management, and project execution." },
];

/* ---------- 7. Projects page cards ----------
   Add a block here for each new project. "link" is its case study page.   */
const PROJECTS = [
  { title: "Personal Portfolio Website", link: "project-portfolio.html",
    image: "assets/projects/portfolio-illustration.webp", imageAlt: "Illustration of a laptop showing Tien's portfolio, with books, coffee, a butterfly and cherry blossoms",
    text: "A space where my professional journey meets my creative identity." },
  { title: "Wedding Invitation Website", link: "project-wedding.html",
    image: "assets/projects/wedding-invitation.webp", imageAlt: "Jack and Emma's save-the-date page in a rose garden overlooking a castle",
    text: "An interactive wedding invitation combining romantic storytelling, elegant design, and digital functionality." },
];

/* ---------- 8. Case studies ----------
   The name before each { must match data-case="..." in that project's page. */
const PROCESS_ICONS = {
  discover: "assets/icons/process/discover.webp",
  design: "assets/icons/process/design.webp",
  develop: "assets/icons/process/develop.webp",
  test: "assets/icons/process/test.webp",
};

const CASE_STUDIES = {
  portfolio: {
    title: "Personal Portfolio Website",
    url: SITE.portfolioUrl || "index.html",
    urlText: SITE.portfolioUrl || "View Live Website",
    theme: "blossom", // cherry blossom decorations
    image: "assets/projects/portfolio-illustration.webp", imageAlt: PROJECTS[0].imageAlt,
    intro: "A personalized digital portfolio that brings together my professional journey, technical expertise, and creative projects, reflecting my passion for technology, design, and meaningful innovation.",
    overview: { role: "Designer & Developer", timeline: "4 weeks", type: "Personal Project", tools: "Canva, HTML, CSS, JavaScript, Claude, ChatGPT" },
    problem: "A traditional resume offers limited space to showcase my professional journey, technical capabilities, and creativity, creating the need for a centralized digital platform that reflects my unique personal brand.",
    goal: "Design and develop a visually engaging, user-friendly portfolio that combines technology, creativity, and personal branding to showcase my professional journey, demonstrate my capabilities, and create meaningful connections with potential employers and collaborators.",
    features: [
      { icon: "assets/icons/features/branding.webp", title: "Personal Branding", text: "A distinctive visual identity that reflects my personality, professional values, and career aspirations." },
      { icon: "assets/icons/features/projects.webp", title: "Projects & Case Studies", text: "Detailed project showcases highlighting my creative process, problem-solving abilities, and technical capabilities." },
      { icon: "assets/icons/features/experience.webp", title: "Professional Experience", text: "A structured presentation of my career journey, responsibilities, achievements, and measurable impact." },
      { icon: "assets/icons/features/education.webp", title: "Education & Certifications", text: "A dedicated section highlighting my academic background, professional certifications, and continuous learning." },
      { icon: "assets/icons/features/navigation.webp", title: "Interactive Navigation", text: "Intuitive navigation and interactive elements that create an engaging browsing experience." },
    ],
    process: [
      { icon: PROCESS_ICONS.discover, title: "Discover & Plan", text: "Define the target audience, project goals, content structure, and personal branding direction." },
      { icon: PROCESS_ICONS.design, title: "Design & Prototype", text: "Explore layouts, typography, color palettes, and visual elements to establish a cohesive design identity." },
      { icon: PROCESS_ICONS.develop, title: "Develop & Implement", text: "Transform design concepts into a functional website with interactive elements and intuitive navigation." },
      { icon: PROCESS_ICONS.test, title: "Test & Iterate", text: "Evaluate usability, responsiveness, and visual consistency while continuously refining the user experience." },
    ],
  },

  wedding: {
    title: "Wedding Invitation Website",
    url: "https://tiendnguyen10.github.io/jack-and-emma-wedding-invitation/",
    urlText: "https://tiendnguyen10.github.io/jack-and-emma-wedding-invitation/",
    theme: "burgundy", // burgundy frame around the preview
    image: "assets/projects/wedding-invitation.webp", imageAlt: PROJECTS[1].imageAlt,
    intro: "A personalized wedding invitation website inspired by my best friend's upcoming wedding, designed to provide a beautiful, meaningful, and affordable alternative to expensive, generic wedding invitation templates.",
    overview: { role: "Designer & Developer", timeline: "1 month", type: "Personal Project", tools: "Canva, HTML, CSS, JavaScript, Claude, ChatGPT" },
    problem: "Existing wedding invitation options were either too expensive or lacked the personalization and visual appeal needed to reflect the couple's unique wedding vision.",
    goal: "Design and develop an affordable, personalized wedding invitation website that captures the couple's vintage garden fairytale vision while providing guests with an intuitive and engaging experience to explore wedding details and RSVP.",
    features: [
      { icon: "assets/icons/features/love-story.webp", title: "Personalized Love Story", text: "A unique invitation that celebrates Emma and Jack’s love story and reflects their personalities." },
      { icon: "assets/icons/features/rsvp.webp", title: "Digital RSVP Integration", text: "An integrated RSVP form that simplifies guest responses and attendance management while ensuring safety." },
      { icon: "assets/icons/features/storybook.webp", title: "Interactive Storybook Experience", text: "Book-style navigation that creates an immersive fairy-tale experience for guests." },
      { icon: "assets/icons/features/information.webp", title: "Centralized Wedding Information", text: "An accessible space for essential wedding details, including the date, venue, and guest information." },
      { icon: "assets/icons/features/cost.webp", title: "Cost-Effective Solution", text: "A customized digital alternative to expensive wedding invitation templates without compromising creativity or personalization." },
    ],
    process: [
      { icon: PROCESS_ICONS.discover, title: "Discover & Plan", text: "Collaborate with Emma and Jack to understand their wedding vision, design preferences, guest needs, and website requirements." },
      { icon: PROCESS_ICONS.design, title: "Design & Prototype", text: "Create layouts, floral illustrations, and visual elements that capture the couple’s vintage garden fairytale theme." },
      { icon: PROCESS_ICONS.develop, title: "Develop & Implement", text: "Transform design concepts into a functional wedding website with interactive storybook navigation, a wedding countdown, and RSVP integration." },
      { icon: PROCESS_ICONS.test, title: "Test & Iterate", text: "Gather feedback from Emma and Jack, evaluate website functionality, and refine the design to ensure the final experience aligns with their vision." },
    ],
  },
};
