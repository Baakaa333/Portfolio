// Single source of truth — Prajwal Chaudhary (baakaa)
// Enhanced: Flutter Dev + Ethical Hacker, labs, classified root mode.

export const PROFILE = {
  meta: {
    name: "Prajwal Chaudhary",
    alias: "baakaa",
    title: "MERN Stack Developer & Ethical Hacker",
    tagline: "I build cross-platform systems and break the ones that shouldn't be standing.",
    location: "Itahari 7, Sunsari, Nepal",
    email: "prajwalch75@gmail.com",
    instagram: "https://www.instagram.com/_____baakaa_/",
    github: "https://github.com/Baakaa333",
    linkedin: "",
    yearsExperience: 3,
  },

  roles: [
    {
      id: "mern_dev",
      title: "MERN Stack Developer",
      icon: "💻",
      tagline: "Full-stack MongoDB, Express, React & Node.js engineer",
      description:
        "Designing and shipping full-stack web applications using MongoDB, Express.js, " +
        "React, and Node.js. Experienced with REST API design, responsive editorial UIs, " +
        "authentication flows, and reliable client-server architecture.",
      keywords: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs", "Full-Stack"],
    },
    {
      id: "ethical_hacker",
      title: "Ethical Hacker",
      icon: "🛡️",
      tagline: "Network penetration tester & infrastructure hardener",
      description:
        "Conducting structured penetration tests against network infrastructure, Wi-Fi systems, " +
        "and web targets. Comfortable with passive and active recon, exploitation frameworks, " +
        "SIEM log analysis, and writing hardening reports that translate vulnerabilities into remediation roadmaps.",
      keywords: ["Pentesting", "Wi-Fi Auditing", "Recon", "SIEM", "Infrastructure Hardening"],
    },
  ],

  about:
    "I am Prajwal Chaudhary — alias baakaa. MERN stack developer and ethical hacker currently " +
    "pursuing a Bachelor's in BIT at Itahari International College. I dropped out of London " +
    "Metropolitan University to bet on building real systems. I ship full-stack web apps, harden networks, " +
    "and automate workflows. When I'm not building, I'm breaking — ethically.",

  aboutSystem:
    "This portfolio is a dual-interface MERN-stack platform engineered by 'baakaa'. " +
    "A broadsheet newspaper front page sits alongside a hidden interactive terminal over " +
    "a Node.js, Express, and MongoDB API. One canonical profile document powers both views. " +
    "Stack: MongoDB + Express + React + Node.js + Three.js + OpenPGP.js.",

  education: [
    {
      degree: "Bachelor of Information Technology (BIT)",
      institution: "Itahari International College",
      location: "Itahari, Sunsari",
      status: "Currently Enrolled",
      year: "2023 – Present",
    },
    {
      degree: "UK Higher Education (Dropout)",
      institution: "London Metropolitan University",
      location: "London, UK",
      status: "Discontinued",
      year: "2022 – 2023",
    },
    {
      degree: "+2 / Higher Secondary Education",
      institution: "Everest College",
      location: "Biratnagar, Nepal",
      status: "Completed",
      year: "2020 – 2022",
    },
  ],

  skillCategories: [
    {
      category: "languages",
      label: "Languages & Stack",
      skills: [
        { name: "MERN Stack", level: 85 },
        { name: "Python", level: 80 },
        { name: "Dart / Flutter", level: 78 },
        { name: "C Programming", level: 75 },
        { name: "TypeScript", level: 72 },
        { name: "Java", level: 70 },
      ],
    },
    {
      category: "security",
      label: "Cybersecurity Tools",
      skills: [
        { name: "Network Penetration Testing", level: 85 },
        { name: "Wi-Fi Auditing (Aircrack-ng)", level: 85 },
        { name: "Wireshark / Traffic Analysis", level: 80 },
        { name: "Bettercap / MitM Attacks", level: 78 },
        { name: "Metasploit Framework", level: 72 },
        { name: "SIEM Systems", level: 68 },
      ],
    },
    {
      category: "databases",
      label: "Databases",
      skills: [
        { name: "MongoDB / MySQL", level: 75 },
      ],
    },
  ],

  // Flat list for skills bars (used in hacker view mode)
  skills: [
    { name: "MERN Stack", level: 85, category: "languages" },
    { name: "Network Penetration Testing", level: 85, category: "security" },
    { name: "Wi-Fi Auditing (Aircrack-ng)", level: 85, category: "security" },
    { name: "Python", level: 80, category: "languages" },
    { name: "Wireshark / Traffic Analysis", level: 80, category: "security" },
    { name: "Dart / Flutter", level: 78, category: "languages" },
    { name: "Bettercap / MitM", level: 78, category: "security" },
    { name: "C Programming", level: 75, category: "languages" },
    { name: "MongoDB / MySQL", level: 75, category: "databases" },
    { name: "TypeScript", level: 72, category: "languages" },
    { name: "Metasploit Framework", level: 72, category: "security" },
    { name: "Java", level: 70, category: "languages" },
    { name: "SIEM Systems", level: 68, category: "security" },
  ],

  projects: [
    {
      id: "proj_001",
      title: "Khaja Ghar",
      headline: "Securing Digital Food Commerce for Nepalese Vendors",
      subtitle: "A Mobile-First Multi-Vendor Marketplace Hardened for Low-Bandwidth Trading Environments",
      roleLabel: "Lead Architect",
      description:
        "Addressing systemic technological barriers in small-scale vendor commerce, Khaja Ghar establishes a secure, decentralized digital food marketplace connecting independent food merchants directly with local consumers with vendor onboarding, real-time order queues, and role-based access control.",
      tech: ["Flutter", "Dart", "Python", "MySQL", "JavaScript"],
      status: "In Development",
      impact: "Multi-vendor architecture operational",
      ip: "10.0.0.42",
      position: { lat: 27.7172, lng: 85.324 },
      github: "https://github.com/Baakaa333/khajaghar",
      color: "#8c3024",
    },
    {
      id: "proj_002",
      title: "Campus Net Plan",
      headline: "Auditing and Hardening 1,100+ Nodes",
      subtitle: "Network Segmentation, Traffic Shaping, and Security Audits at Itahari International College",
      roleLabel: "Network Security Lead",
      description:
        "To secure critical academic infrastructure across the campus of Itahari International College, the Campus Net Plan introduces a comprehensive segmented network architecture with strict VLAN isolation, QoS bandwidth shaping, wireless coverage planning, and firewall ruleset audits.",
      tech: ["Cisco IOS", "Wireshark", "Bettercap", "Python", "SIEM"],
      status: "Completed",
      impact: "1,100+ node campus network designed",
      ip: "192.168.1.1",
      position: { lat: 26.6583, lng: 87.2833 },
      github: "https://github.com/Baakaa333",
      color: "#2d5b54",
    },
    {
      id: "proj_003",
      title: "Terminal Portfolio Core",
      headline: "The Dual-Skin Web Interface",
      subtitle: "A Broadsheet Portfolio Rebuilt with Hidden Interactive CLI Shell and Secure Backends",
      roleLabel: "Full-Stack & Security Research",
      description:
        "Bridging classical editorial print aesthetics with modern interactive terminal environments, Terminal Portfolio Core switches seamlessly between a vintage broadsheet front page and a keyboard-unlocked CLI shell over a MERN API with OpenPGP-encrypted correspondence.",
      tech: ["MongoDB", "Express", "React", "Node.js", "OpenPGP.js"],
      status: "Live",
      impact: "You're reading it.",
      ip: "127.0.0.1",
      position: { lat: 26.6583, lng: 87.2833 },
      github: "https://github.com/Baakaa333/Portfolio",
      color: "#8c3024",
    },
    {
      id: "proj_004",
      title: "MeroTable Website",
      headline: "Digital Table Booking & Restaurant Discovery Platform",
      subtitle: "Web Platform Connecting Diners with Local Venues and Instant Reservations",
      roleLabel: "Full-Stack Developer",
      description:
        "Designed and built a modern restaurant discovery and table reservation web experience tailored for local hospitality businesses, featuring clear menu browsing, responsive mobile layout, and streamlined reservation workflows for diners and staff.",
      tech: ["React", "JavaScript", "Node.js", "Express", "CSS"],
      status: "Live",
      impact: "Streamlined diner booking & venue showcase",
      ip: "10.0.1.18",
      position: { lat: 27.7172, lng: 85.324 },
      github: "https://github.com/Baakaa333/Merotable-Website-",
      color: "#9c6c31",
    },
    {
      id: "proj_005",
      title: "Invoice Maker",
      headline: "Cross-Platform Billing & Receipt Engine",
      subtitle: "Fast Offline-Ready Invoice Generation Built with Flutter and Companion Web Landing",
      roleLabel: "Creator & Maintainer",
      description:
        "A practical invoicing toolkit built to help small businesses and independent merchants generate itemized receipts, manage client billing details, calculate totals automatically, and export clean shareable PDFs from desktop or mobile.",
      tech: ["Flutter", "Dart", "JavaScript", "Node.js", "PDF"],
      status: "Live",
      impact: "End-to-end invoice creation & PDF export",
      ip: "10.0.2.24",
      position: { lat: 26.6583, lng: 87.2833 },
      github: "https://github.com/Baakaa333/invoice-maker",
      color: "#2d5b54",
    },
    {
      id: "proj_006",
      title: "Garment Flow ERP",
      headline: "Manufacturing Lifecycle & Inventory Control System",
      subtitle: "Production Tracking, Order Workflows, and Stock Management for Garment Operations",
      roleLabel: "Systems Engineer",
      description:
        "An enterprise resource planning system built to organize garment production from raw fabric intake through stitching, quality control, and finished goods dispatch — reducing manual ledger errors and improving floor visibility.",
      tech: ["MERN Stack", "MongoDB", "Express", "React", "Node.js"],
      status: "Active",
      impact: "Structured end-to-end garment workflow",
      ip: "10.0.3.30",
      position: { lat: 26.4525, lng: 87.2718 },
      github: "https://github.com/Baakaa333/Garmnet-",
      color: "#8c3024",
    },
  ],

  labs: [
    {
      id: "lab_001",
      title: "Wi-Fi Deauthentication Lab",
      category: "Wireless Security",
      classification: "CONFIDENTIAL",
      summary:
        "Controlled assessment of 802.11 deauthentication attack vectors using Aircrack-ng " +
        "and Bettercap against an isolated test network. Captured handshakes, analyzed deauth " +
        "frame floods, and documented detection signatures for IDS integration.",
      tools: ["Aircrack-ng", "Bettercap", "Wireshark", "Kali Linux"],
      outcome: "Full WPA2 handshake capture + IDS detection signatures documented",
    },
    {
      id: "lab_002",
      title: "Campus Network Vulnerability Assessment",
      category: "Infrastructure Hardening",
      classification: "RESTRICTED",
      summary:
        "Full vulnerability sweep of a campus LAN — port scanning, service enumeration, " +
        "misconfigured SNMP detection, and ARP poisoning tests. Produced a tiered remediation " +
        "roadmap aligned to CVSS severity ratings.",
      tools: ["Nmap", "Metasploit", "Python", "Wireshark"],
      outcome: "27 vulnerabilities found; 19 remediated; CVSS-aligned report delivered",
    },
    {
      id: "lab_003",
      title: "CTF: Web Application Exploitation",
      category: "CTF / Offensive",
      classification: "UNCLASSIFIED",
      summary:
        "Multiple CTF challenges focused on web application exploitation — SQL injection, XSS, " +
        "IDOR, directory traversal, and broken authentication. Documented payloads, bypass " +
        "techniques, and flag capture methodology.",
      tools: ["Burp Suite", "SQLMap", "Python", "Browser DevTools"],
      outcome: "Top 15% leaderboard finish. Full writeups completed.",
    },
    {
      id: "lab_004",
      title: "Home Lab — Virtualized Security Stack",
      category: "Home Lab",
      classification: "UNCLASSIFIED",
      summary:
        "Virtualized home lab using Proxmox hosting Kali Linux, a Metasploitable target, " +
        "pfSense firewall, and Graylog SIEM. Used for attack simulation, log correlation, " +
        "and detection rule tuning.",
      tools: ["Proxmox", "Kali Linux", "pfSense", "Graylog SIEM", "Metasploit"],
      outcome: "Fully operational lab. Active use for skill development.",
    },
  ],

  classifiedLogs: [
    ">> CLASSIFIED ACCESS GRANTED — WELCOME ROOT",
    ">> Decrypting archived operation logs...",
    ">> [2024-03-14] OP: GHOST_WIRE — Campus VLAN recon complete. 27 CVEs logged.",
    ">> [2024-01-09] OP: SILENT_PROBE — WPA2 handshake captured. Report delivered.",
    ">> [2023-11-22] OP: MARKET_NODE — Khaja Ghar vendor DB schema hardened.",
    ">> [2023-09-05] OP: NET_FORGE — Campus Net Plan phase 1 delivered.",
    ">> All operations conducted under explicit authorization.",
    ">> Type 'labs' to view full case study summaries.",
  ],

  experience: [
    {
      role: "Flutter Developer (Self-Directed)",
      company: "Khaja Ghar Project",
      period: "2023 – Present",
      description: "Building a multi-vendor food delivery platform with Flutter/Dart frontend.",
      tech: ["Flutter", "Dart", "Python", "MySQL"],
    },
    {
      role: "Network Security Researcher",
      company: "Campus Net Plan",
      period: "2023 – 2024",
      description: "Designed and hardened network infrastructure for 1,100+ campus nodes.",
      tech: ["Cisco IOS", "Wireshark", "Bettercap", "Python"],
    },
    {
      role: "Cyber Security Researcher",
      company: "Self-Initiated Labs",
      period: "2021 – Present",
      description: "Network pentesting, Wi-Fi auditing, CTF competitions, and home lab research.",
      tech: ["Kali Linux", "Aircrack-ng", "Metasploit", "SIEM"],
    },
  ],

  codeSnippets: [
    {
      id: "snippet_001",
      title: "Wi-Fi Deauth Scanner",
      language: "python",
      description: "Passive 802.11 deauthentication frame detector",
      code: `from scapy.all import sniff, Dot11Deauth, Dot11

def detect_deauth(pkt):
    if pkt.haslayer(Dot11Deauth):
        src = pkt[Dot11].addr2
        dst = pkt[Dot11].addr1
        print(f"[!] Deauth: {src} → {dst}")

sniff(iface="wlan0mon", prn=detect_deauth, store=False)`,
    },
    {
      id: "snippet_002",
      title: "Flutter BLoC Pattern",
      language: "dart",
      description: "BLoC state management from Khaja Ghar",
      code: `class OrderBloc extends Bloc<OrderEvent, OrderState> {
  final OrderRepository repo;
  OrderBloc(this.repo) : super(OrderInitial()) {
    on<FetchOrders>((event, emit) async {
      emit(OrderLoading());
      try {
        final orders = await repo.getOrders();
        emit(OrderLoaded(orders));
      } catch (e) {
        emit(OrderError(e.toString()));
      }
    });
  }
}`,
    },
    {
      id: "snippet_003",
      title: "n8n Automation Hook",
      language: "javascript",
      description: "Webhook trigger for automated workflow",
      code: `const webhookData = {
  method: "POST",
  url: "https://n8n.baakaa.dev/webhook/orders",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    vendorId: $input.item.json.vendorId,
    orderData: $input.item.json,
    timestamp: new Date().toISOString(),
  }),
};
return [{ json: webhookData }];`,
    },
  ],

  pgpPublicKey: `-----BEGIN PGP PUBLIC KEY BLOCK-----\n[Replace with your PGP key]\n-----END PGP PUBLIC KEY BLOCK-----`,
};
