# SentinelBoard — Personal SOC & Cybersecurity Growth Board

A personal cybersecurity learning roadmap, Kanban growth board, and live free-resource discovery workspace built for transitioning from foundational security knowledge into **SOC Analyst (Tier 1/2)**, **Detection Engineering**, **Threat Hunting**, and **DFIR** roles.

**Live App (GitHub Pages):** https://hardikM167.github.io/cybersec-growth-board/

## Key Features

- **Structured 6-Phase Roadmap (`P0`–`P5`)**: Bridges foundational concepts (Google Cybersecurity Certificate) into hands-on log analysis, Windows Event IDs & Sysmon, Wireshark PCAPs, Splunk/Wazuh/Elastic SIEM, Sigma/YARA detection rules, MITRE ATT&CK, and DFIR labs.
- **Drag-and-Drop Kanban Growth Board**: Organize resources across *Backlog / Discovered*, *Queued Next*, *In Progress*, and *Completed*, with personal notes, writeup links, and custom resource creation.
- **Live Free Resource Discovery**: Searches a curated catalog alongside public read-only APIs (**GitHub Search**, **Dev.to**, and **Hacker News Algolia**) and lets you add discovered items directly to your roadmap.
- **Python & C++ Security Engineering Edge + Sprint Planner**: Portfolio project ideas connecting Python/C++ programming skills to SOC automation and endpoint internals, paired with an adjustable weekly study planner.
- **Skill Matrix & Readiness Checklist**: Real-time domain progress bars across 6 core SOC pillars and an interview-readiness checklist, persisted in `localStorage` with JSON export/import backup.

## Project Structure

The app uses a zero-build, static **HTML5 / CSS3 / Vanilla JavaScript** architecture so it runs directly on GitHub Pages or locally with no external package dependencies:

```text
cybersec-growth-board/
├── index.html            # Application shell, navigation views, and add/edit modal
├── styles.css            # Responsive dark-theme styling, Kanban grid, and UI tokens
├── data/
│   └── curriculum.js     # Curated 6-phase SOC roadmap, verified free platforms, & Python/C++ tracks
├── js/
│   ├── discovery.js      # Resource search engine (curated vault + GitHub, Dev.to, HN public APIs)
│   └── app.js            # State management (localStorage), drag-and-drop board, planner & skill matrix
├── serve.ps1             # Optional zero-dependency Windows PowerShell HTTP server
├── start-board.bat       # Windows launcher for serve.ps1 on http://localhost:8765/
└── README.md             # Project documentation
```

### Architecture Notes

- **Client-Side Persistence**: All progress, custom cards, notes, and checklist items are stored locally in your browser's `localStorage` (`sentinelboard_soc_state_v1`). Use **Export / Import** in the sidebar to back up or transfer your data across browsers or domains.
- **Public Resource Discovery**: Live search queries unauthenticated, read-only public endpoints (`api.github.com`, `dev.to/api`, `hn.algolia.com`) directly from the browser; all external inputs are HTML-escaped and URL-validated (`http:` / `https:` only) before rendering.

## Run Locally

- **Direct browser:** Open `index.html` in any modern browser.
- **Local HTTP server (Windows, zero dependencies):** Double-click `start-board.bat` or run:
  ```powershell
  powershell -NoProfile -ExecutionPolicy Bypass -File .\serve.ps1 -Port 8765
  ```
  Then open `http://localhost:8765/`.

## Acknowledgments

This project was designed and built using **Antigravity** (AI agentic coding assistant) for planning, implementation, and browser verification.
