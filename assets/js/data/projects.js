export const projects = [
  {
    id: 1,
    title: "Network Audit & Validation System",
    shortDesc:
      "20+ compliance checks on Nokia router configs. 95% audit time reduction.",
    stack: ["Python", "Django", "MySQL", "Pandas", "OpenPYXL"],
    details: `
      <ul class="modal-list">
        <li>Engineered a Python-based validation engine executing 20+ compliance checks (ISIS, BFD, LLDP, RSVP, Interfaces) on large-scale Nokia router configuration dumps.</li>
        <li>Built a Django-powered analytics dashboard with advanced search, filters, and automated Excel reporting.</li>
        <li>Reduced enterprise network audit cycles by 95% across high-volume configuration datasets.</li>

        <li>Automated parsing and transformation of massive JSON router dumps into structured MySQL records for efficient querying.</li>
      </ul>
    `,
  },

  {
    id: 2,
    title: "Inventory Management System",
    shortDesc:
      "Full-stack app with bulk Excel upload. 90% improvement in asset tracking.",
    stack: ["Python", "Flask", "MySQL", "JavaScript", "OpenPyXL"],
    details: `
      <ul class="modal-list">
        <li>Built full-stack inventory platform using Flask, HTML, TailwindCSS, Javascript, MySQL.</li>
        <li>Implemented bulk Excel ingestion pipeline using OpenPyxl, improving asset tracking efficiency by 90%.</li>
        <li>Added search, pagination and live status tracking.</li>
      </ul>
    `,
  },
  {
    id: 3,
    title: "Lab Management System",
    shortDesc:
      "Real-time lab booking with email alerts, admin panel and daily scheduling.",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    details: `
      <ul class="modal-list">
        <li>Developed a lab booking tool with real-time email alerts, admin panel and daily booking scheduler.</li>
        <li>Eliminated manual coordination and reduced booking conflicts.</li>
      </ul>
    `,
  },
  {
    id: 4,
    title: "IGP Topology Visualization Tool",
    shortDesc:
      "Multi-vendor LSDB processing into visual network topology graphs.",
    stack: ["NextJS"],
    details: `
      <ul class="modal-list">
        <li>Processed multi-vendor LSDB outputs into a visual topology graph.</li>
        <li>Automated major modules of network path analysis for engineering teams.</li>
      </ul>
    `,
  },
  {
    id: 5,
    title: "Salesforce Automation",
    shortDesc:
      "Automated CRM workflows reducing manual data entry through Python & Selenium.",
    stack: ["Python", "Selenium", "Windows Task Scheduler"],
    details: `
      <ul class="modal-list">
        <li>Automated CRM workflow through task scheduler, selenium and python, reducing manual tasks significantly.</li>
      </ul>
    `,
  },
  {
    id: 6,
    title: "E-Learning Video Platform",
    shortDesc:
      "Role-based content assignment for corporate training with admin panel.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    details: `
      <ul class="modal-list">
        <li>Admin-controlled training platform allowing role-based content assignment. Admins assign specific course packages to users from designated organizations, ensuring targeted access to training content.</li>
      </ul>
    `,
  },
  {
    id: 7,
    title: "Monthly Account Review Platform",
    shortDesc:
      "Internal enterprise app deployed on Windows via IIS + FastCGI, production configured.",
    stack: [
      "Python",
      "Flask",
      "MySQL",
      "IIS",
      "FastCGI",
      "wfastcgi",
      "Windows Server",
    ],
    details: `
      <ul class="modal-list">
        <li>Deployed a Flask web application on Windows using IIS + FastCGI (wfastcgi), configuring application pools, 
site bindings, virtual environments, and secure internal IP access.</li>
        <li>Diagnosed and resolved IIS-level issues (HTTP 500.19 errors, permissions, and web.config routing) to 
achieve a stable, production-grade deployment.</li>
      </ul>
    `,
  },
  {
    id: 8,
    title: "AI & Developer Tooling Experience",
    shortDesc:
      "Hands-on experience using AI tools such as ChatGPT, Gemini, and Ollama",
    stack: ["Ollama", "ChatGPT", "Gemini", "Claude"],
    details: `
      <ul class="modal-list">
        <li>Rapid prototyping and solution design.</li>
        <li>Code optimization and refactoring</li>
        <li>Log analysis, data validation logic, and automation workflows.</li>
        <li>Integrated AI-assisted workflows into development and debugging processes to improve developer productivity
and turnaround time.</li>
        <li>Experience experimenting with local LLM setups (Ollama) for private, offline-assisted development and internal
tool use cases.</li>
      </ul>
    `,
  },
];
