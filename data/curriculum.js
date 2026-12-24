// Curated, verified free cybersecurity resources structured for:
// Profile: B.Tech Student | Python & C++ | Completed Google Cybersecurity Certificate
// Goal: SOC Analyst (Tier 1 -> Tier 2) -> Detection Engineer / Threat Hunter / DFIR

window.SOC_DATA = {
  defaultProfile: {
    name: "B.Tech Cyber Analyst",
    completedBase: "Google Cybersecurity Certificate",
    languages: ["Python", "C++"],
    targetRole: "soc-tier1-plus",
    weeklyHours: 10,
    startedAt: new Date().toISOString().slice(0, 10)
  },

  roles: {
    "soc-tier1": {
      label: "SOC Analyst (Tier 1)",
      tagline: "Alert triage, SIEM queries, phishing analysis & playbook execution",
      priorityDomains: ["SIEM & Queries", "Windows & AD", "Network & PCAP"]
    },
    "soc-tier1-plus": {
      label: "SOC Analyst -> Detection & IR",
      tagline: "Tier 1/2 SOC foundations + Python automation & Sigma/YARA edge",
      priorityDomains: ["SIEM & Queries", "Detection Eng", "Python/C++ Edge", "Windows & AD"]
    },
    "detection-eng": {
      label: "Detection Engineer",
      tagline: "Sigma/YARA rules, Elastic/Splunk detections, Atomic Red Team & Python",
      priorityDomains: ["Detection Eng", "Python/C++ Edge", "SIEM & Queries", "DFIR & ATT&CK"]
    },
    "threat-hunter": {
      label: "Threat Hunter / DFIR",
      tagline: "Hypothesis-driven hunting, memory forensics, PCAPs & MITRE ATT&CK",
      priorityDomains: ["DFIR & ATT&CK", "Network & PCAP", "Windows & AD", "Detection Eng"]
    }
  },

  domains: [
    "Network & PCAP",
    "Windows & AD",
    "SIEM & Queries",
    "Detection Eng",
    "Python/C++ Edge",
    "DFIR & ATT&CK"
  ],

  phases: [
    {
      id: "phase-0",
      code: "P0",
      title: "Google Cyber Cert Bridge & Gap Fill",
      duration: "Week 1–2",
      outcome: "Skip intro basics you already passed; close the 3 gaps Google's cert leaves open: real packet decoding, Windows internals, and Linux CLI fluency.",
      focusTags: ["Completed Foundation", "Gap Analysis", "Linux & CLI"]
    },
    {
      id: "phase-1",
      code: "P1",
      title: "SOC Core: Networking, Windows Logs & AD",
      duration: "Weeks 3–6",
      outcome: "Read Wireshark PCAPs fluently, decode critical Windows Event IDs (4624, 4625, 4688, Sysmon 1/3/11), and understand Active Directory attack telemetry.",
      focusTags: ["Wireshark", "Sysmon", "Event IDs", "Active Directory"]
    },
    {
      id: "phase-2",
      code: "P2",
      title: "SIEM Mastery & Live SOC Alert Triage",
      duration: "Weeks 7–11",
      outcome: "Investigate realistic Tier-1 alert queues in LetsDefend, write Splunk SPL & Elastic KQL queries, and run a local Wazuh SIEM + agent lab.",
      focusTags: ["Splunk SPL", "Wazuh", "Elastic KQL", "LetsDefend"]
    },
    {
      id: "phase-3",
      code: "P3",
      title: "Detection Engineering & Python/C++ Edge",
      duration: "Weeks 12–16",
      outcome: "Stand out from non-coding applicants: write Sigma & YARA rules, build Python SOC enrichment/log tools, and learn C++/WinAPI malware mechanics.",
      focusTags: ["Sigma", "YARA", "Python SOAR", "C++ Internals"]
    },
    {
      id: "phase-4",
      code: "P4",
      title: "Threat Hunting, DFIR & MITRE ATT&CK",
      duration: "Weeks 17–21",
      outcome: "Execute end-to-end forensic investigations on CyberDefenders & BTLO, map adversary TTPs to MITRE ATT&CK, and validate detections with Atomic Red Team.",
      focusTags: ["MITRE ATT&CK", "Memory DFIR", "BTLO", "Atomic Red Team"]
    },
    {
      id: "phase-5",
      code: "P5",
      title: "Portfolio Projects & Industry Launch",
      duration: "Weeks 22–24",
      outcome: "Ship 3 recruiter-ready GitHub repos, document 5 lab writeups, and master scenario-based SOC Tier 1/2 technical interviews.",
      focusTags: ["GitHub Portfolio", "Writeups", "SOC Interviews"]
    }
  ],

  resources: [
    // PHASE 0
    {
      id: "res-google-bridge",
      title: "Google Cybersecurity Certificate (Completed Baseline)",
      provider: "Coursera / Google",
      type: "Tutorial",
      cost: "Completed",
      difficulty: "Beginner",
      hours: 2,
      phaseId: "phase-0",
      domain: "DFIR & ATT&CK",
      status: "done",
      url: "https://www.coursera.org/professional-certificates/google-cybersecurity",
      whyForYou: "You already completed this! Keep your certificate notes handy and focus your energy on hands-on telemetry, Windows Event Logs, and SIEM labs next.",
      skills: ["CIA Triad", "Linux Basics", "SQL Intro", "Risk Frameworks"]
    },
    {
      id: "res-otw-bandit",
      title: "OverTheWire: Bandit Wargame (Levels 0–25)",
      provider: "OverTheWire",
      type: "Lab",
      cost: "100% Free",
      difficulty: "Beginner+",
      hours: 6,
      phaseId: "phase-0",
      domain: "Python/C++ Edge",
      status: "in_progress",
      url: "https://overthewire.org/wargames/bandit/",
      whyForYou: "Turns basic Linux knowledge from Google's course into muscle memory for grep, awk, SSH, permissions, and log hunting.",
      skills: ["Linux CLI", "grep/awk/sed", "SSH", "File Forensics"]
    },
    {
      id: "res-messer-secplus",
      title: "Professor Messer CompTIA Security+ (SY0-701) Free Course",
      provider: "YouTube / Professor Messer",
      type: "Video",
      cost: "100% Free",
      difficulty: "Beginner+",
      hours: 12,
      phaseId: "phase-0",
      domain: "Network & PCAP",
      status: "queued",
      url: "https://www.youtube.com/@professormesser/playlists",
      whyForYou: "Fills any enterprise terminology gaps (PKI, IAM, SOC operations, incident lifecycle) using the exact industry vocabulary interviewers expect.",
      skills: ["Security+ Concepts", "IAM", "Cryptography", "SOC Ops"]
    },

    // PHASE 1
    {
      id: "res-thm-soc1",
      title: "TryHackMe: SOC Level 1 Free Rooms & Defensive Intro",
      provider: "TryHackMe",
      type: "Lab",
      cost: "Free Tier",
      difficulty: "Beginner+",
      hours: 10,
      phaseId: "phase-1",
      domain: "Windows & AD",
      status: "queued",
      url: "https://tryhackme.com/path/outline/soclevel1",
      whyForYou: "Guided browser VMs covering Cyber Defense Frameworks, Windows Event Logs, and Traffic Analysis without needing a heavy local VM setup.",
      skills: ["SOC Workflow", "Event Logs", "Phishing", "Network Traffic"]
    },
    {
      id: "res-wireshark-chris",
      title: "Wireshark & PCAP Traffic Analysis Tutorials",
      provider: "YouTube / Chris Greer & Practical Networking",
      type: "Video",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 5,
      phaseId: "phase-1",
      domain: "Network & PCAP",
      status: "backlog",
      url: "https://www.youtube.com/results?search_query=wireshark+packet+analysis+soc+analyst+chris+greer",
      whyForYou: "Learn TCP 3-way handshakes, HTTP/DNS tunneling, SMB lateral movement, and display filters used daily in SOC triage.",
      skills: ["Wireshark", "TCP/IP", "DNS Analysis", "PCAP Filters"]
    },
    {
      id: "res-sysmon-docs",
      title: "Microsoft Sysmon + SwiftOnSecurity Config Study",
      provider: "Microsoft Learn / GitHub",
      type: "Docs/Repo",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 4,
      phaseId: "phase-1",
      domain: "Windows & AD",
      status: "backlog",
      url: "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon",
      whyForYou: "Sysmon Event IDs (1 Process Create, 3 Network Connect, 11 FileCreate, 22 DNS) are the #1 telemetry source in Windows SOC interviews.",
      skills: ["Sysmon", "Windows Internals", "Process Trees", "Endpoint Telemetry"]
    },
    {
      id: "res-htb-tier0",
      title: "Hack The Box Academy: Tier 0 Free Modules (Windows/AD/Web)",
      provider: "HTB Academy",
      type: "Lab",
      cost: "100% Free",
      difficulty: "Beginner+",
      hours: 8,
      phaseId: "phase-1",
      domain: "Windows & AD",
      status: "backlog",
      url: "https://academy.hackthebox.com/",
      whyForYou: "Tier 0 modules require zero Cubes/payment and teach Windows Fundamentals, Linux Fundamentals, and Introduction to Active Directory.",
      skills: ["Active Directory", "Windows CLI", "Networking", "Web Requests"]
    },
    {
      id: "res-portswigger",
      title: "PortSwigger Web Security Academy (SQLi, XSS, Auth, SSRF)",
      provider: "PortSwigger",
      type: "Lab",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 10,
      phaseId: "phase-1",
      domain: "Network & PCAP",
      status: "backlog",
      url: "https://portswigger.net/web-security",
      whyForYou: "A great SOC analyst understands what web attacks actually look like in HTTP logs. Free interactive labs with zero paywall.",
      skills: ["HTTP Inspection", "SQLi Detection", "XSS", "Auth Bypass"]
    },

    // PHASE 2
    {
      id: "res-letsdefend",
      title: "LetsDefend: Simulated SOC Alert Queue & Playbooks",
      provider: "LetsDefend",
      type: "Lab",
      cost: "Free Tier",
      difficulty: "Intermediate",
      hours: 12,
      phaseId: "phase-2",
      domain: "SIEM & Queries",
      status: "queued",
      url: "https://letsdefend.io/",
      whyForYou: "Closest simulation to a real Tier 1 SOC shift: triage alerts, inspect email headers/EDR logs, decide True vs False Positive, and escalate.",
      skills: ["Alert Triage", "Playbooks", "True/False Positive", "Email Headers"]
    },
    {
      id: "res-splunk-bots",
      title: "Splunk Free + Boss of the SOC (BOTSv3) Dataset Lab",
      provider: "Splunk / GitHub",
      type: "Lab",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 10,
      phaseId: "phase-2",
      domain: "SIEM & Queries",
      status: "backlog",
      url: "https://github.com/splunk/botsv3",
      whyForYou: "Download Splunk Enterprise Free (500MB/day dev license) or explore BOTSv3 datasets to master SPL stats, eval, rex, and transaction queries.",
      skills: ["Splunk SPL", "Log Correlation", "Threat Investigation", "Dashboards"]
    },
    {
      id: "res-wazuh-homelab",
      title: "Wazuh Open-Source SIEM & XDR Home Lab",
      provider: "Wazuh Documentation",
      type: "Tutorial",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 8,
      phaseId: "phase-2",
      domain: "SIEM & Queries",
      status: "backlog",
      url: "https://documentation.wazuh.com/",
      whyForYou: "Deploying Wazuh Manager + Windows/Linux Agents on your laptop gives you real SIEM architecture experience you can demo in interviews.",
      skills: ["Wazuh", "FIM", "Agent Deployment", "Rule Tuning"]
    },
    {
      id: "res-elastic-rules",
      title: "Elastic Security Detection Rules & KQL Explorer",
      provider: "Elastic",
      type: "Docs/Repo",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 5,
      phaseId: "phase-2",
      domain: "SIEM & Queries",
      status: "backlog",
      url: "https://elastic.github.io/detection-rules/",
      whyForYou: "Read hundreds of production KQL/EQL detection rules built by Elastic Security engineers to see how real SOC alerts are engineered.",
      skills: ["KQL / EQL", "Elastic Security", "Alert Logic", "False Positive Tuning"]
    },
    {
      id: "res-mydfir-soc",
      title: "MyDFIR & Simply Cyber Free SOC Lab Walkthroughs",
      provider: "YouTube / Simply Cyber & MyDFIR",
      type: "Video",
      cost: "100% Free",
      difficulty: "Beginner+",
      hours: 6,
      phaseId: "phase-2",
      domain: "SIEM & Queries",
      status: "backlog",
      url: "https://www.youtube.com/@SimplyCyber",
      whyForYou: "Practical walkthroughs of SOC homelabs, SIEM log ingestion, resume framing, and Tier 1 analyst day-in-the-life workflows.",
      skills: ["SOC Homelab", "Career Strategy", "Triage Mindset", "Reporting"]
    },

    // PHASE 3 (Python & C++ Unfair Advantage)
    {
      id: "res-sigmahq",
      title: "SigmaHQ: Generic SIEM Detection Rule Standard",
      provider: "GitHub / SigmaHQ",
      type: "Docs/Repo",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 6,
      phaseId: "phase-3",
      domain: "Detection Eng",
      status: "backlog",
      url: "https://github.com/SigmaHQ/sigma",
      whyForYou: "Sigma is the universal YAML language for SOC detections. Learn to write a rule once and convert it to Splunk SPL or Elastic KQL.",
      skills: ["Sigma YAML", "Detection Engineering", "pySigma", "Log Mapping"]
    },
    {
      id: "res-py-ioc-enricher",
      title: "Build: Python IOC Enrichment & Log Triage CLI Tool",
      provider: "Personal B.Tech Project",
      type: "Project",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 8,
      phaseId: "phase-3",
      domain: "Python/C++ Edge",
      status: "backlog",
      url: "https://docs.python.org/3/library/json.html",
      whyForYou: "Use your Python skills to parse auth/firewall logs, extract IPs/hashes via regex, query AbuseIPDB/VirusTotal free APIs, and output a triage report.",
      skills: ["Python", "REST APIs", "Regex Log Parsing", "SOAR Automation"]
    },
    {
      id: "res-yara-python",
      title: "YARA Rules + Python `yara-python` Malware Scanner",
      provider: "VirusTotal / YARA Docs",
      type: "Tutorial",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 5,
      phaseId: "phase-3",
      domain: "Detection Eng",
      status: "backlog",
      url: "https://yara.readthedocs.io/en/stable/",
      whyForYou: "Combine signature-based malware hunting with Python automation to scan suspicious files, strings, and PE headers.",
      skills: ["YARA", "PE Headers", "Hex/String Signatures", "Python Automation"]
    },
    {
      id: "res-ost2",
      title: "OpenSecurityTraining2: Architecture 1001 (x86-64 & C/C++ Internals)",
      provider: "OpenSecurityTraining2",
      type: "Video",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 12,
      phaseId: "phase-3",
      domain: "Python/C++ Edge",
      status: "backlog",
      url: "https://ost2.fyi/",
      whyForYou: "Your C++ background makes low-level memory, stack frames, and Windows API behavior dramatically easier—a huge edge for Tier 2/Malware roles.",
      skills: ["C/C++ Memory", "x86-64 Basics", "Malware Internals", "Reverse Engineering"]
    },
    {
      id: "res-john-hammond",
      title: "John Hammond: Malware Analysis & Detection Walkthroughs",
      provider: "YouTube / John Hammond",
      type: "Video",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 6,
      phaseId: "phase-3",
      domain: "Python/C++ Edge",
      status: "backlog",
      url: "https://www.youtube.com/@_JohnHammond",
      whyForYou: "Watch how real analysts deobfuscate PowerShell, Python, and binary payloads step by step.",
      skills: ["Deobfuscation", "Malware Triage", "Python Scripting", "CTF Thinking"]
    },

    // PHASE 4
    {
      id: "res-mitre-attack",
      title: "MITRE ATT&CK Enterprise Matrix & Technique Mapping",
      provider: "MITRE",
      type: "Docs/Repo",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 5,
      phaseId: "phase-4",
      domain: "DFIR & ATT&CK",
      status: "backlog",
      url: "https://attack.mitre.org/",
      whyForYou: "Learn to map alerts to Tactics & Techniques (e.g., T1059 Command & Scripting Interpreter, T1003 Credential Dumping) and inspect data sources.",
      skills: ["MITRE ATT&CK", "TTPs", "Threat Intelligence", "Detection Coverage"]
    },
    {
      id: "res-cyberdefenders",
      title: "CyberDefenders: Free Blue Team PCAP & DFIR Challenges",
      provider: "CyberDefenders",
      type: "Lab",
      cost: "Free Tier",
      difficulty: "Intermediate",
      hours: 12,
      phaseId: "phase-4",
      domain: "DFIR & ATT&CK",
      status: "backlog",
      url: "https://cyberdefenders.org/",
      whyForYou: "Hands-on unguided investigations (PCAP, disk images, Volatility memory dumps) that prove real analytical depth beyond entry-level certs.",
      skills: ["PCAP Forensics", "Volatility", "Artifact Analysis", "Incident Timeline"]
    },
    {
      id: "res-btlo",
      title: "Blue Team Labs Online (BTLO): Free Community Investigations",
      provider: "Security Blue Team",
      type: "Lab",
      cost: "Free Tier",
      difficulty: "Intermediate",
      hours: 8,
      phaseId: "phase-4",
      domain: "DFIR & ATT&CK",
      status: "backlog",
      url: "https://blueteamlabs.online/",
      whyForYou: "Scenario-driven threat hunting and log forensics challenges designed specifically for SOC & DFIR skill validation.",
      skills: ["Threat Hunting", "Log Forensics", "Ransomware Triage", "MITRE Mapping"]
    },
    {
      id: "res-atomic-red",
      title: "Atomic Red Team: Emulate Adversary Tests in Your Lab",
      provider: "Red Canary / GitHub",
      type: "Lab",
      cost: "100% Free",
      difficulty: "Advanced",
      hours: 6,
      phaseId: "phase-4",
      domain: "Detection Eng",
      status: "backlog",
      url: "https://github.com/redcanaryco/atomic-red-team",
      whyForYou: "Run safe MITRE-mapped tests on a test VM and verify whether your Wazuh/Splunk + Sigma rules catch them—gold standard Purple Team skill.",
      skills: ["Purple Teaming", "Telemetry Validation", "MITRE Tests", "Detection QA"]
    },
    {
      id: "res-malwarebazaar",
      title: "MalwareBazaar & DFIR Diva Free Training Directory",
      provider: "abuse.ch / DFIR Diva",
      type: "Docs/Repo",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 4,
      phaseId: "phase-4",
      domain: "DFIR & ATT&CK",
      status: "backlog",
      url: "https://dfirdiva.com/",
      whyForYou: "DFIR Diva curates verified free/low-cost DFIR labs and courses; MalwareBazaar gives real IOC hashes & YARA feeds for safe threat intel practice.",
      skills: ["Threat Intel", "IOC Feeds", "DFIR Resources", "Hash Triage"]
    },

    // PHASE 5
    {
      id: "res-security-onion",
      title: "Security Onion: All-in-One NSM, Zeek, Suricata & Hunt Lab",
      provider: "Security Onion Solutions",
      type: "Tutorial",
      cost: "100% Free",
      difficulty: "Advanced",
      hours: 8,
      phaseId: "phase-5",
      domain: "Network & PCAP",
      status: "backlog",
      url: "https://securityonion.net/",
      whyForYou: "Explore Zeek connection logs, Suricata IDS alerts, and full-packet capture in one open-source SOC stack.",
      skills: ["Zeek Logs", "Suricata IDS", "NSM", "Alert Correlation"]
    },
    {
      id: "res-proj-homelab-writeup",
      title: "Capstone 1: Home SOC Detection Pipeline (Wazuh + Atomic Red Team)",
      provider: "GitHub Portfolio Project",
      type: "Project",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 10,
      phaseId: "phase-5",
      domain: "SIEM & Queries",
      status: "backlog",
      url: "https://documentation.wazuh.com/",
      whyForYou: "Document architecture diagrams, custom rules, attack simulations, and screenshots in a clean GitHub README that recruiters actually read.",
      skills: ["Architecture", "Documentation", "Detection Proof", "GitHub Portfolio"]
    },
    {
      id: "res-proj-cpp-winmon",
      title: "Capstone 2: C++ Process & Registry Monitor / Python PCAP Triage",
      provider: "GitHub Portfolio Project",
      type: "Project",
      cost: "100% Free",
      difficulty: "Advanced",
      hours: 10,
      phaseId: "phase-5",
      domain: "Python/C++ Edge",
      status: "backlog",
      url: "https://scapy.readthedocs.io/en/latest/",
      whyForYou: "Leverage your B.Tech C++/Python edge to stand out for Security Engineer, Detection Engineer, or Tier-2 SOC automation roles.",
      skills: ["C++ WinAPI", "Python Scapy", "Tool Building", "Engineering Edge"]
    },
    {
      id: "res-sans-aces",
      title: "SANS Free Cybersecurity Resources & SOC Interview Prep",
      provider: "SANS Institute",
      type: "Tutorial",
      cost: "100% Free",
      difficulty: "Beginner+",
      hours: 4,
      phaseId: "phase-5",
      domain: "DFIR & ATT&CK",
      status: "backlog",
      url: "https://www.sans.org/cyber-aces/",
      whyForYou: "Polish core OS/networking fundamentals and practice explaining incident investigation steps clearly for SOC interviews.",
      skills: ["Interview Prep", "Incident Walkthrough", "SANS Basics", "Communication"]
    }
  ],

  pythonCppTracks: [
    {
      id: "edge-1",
      language: "Python",
      title: "SOC Alert IOC Enricher CLI",
      difficulty: "Intermediate",
      estHours: 6,
      summary: "Parse SSH/Windows/Web logs, extract IPs, domains & SHA256 hashes, query AbuseIPDB or ThreatFox API, and generate a Markdown triage summary.",
      modules: ["re / ipaddress", "requests", "json / csv", "argparse"],
      impact: "Proves SOAR & Tier-1 automation skills directly in interviews."
    },
    {
      id: "edge-2",
      language: "Python",
      title: "PCAP Anomaly & DNS Tunneling Detector",
      difficulty: "Intermediate",
      estHours: 8,
      summary: "Use `scapy` or `pyshark` to compute Shannon entropy of DNS queries, detect beaconing intervals, and flag suspicious outbound ports.",
      modules: ["scapy", "collections", "math (entropy)", "sqlite3"],
      impact: "Bridges Network Forensics + Python engineering for Threat Hunting roles."
    },
    {
      id: "edge-3",
      language: "Python",
      title: "Sigma & YARA Batch Scanner Wrapper",
      difficulty: "Intermediate",
      estHours: 5,
      summary: "Automate scanning dropped attachments or sample directories with `yara-python` and convert Sigma rules to SPL via `pySigma`.",
      modules: ["yara-python", "pyyaml", "hashlib", "pathlib"],
      impact: "Directly aligns with Detection Engineering & SOC Tier 2 workflows."
    },
    {
      id: "edge-4",
      language: "C++",
      title: "Windows Process & Loaded-DLL Inspector",
      difficulty: "Advanced",
      estHours: 10,
      summary: "Use Win32 ToolHelp32 (`CreateToolhelp32Snapshot`) in C++ to enumerate running processes, parent PIDs, and unsigned/anomalous DLLs.",
      modules: ["Windows.h", "TlHelp32.h", "WinTrust / PE parsing"],
      impact: "Shows deep EDR/endpoint internals knowledge that 95% of SOC applicants lack."
    }
  ]
};
