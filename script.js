
const modules = [
  { icon: "📦", name: "Asset Management", desc: "Enterprise-grade IT asset lifecycle management with auto-discovery, real-time inventory tracking, criticality scoring, and end-of-life forecasting. Full CMDB integration for hardware, software, licenses, and cloud resources.", features: ["Auto-discovery & CMDB sync", "Lifecycle & EOL tracking", "Criticality scoring engine", "License compliance alerts"] },
  { icon: "🛡️", name: "ISO 27001 Assessment", desc: "Comprehensive ISO 27001:2022 maturity assessment framework with 114 controls across 14 domains, interactive heat maps, gap analysis, risk quantification, and automated remediation roadmaps aligned with Annex A.", features: ["114 controls across 14 domains", "Interactive maturity heat maps", "Gap analysis & remediation plans", "Annex A alignment reports"] },
  { icon: "📋", name: "Policies & Standards", desc: "Centralized policy governance platform with version-controlled document lifecycle, multi-level approval workflows, digital signature capture, automated review scheduling, and compliance gap tracking.", features: ["Version-controlled documents", "Multi-level approval workflows", "Digital signature capture", "Automated review scheduling"] },
  { icon: "🔐", name: "LGPD / Privacy", desc: "End-to-end data privacy management covering ROPA automation, DPIA execution, consent lifecycle orchestration, data subject rights fulfillment, data mapping visualization, and cross-border transfer impact analysis.", features: ["ROPA & DPIA automation", "Consent lifecycle orchestration", "Data subject rights portal", "Cross-border transfer analysis"] },
  { icon: "🌐", name: "OSINT Intelligence", desc: "Proactive digital threat intelligence platform scanning dark web marketplaces, paste sites, code repositories, and social channels. Real-time credential leak detection, domain monitoring, and automated threat scoring.", features: ["Dark web credential scanning", "Domain & SSL monitoring", "Code repository leak detection", "Automated threat scoring"] },
  { icon: "🚫", name: "Content Removal & Takedown", desc: "Automated takedown orchestration engine with multi-platform request tracking, legal escalation workflows, evidence preservation chains, SLA monitoring, and success rate analytics.", features: ["Multi-platform takedown requests", "Legal escalation workflows", "Evidence preservation chains", "SLA & success rate tracking"] },
  { icon: "🗺️", name: "PDTI / PDSI Strategic Planning", desc: "Strategic IT planning aligned with organizational goals through maturity modeling, SWOT analysis, project portfolio management, Gantt timeline visualization, budget allocation tracking, and OKR-driven milestone monitoring.", features: ["SWOT & maturity modeling", "Project portfolio & Gantt charts", "Budget allocation tracking", "OKR milestone monitoring"] },
  { icon: "🎓", name: "Security Awareness Training", desc: "Adaptive security awareness platform with role-based learning paths, phishing simulation campaigns, gamified progression tracking, certification management, and engagement analytics dashboards.", features: ["Role-based learning paths", "Phishing simulation campaigns", "Gamified progression tracking", "Certification management"] },
  { icon: "🖥️", name: "SOC — Cyber Operations Center", desc: "24×7 Security Operations Center with real-time event ingestion, multi-source log aggregation, severity-based alert triage, incident response playbooks, analyst shift management, and operational KPI tracking.", features: ["24×7 real-time event monitoring", "Multi-source log aggregation", "Severity-based alert triage", "Incident response playbooks"] },
  { icon: "💳", name: "PCI DSS v4.0.1 Compliance", desc: "Full PCI DSS v4.0.1 compliance lifecycle covering all 12 requirements with CDE scope management, Self-Assessment Questionnaire automation, compensating control documentation, and audit evidence packaging.", features: ["12 requirements coverage", "CDE scope management", "SAQ automation", "Audit evidence packaging"] },
  { icon: "📊", name: "SOX Audit & ITGC Controls", desc: "Sarbanes-Oxley Section 302/404 compliance engine with ITGC control testing automation, walkthrough documentation, deficiency classification, remediation tracking, and audit committee reporting.", features: ["Section 302/404 compliance", "ITGC control testing", "Deficiency classification", "Audit committee reports"] },
  { icon: "🤝", name: "Third-Party Risk Management", desc: "Comprehensive third-party risk lifecycle from vendor onboarding through continuous monitoring. Due diligence automation, risk scoring matrices, contract SLA tracking, and exit strategy planning.", features: ["Vendor due diligence automation", "Risk scoring matrices", "Contract SLA tracking", "Exit strategy planning"] },
  { icon: "📢", name: "Whistleblowing & Forensics", desc: "Secure anonymous reporting channel with digital chain of custody, forensic evidence preservation, investigation workflow management, notarial deed support, and multi-jurisdiction regulatory alignment.", features: ["Anonymous secure reporting", "Digital chain of custody", "Forensic evidence preservation", "Multi-jurisdiction compliance"] },
  { icon: "⚡", name: "SIEM — Hybrid Rule Engine", desc: "Next-generation hybrid SIEM combining pre-built detection rules with custom enterprise logic. AI-powered alert triage, MITRE ATT&CK correlation, automated playbook execution, and cross-module incident linking.", features: ["AI-powered alert triage", "MITRE ATT&CK correlation", "Automated playbook execution", "Cross-module incident linking"] },
  { icon: "📡", name: "Infrastructure Visibility", desc: "Zabbix/Grafana-grade infrastructure observability with real-time host monitoring, service availability SLA tracking, CPU/memory/disk/network performance analytics, topology mapping, and threshold-based intelligent alerting.", features: ["Real-time host monitoring", "Service availability SLAs", "CPU/Memory/Disk/Network analytics", "Topology & thermal mapping"] },
];

// Render modules
const grid = document.getElementById("modulesGrid");
modules.forEach(m => {
  grid.innerHTML += `
    <div class="module-card">
      <div class="module-icon">${m.icon}</div>
      <h3>${m.name}</h3>
      <p class="module-desc">${m.desc}</p>
      <ul class="module-features">${m.features.map(f => `<li>${f}</li>`).join("")}</ul>
    </div>`;
});

// Navbar scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// Mobile menu
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// Form
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you! We will contact you within 24 hours.");
  e.target.reset();
});
