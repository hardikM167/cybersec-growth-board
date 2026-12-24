# SentinelBoard — Personal SOC & Cybersecurity Growth Board

A personal cybersecurity learning roadmap, Kanban growth board, and live free-resource discovery workspace built for transitioning from foundational security knowledge into **SOC Analyst (Tier 1/2)**, **Detection Engineering**, **Threat Hunting**, and **DFIR** roles.

**Live App (GitHub Pages):** https://hardikM167.github.io/cybersec-growth-board/

## Key Features

- **Structured 6-Phase Roadmap (`P0`–`P5`)**: Bridges foundational concepts (Google Cybersecurity Certificate) into hands-on log analysis, Windows Event IDs & Sysmon, Wireshark PCAPs, Splunk/Wazuh/Elastic SIEM, Sigma/YARA detection rules, MITRE ATT&CK, and DFIR labs.
- **Drag-and-Drop Kanban Growth Board**: Organize resources across *Backlog / Discovered*, *Queued Next*, *In Progress*, and *Completed*, with personal notes, writeup links, and custom resource creation.
- **Live Free Resource Discovery**: Searches a curated vault of free platforms alongside live public APIs (**GitHub Repositories**, **Dev.to**, and **Hacker News**) and lets you add discovered items directly to your roadmap.
- **Python & C++ Security Engineering Edge + Sprint Planner**: Portfolio project ideas connecting Python/C++ programming skills to SOC automation and endpoint internals, paired with an adjustable weekly study planner.
- **Skill Matrix & Readiness Checklist**: Real-time domain progress bars across 6 core SOC pillars and an interview-readiness checklist, persisted in `localStorage` with JSON export/import backup.

## Run Locally

- **Direct browser:** Open `index.html` in any modern browser.
- **Local HTTP server (Windows, zero dependencies):** Double-click `start-board.bat` or run:
  ```powershell
  powershell -NoProfile -ExecutionPolicy Bypass -File .\serve.ps1 -Port 8765
  ```
  Then open `http://localhost:8765/`.
