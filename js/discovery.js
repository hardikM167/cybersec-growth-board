// Live Online Free Resource Discovery Engine
// Combines curated verified vault + live CORS-friendly public APIs (GitHub, Dev.to, Hacker News)

window.SOC_DISCOVERY = (function () {
  // Extended verified free catalog for discovery (users can save any of these onto their Personal Board)
  const EXTENDED_VAULT = [
    {
      id: "vault-mta-pcap",
      title: "Malware-Traffic-Analysis.net: Real-World PCAP Exercises",
      provider: "Brad Duncan (MTA)",
      type: "Lab",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 6,
      phaseId: "phase-1",
      domain: "Network & PCAP",
      url: "https://www.malware-traffic-analysis.net/",
      whyForYou: "Gold-standard free PCAP challenges with answers/walkthroughs covering real malware infections, Cobalt Strike, and phishing traffic.",
      skills: ["Wireshark", "PCAP", "Malware Traffic", "HTTP/SMB"]
    },
    {
      id: "vault-dfir-report",
      title: "The DFIR Report: Real Intrusion Case Studies & Sigma Rules",
      provider: "The DFIR Report",
      type: "Tutorial",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 5,
      phaseId: "phase-4",
      domain: "DFIR & ATT&CK",
      url: "https://thedfirreport.com/",
      whyForYou: "Detailed forensic timelines from real ransomware & APT intrusions with exact MITRE TTPs, IOCs, and detection queries.",
      skills: ["Incident Timeline", "Real Intrusions", "MITRE ATT&CK", "Detection"]
    },
    {
      id: "vault-pwn-college",
      title: "pwn.college: Free ASU Systems & Binary Security Labs",
      provider: "Arizona State University",
      type: "Lab",
      cost: "100% Free",
      difficulty: "Intermediate",
      hours: 12,
      phaseId: "phase-3",
      domain: "Python/C++ Edge",
      url: "https://pwn.college/",
      whyForYou: "Browser-based interactive Linux & C/C++ memory security dojos—ideal for leveraging your B.Tech C++ & Python background.",
      skills: ["Linux Internals", "Memory Safety", "C/C++", "Binary Security"]
    },
    {
      id: "vault-networkchuck",
      title: "NetworkChuck: Linux, Networking & Python Lab Videos",
      provider: "YouTube / NetworkChuck",
      type: "Video",
      cost: "100% Free",
      difficulty: "Beginner+",
      hours: 4,
      phaseId: "phase-0",
      domain: "Network & PCAP",
      url: "https://www.youtube.com/@NetworkChuck",
      whyForYou: "Fast-paced hands-on video labs for subnetting, Docker, Linux networking, and Wireshark fundamentals.",
      skills: ["Networking", "Linux", "Docker", "Homelab"]
    },
    {
      id: "vault-cyber-aces",
      title: "SANS Free Cyber Resources & Core Tutorials",
      provider: "SANS Institute",
      type: "Tutorial",
      cost: "100% Free",
      difficulty: "Beginner+",
      hours: 4,
      phaseId: "phase-1",
      domain: "Windows & AD",
      url: "https://www.sans.org/cyber-aces/",
      whyForYou: "Authoritative foundational material on Operating Systems, Networking, and System Administration from SANS.",
      skills: ["OS Fundamentals", "Networking", "System Admin", "Defense"]
    },
    {
      id: "vault-cisa-kev",
      title: "CISA Known Exploited Vulnerabilities (KEV) Catalog",
      provider: "CISA.gov",
      type: "Docs/Repo",
      cost: "100% Free",
      difficulty: "Beginner+",
      hours: 2,
      phaseId: "phase-4",
      domain: "DFIR & ATT&CK",
      url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
      whyForYou: "Real SOC teams prioritize patching and threat hunting around KEVs. Great source for writing Python KEV alert scripts.",
      skills: ["Vulnerability Triage", "CVEs", "Threat Intel", "Python JSON"]
    }
  ];

  function inferPhaseAndDomain(text) {
    const t = (text || "").toLowerCase();
    if (/sigma|yara|detect|rule|edr/.test(t)) return { phaseId: "phase-3", domain: "Detection Eng" };
    if (/python|c\+\+|cpp|script|automat|soar|scapy|malware|reverse/.test(t)) return { phaseId: "phase-3", domain: "Python/C++ Edge" };
    if (/splunk|wazuh|elastic|kql|siem|kibana|alert|triage|letsdefend/.test(t)) return { phaseId: "phase-2", domain: "SIEM & Queries" };
    if (/wireshark|pcap|tcp|dns|network|http|suricata|zeek/.test(t)) return { phaseId: "phase-1", domain: "Network & PCAP" };
    if (/windows|sysmon|active directory|event id|powershell|ad /.test(t)) return { phaseId: "phase-1", domain: "Windows & AD" };
    if (/mitre|dfir|forensic|volatility|hunt|incident|ransomware/.test(t)) return { phaseId: "phase-4", domain: "DFIR & ATT&CK" };
    return { phaseId: "phase-2", domain: "SIEM & Queries" };
  }

  function searchVault(query, existingUrls) {
    const q = (query || "").trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    const pool = [...EXTENDED_VAULT, ...window.SOC_DATA.resources];
    const seen = new Set();

    return pool
      .filter((item) => {
        if (seen.has(item.url)) return false;
        seen.add(item.url);
        if (!terms.length) return true;
        const hay = `${item.title} ${item.provider} ${item.type} ${item.domain} ${item.whyForYou || ""} ${(item.skills || []).join(" ")}`.toLowerCase();
        return terms.every((term) => hay.includes(term)) || terms.some((term) => hay.includes(term));
      })
      .map((item) => ({
        ...item,
        sourceBadge: "Curated Vault",
        alreadySaved: existingUrls.has(item.url)
      }));
  }

  async function searchGitHub(query, existingUrls) {
    const q = `${query} cybersecurity OR soc OR blue-team OR detection`;
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=8`;
    const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = await res.json();

    return (data.items || []).map((repo) => {
      const inferred = inferPhaseAndDomain(`${repo.name} ${repo.description || ""} ${(repo.topics || []).join(" ")}`);
      return {
        id: `gh-${repo.id}`,
        title: repo.full_name,
        provider: `GitHub · ★ ${repo.stargazers_count.toLocaleString()}`,
        type: "Docs/Repo",
        cost: "100% Free",
        difficulty: "Intermediate",
        hours: 4,
        phaseId: inferred.phaseId,
        domain: inferred.domain,
        url: repo.html_url,
        whyForYou: repo.description || "Open-source cybersecurity repository discovered live from GitHub.",
        skills: (repo.topics && repo.topics.length ? repo.topics.slice(0, 4) : [repo.language || "Security", "Open Source"]),
        sourceBadge: "GitHub Live",
        alreadySaved: existingUrls.has(repo.html_url)
      };
    });
  }

  async function searchDevTo(query, existingUrls) {
    const url = `https://dev.to/api/articles?tag=cybersecurity&per_page=25`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Dev.to API ${res.status}`);
    const articles = await res.json();
    const terms = (query || "").toLowerCase().split(/\s+/).filter(Boolean);

    const matched = articles.filter((a) => {
      if (!terms.length) return true;
      const hay = `${a.title} ${a.description || ""} ${(a.tag_list || []).join(" ")}`.toLowerCase();
      return terms.some((t) => hay.includes(t));
    });

    const list = (matched.length ? matched : articles).slice(0, 8);
    return list.map((art) => {
      const inferred = inferPhaseAndDomain(`${art.title} ${(art.tag_list || []).join(" ")}`);
      return {
        id: `devto-${art.id}`,
        title: art.title,
        provider: `Dev.to · ${art.user?.name || "Community"}`,
        type: "Tutorial",
        cost: "100% Free",
        difficulty: "Beginner+",
        hours: 2,
        phaseId: inferred.phaseId,
        domain: inferred.domain,
        url: art.url,
        whyForYou: art.description || "Free community cybersecurity tutorial discovered live on Dev.to.",
        skills: (art.tag_list || ["cybersecurity"]).slice(0, 4),
        sourceBadge: "Dev.to Live",
        alreadySaved: existingUrls.has(art.url)
      };
    });
  }

  async function searchHackerNews(query, existingUrls) {
    const url = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(query + " security")}&tags=story&hitsPerPage=8`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HN API ${res.status}`);
    const data = await res.json();

    return (data.hits || [])
      .filter((h) => h.url)
      .map((hit) => {
        const inferred = inferPhaseAndDomain(hit.title);
        return {
          id: `hn-${hit.objectID}`,
          title: hit.title,
          provider: `Hacker News · ${hit.points || 0} pts`,
          type: "Tutorial",
          cost: "100% Free",
          difficulty: "Intermediate",
          hours: 2,
          phaseId: inferred.phaseId,
          domain: inferred.domain,
          url: hit.url,
          whyForYou: `Technical writeup / tool shared on Hacker News (${hit.num_comments || 0} comments).`,
          skills: ["Community Writeup", "Tech Deep-Dive"],
          sourceBadge: "HN Live",
          alreadySaved: existingUrls.has(hit.url)
        };
      });
  }

  async function runSearch(query, source, existingResources) {
    const existingUrls = new Set((existingResources || []).map((r) => r.url));
    const results = [];
    const notes = [];

    if (source === "all" || source === "vault") {
      results.push(...searchVault(query, existingUrls));
    }

    const liveTasks = [];
    if (source === "all" || source === "github") {
      liveTasks.push(
        searchGitHub(query, existingUrls)
          .then((items) => results.push(...items))
          .catch(() => notes.push("GitHub live API unavailable/rate-limited"))
      );
    }
    if (source === "all" || source === "devto") {
      liveTasks.push(
        searchDevTo(query, existingUrls)
          .then((items) => results.push(...items))
          .catch(() => notes.push("Dev.to live API unavailable"))
      );
    }
    if (source === "all" || source === "hn") {
      liveTasks.push(
        searchHackerNews(query, existingUrls)
          .then((items) => results.push(...items))
          .catch(() => notes.push("Hacker News API unavailable"))
      );
    }

    await Promise.all(liveTasks);

    return { results, notes };
  }

  return { runSearch };
})();
