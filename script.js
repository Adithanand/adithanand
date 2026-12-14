/**
 * ADITH K — Cybersecurity Portfolio Interactive Logic
 * Clean, modular vanilla ES6 JavaScript
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. ANIMATED CYBERSECURITY NETWORK CANVAS
     ======================================================================== */
  function initCyberBackground() {
    const canvas = document.getElementById('cyber-bg-canvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodeCount = Math.min(68, Math.max(26, Math.floor((width * height) / 24000)));
    const maxDist = 145;
    const nodes = [];

    function createNodes() {
      nodes.length = 0;
      for (let i = 0; i < nodeCount; i += 1) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          radius: Math.random() * 1.6 + 1,
          accent: i % 3 === 0 ? '0, 255, 136' : '0, 212, 255'
        });
      }
    }

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize, { passive: true });
    createNodes();

    let animationId = null;
    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${a.accent}, 0.65)`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationId = window.requestAnimationFrame(draw);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!document.hidden && !animationId) {
        draw();
      }
    });

    draw();
  }

  /* ========================================================================
     2. HERO ANIMATED TEXT HIGHLIGHT
     ======================================================================== */
  function initHeroTicker() {
    const tickerEl = document.getElementById('hero-animated-text');
    if (!tickerEl || prefersReducedMotion) return;

    const phrases = [
      'OFFENSIVE SECURITY | DEFENSIVE SECURITY | PENETRATION TESTING',
      'RECONNAISSANCE | VULNERABILITY ASSESSMENT | ETHICAL HACKING',
      'SIEM MONITORING | SPLUNK LOG ANALYSIS | THREAT DETECTION'
    ];

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let deleting = true;

    function tick() {
      const current = phrases[phraseIndex];

      if (!deleting) {
        charIndex += 1;
        tickerEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          window.setTimeout(tick, 2400);
          return;
        }
        window.setTimeout(tick, 38);
      } else {
        charIndex -= 1;
        tickerEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(tick, 320);
          return;
        }
        window.setTimeout(tick, 18);
      }
    }

    window.setTimeout(tick, 2600);
  }

  /* ========================================================================
     3. HERO TERMINAL TABS
     ======================================================================== */
  function initTerminalTabs() {
    const tabs = document.querySelectorAll('[data-term-tab]');
    const body = document.getElementById('hero-terminal-body');
    if (!tabs.length || !body) return;

    const views = {
      profile: {
        cmd: 'cat /etc/security/profile.json',
        output: `{
  <span class="key">"name"</span>: <span class="str">"ADITH K"</span>,
  <span class="key">"role"</span>: <span class="str">"Cybersecurity Enthusiast"</span>,
  <span class="key">"education"</span>: <span class="str">"B.Tech CSE — KTU"</span>,
  <span class="key">"location"</span>: <span class="str">"Kannur, Kerala, India"</span>,
  <span class="key">"focus"</span>: [
    <span class="str">"Offensive Security"</span>,
    <span class="str">"Defensive Security"</span>,
    <span class="str">"Penetration Testing"</span>,
    <span class="str">"SIEM &amp; Log Analysis"</span>
  ],
  <span class="key">"status"</span>: <span class="val-green">"OPEN_TO_OPPORTUNITIES"</span>
}`
      },
      offense: {
        cmd: 'ls -1 ~/toolkit/offensive/',
        output: `<span class="key">domains/</span>
  ├── Penetration Testing &amp; Ethical Hacking
  ├── Network &amp; Web App Security Testing
  ├── Reconnaissance &amp; Enumeration
  ├── Active Directory &amp; Basic PrivEsc
  └── Android App Security Testing

<span class="key">tools_loaded:</span> <span class="val-green">11</span>
  Nmap, Burp Suite, Metasploit, Gobuster,
  SQLmap, Nikto, Hashcat, Wireshark,
  BloodHound, JADX, Kali Linux`
      },
      defense: {
        cmd: 'splunk search "index=soc_monitor | stats count"',
        output: `<span class="key">defensive_focus/</span>
  ├── Security Monitoring &amp; Log Analysis
  ├── Threat Detection &amp; IR Fundamentals
  ├── Network Traffic &amp; Vulnerability Mgmt
  └── SIEM &amp; Basic SOC Concepts

<span class="key">siem_stack:</span> <span class="val-green">ACTIVE</span>
  Splunk (SPL, Windows Logs, Event Monitoring),
  Wazuh, Wireshark, Nmap, Kali Linux`
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-term-tab');
        const data = views[key];
        if (!data) return;

        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        body.innerHTML = `
          <div class="term-line"><span class="term-prompt">adith@kali:~$</span> <span class="term-cmd">${data.cmd}</span></div>
          <pre class="term-output">${data.output}</pre>
        `;
      });
    });
  }

  /* ========================================================================
     4. INTERACTIVE TOOL SHOWCASES (OFFENSIVE & DEFENSIVE)
     ======================================================================== */
  function initToolShowcases() {
    const offensiveData = {
      kali: {
        name: 'Kali Linux',
        tag: 'Penetration Testing OS',
        desc: 'Debian-based security distribution utilized for penetration testing workflows, network enumeration, and vulnerability assessment labs.',
        cmd: 'sudo apt update && ip addr show'
      },
      nmap: {
        name: 'Nmap',
        tag: 'Network Discovery & Port Scanning',
        desc: 'Used for host discovery, open port enumeration, service version fingerprinting, and basic NSE script scanning during reconnaissance.',
        cmd: 'nmap -sC -sV -Pn <target-ip>'
      },
      burp: {
        name: 'Burp Suite',
        tag: 'Web & API Security Proxy',
        desc: 'Intercepting proxy used to inspect HTTP/HTTPS requests, test input validation, replay requests in Repeater, and identify web vulnerabilities.',
        cmd: 'Proxy Intercept -> Repeater -> HTTP/HTTPS Analysis'
      },
      metasploit: {
        name: 'Metasploit',
        tag: 'Exploitation & Assessment Framework',
        desc: 'Practical exposure to searching auxiliary/exploit modules, configuring payloads, and validating security exposures in controlled lab environments.',
        cmd: 'msfconsole -q -x "search <service>; info 0"'
      },
      gobuster: {
        name: 'Gobuster',
        tag: 'Directory & Endpoint Enumeration',
        desc: 'Brute-force enumeration tool used during web reconnaissance to uncover hidden directories, files, and endpoints.',
        cmd: 'gobuster dir -u http://<target> -w common.txt'
      },
      sqlmap: {
        name: 'SQLmap',
        tag: 'SQL Injection Assessment',
        desc: 'Automated testing tool used to detect and verify SQL injection flaws in web application parameters during authorized testing.',
        cmd: 'sqlmap -u "http://<target>/item?id=1" --batch --banner'
      },
      nikto: {
        name: 'Nikto',
        tag: 'Web Server Vulnerability Scanner',
        desc: 'Scans web servers for outdated software versions, insecure headers, default files, and common server misconfigurations.',
        cmd: 'nikto -h http://<target>'
      },
      hashcat: {
        name: 'Hashcat',
        tag: 'Password Hash Auditing',
        desc: 'Used to evaluate password strength and audit captured credential hashes using dictionary and rule-based techniques.',
        cmd: 'hashcat -m 0 hashes.txt wordlist.txt'
      },
      'wireshark-off': {
        name: 'Wireshark',
        tag: 'Network Packet Analysis',
        desc: 'Packet analyzer used to inspect network protocols, capture traffic flows, and examine cleartext or anomalous communications.',
        cmd: 'Display Filter: tcp.port == 80 || dns'
      },
      bloodhound: {
        name: 'BloodHound',
        tag: 'Active Directory Attack Path Mapping',
        desc: 'Visualizes Active Directory relationships, group memberships, and potential privilege escalation paths during AD security assessments.',
        cmd: 'SharpHound / BloodHound -> Shortest Paths to High Value Targets'
      },
      jadx: {
        name: 'JADX',
        tag: 'Android APK Decompiler',
        desc: 'Decompiles Android DEX/APK packages to readable Java source and manifest files for static Android application security testing.',
        cmd: 'jadx-gui target-app.apk'
      }
    };

    const defensiveData = {
      splunk: {
        name: 'Splunk',
        tag: 'SIEM & Log Correlation',
        desc: 'Used for indexing, searching, and correlating security logs through SPL to monitor events, investigate anomalies, and inspect Windows security logs.',
        cmd: 'index=wineventlog EventCode=4625 | stats count by src_ip, user'
      },
      'wireshark-def': {
        name: 'Wireshark',
        tag: 'Network Traffic Analysis',
        desc: 'Inspects packet captures (PCAPs) to identify suspicious connections, DNS anomalies, unauthorized protocols, and indicators of compromise.',
        cmd: 'Filter: http.request or tls.handshake.type == 1'
      },
      wazuh: {
        name: 'Wazuh',
        tag: 'Host Monitoring & SIEM/XDR',
        desc: 'Foundational exposure to endpoint security monitoring, file integrity checking, log collection, and rule-based threat alerting.',
        cmd: 'Agent Telemetry -> Rule Alerting -> Integrity & Vulnerability Checks'
      },
      'nmap-def': {
        name: 'Nmap',
        tag: 'Attack Surface & Port Auditing',
        desc: 'Supports defensive vulnerability management by verifying open ports, unexpected services, and firewall rule effectiveness.',
        cmd: 'nmap -sT --top-ports 1000 <internal-subnet>'
      },
      'kali-def': {
        name: 'Kali Linux',
        tag: 'Security Verification Environment',
        desc: 'Provides network utilities and defensive diagnostic tools to validate patches, inspect traffic, and test detection coverage.',
        cmd: 'tcpdump -i eth0 -w capture.pcap'
      }
    };

    function bindShowcase(gridSelector, attr, dataMap, elements) {
      const buttons = document.querySelectorAll(`${gridSelector} [${attr}]`);
      if (!buttons.length) return;

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute(attr);
          const item = dataMap[key];
          if (!item) return;

          buttons.forEach((b) => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');

          elements.name.textContent = item.name;
          elements.tag.textContent = item.tag;
          elements.desc.textContent = item.desc;
          elements.cmd.textContent = item.cmd;
        });
      });
    }

    bindShowcase('#offensive-tools-grid', 'data-tool', offensiveData, {
      name: document.getElementById('off-ins-name'),
      tag: document.getElementById('off-ins-tag'),
      desc: document.getElementById('off-ins-desc'),
      cmd: document.getElementById('off-ins-cmd')
    });

    bindShowcase('#defensive-tools-grid', 'data-def-tool', defensiveData, {
      name: document.getElementById('def-ins-name'),
      tag: document.getElementById('def-ins-tag'),
      desc: document.getElementById('def-ins-desc'),
      cmd: document.getElementById('def-ins-cmd')
    });
  }

  /* ========================================================================
     5. DEDICATED SPLUNK SPL EXPLORER
     ======================================================================== */
  function initSplunkExplorer() {
    const pillars = document.querySelectorAll('.splunk-pillar');
    const titleEl = document.getElementById('spl-console-title');
    const queryEl = document.getElementById('spl-query-box');
    const noteEl = document.getElementById('spl-note-box');
    if (!pillars.length || !titleEl || !queryEl || !noteEl) return;

    const splScenarios = {
      'log-analysis': {
        title: 'splunk-search // log-analysis.spl',
        query: `index=security sourcetype=access_combined status>=400
| stats count by clientip, status, uri_path
| sort - count`,
        note: 'Identifies high-frequency HTTP error responses (4xx/5xx) by source IP to surface directory scanning or brute-force attempts.'
      },
      spl: {
        title: 'splunk-search // spl-pipeline.spl',
        query: `index=firewall action=blocked
| eval traffic_dir=if(dest_port<1024, "Privileged", "HighPort")
| timechart span=15m count by traffic_dir`,
        note: 'Uses SPL eval and timechart commands to categorize blocked connection attempts and visualize anomalies over time.'
      },
      'event-monitoring': {
        title: 'splunk-search // security-event-monitoring.spl',
        query: `index=auth sourcetype=linux_secure "Failed password"
| stats count as failed_attempts values(user) as users by src_ip
| where failed_attempts > 10`,
        note: 'Monitors authentication logs to highlight repeated failed SSH login attempts originating from external or internal hosts.'
      },
      'windows-logs': {
        title: 'splunk-search // windows-log-analysis.spl',
        query: `index=wineventlog EventCode IN (4625, 4688, 4720)
| table _time, host, EventCode, Account_Name, Process_Name
| sort - _time`,
        note: 'Tracks key Windows Security Event IDs including failed logons (4625), process creation (4688), and new account creation (4720).'
      },
      'threat-investigation': {
        title: 'splunk-search // basic-threat-investigation.spl',
        query: `index=* src_ip="<suspicious-ip>"
| stats earliest(_time) as first_seen latest(_time) as last_seen values(sourcetype) as sources by dest_ip`,
        note: 'Correlates activity for a suspicious IP across multiple log sources to establish an investigation timeline.'
      }
    };

    pillars.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-spl');
        const scenario = splScenarios[key];
        if (!scenario) return;

        pillars.forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');

        titleEl.textContent = scenario.title;
        queryEl.textContent = scenario.query;
        noteEl.textContent = scenario.note;
      });
    });
  }

  /* ========================================================================
     6. TECHNICAL SKILLS FILTER
     ======================================================================== */
  function initSkillsFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.skill-card');
    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const match = filter === 'all' || cat === filter;
          card.classList.toggle('hidden-card', !match);
          if (match) {
            card.classList.add('in-view');
          }
        });
      });
    });
  }

  /* ========================================================================
     7. NAVIGATION, SCROLL SPY, REVEAL & BACK-TO-TOP
     ======================================================================== */
  function initNavigationAndScroll() {
    const header = document.getElementById('site-header');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('back-to-top');
    const sections = document.querySelectorAll('main section[id]');

    function closeMobileMenu() {
      if (!mobileBtn || !mobileDrawer) return;
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileDrawer.classList.remove('open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    }

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
        mobileBtn.setAttribute('aria-expanded', String(!isOpen));
        mobileDrawer.classList.toggle('open', !isOpen);
        mobileDrawer.setAttribute('aria-hidden', String(isOpen));
      });

      mobileLinks.forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
      });
    }

    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 24);
      if (backToTop) backToTop.classList.toggle('visible', y > 420);

      let currentId = '';
      sections.forEach((sec) => {
        const top = sec.offsetTop - 140;
        if (y >= top) {
          currentId = sec.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute('href').slice(1);
        link.classList.toggle('active', href === currentId);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }

    // IntersectionObserver for subtle reveal animations (with fail-safe visibility fallback)
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      document.documentElement.classList.add('js-reveal-ready');
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px 80px 0px' }
      );
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 80) {
          el.classList.add('in-view');
        } else {
          observer.observe(el);
        }
      });
      // Safety fallback: ensure all sections become visible even if observer stalls
      window.setTimeout(() => {
        revealEls.forEach((el) => el.classList.add('in-view'));
      }, 1500);
    } else {
      revealEls.forEach((el) => el.classList.add('in-view'));
    }
  }

  /* ========================================================================
     8. MODALS, RESUME DOWNLOAD & TOASTS
     ======================================================================== */
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function initModalsAndResume() {
    const projectModal = document.getElementById('project-modal');
    const resumeModal = document.getElementById('resume-modal');
    const viewProjectBtn = document.getElementById('view-project-btn');
    const resumeTriggers = document.querySelectorAll('.resume-trigger');
    const downloadFileBtn = document.getElementById('download-resume-file-btn');
    const printResumeBtn = document.getElementById('print-resume-btn');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');

    let lastFocused = null;

    function openModal(modal) {
      if (!modal) return;
      lastFocused = document.activeElement;
      if (mobileBtn && mobileDrawer) {
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.classList.remove('open');
      }
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      const closeBtn = modal.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus();
    }

    function closeModal(modal) {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    if (viewProjectBtn && projectModal) {
      viewProjectBtn.addEventListener('click', () => openModal(projectModal));
    }

    resumeTriggers.forEach((btn) => {
      btn.addEventListener('click', () => openModal(resumeModal));
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-close-modal');
        closeModal(document.getElementById(id));
      });
    });

    [projectModal, resumeModal].forEach((modal) => {
      if (!modal) return;
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal(projectModal);
        closeModal(resumeModal);
      }
    });

    if (printResumeBtn) {
      printResumeBtn.addEventListener('click', () => window.print());
    }

    if (downloadFileBtn) {
      downloadFileBtn.addEventListener('click', () => {
        const sheet = document.getElementById('resume-sheet');
        if (!sheet) return;
        const htmlDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>ADITH K — Cybersecurity Resume</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111827; max-width: 820px; margin: 36px auto; padding: 0 20px; line-height: 1.55; }
    h2 { margin: 0 0 4px; color: #0b1426; }
    h4 { color: #0369a1; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 20px; margin-bottom: 8px; text-transform: uppercase; font-size: 13px; letter-spacing: 0.05em; }
    .resume-top { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; border-bottom: 2px solid #0b1426; padding-bottom: 12px; }
    .resume-role { font-weight: bold; color: #059669; margin: 0; }
    .resume-contact { display: flex; flex-direction: column; font-size: 13px; text-align: right; }
    .resume-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
    ul { padding-left: 18px; }
    .small { font-size: 12px; color: #475569; }
  </style>
</head>
<body>
${sheet.innerHTML}
</body>
</html>`;
        const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Adith_K_Cybersecurity_Resume.html';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('Resume file downloaded.');
      });
    }

    // Placeholder links feedback
    document.querySelectorAll('.placeholder-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const label = link.getAttribute('data-placeholder') || 'Profile';
        showToast(`${label} placeholder — add your live URL in index.html.`);
      });
    });

    // Copy buttons
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy');
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          showToast(`Copied: ${value}`);
        } catch {
          showToast(`Value: ${value}`);
        }
      });
    });
  }

  /* ========================================================================
     9. CONTACT FORM VALIDATION & MAILTO DISPATCH
     ======================================================================== */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    const statusEl = document.getElementById('form-status');

    function setError(id, msg) {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      setError('error-name', '');
      setError('error-email', '');
      setError('error-subject', '');
      setError('error-message', '');
      statusEl.textContent = '';
      statusEl.className = 'form-status mono';

      if (name.length < 2) {
        setError('error-name', 'Please enter your name.');
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('error-email', 'Please enter a valid email address.');
        valid = false;
      }

      if (subject.length < 3) {
        setError('error-subject', 'Please enter a subject.');
        valid = false;
      }

      if (message.length < 10) {
        setError('error-message', 'Please write a message (at least 10 characters).');
        valid = false;
      }

      if (!valid) {
        statusEl.textContent = 'Please fix the highlighted fields above.';
        statusEl.classList.add('error');
        return;
      }

      const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      const mailtoUrl = `mailto:adithanand10@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      statusEl.textContent = 'Message validated. Opening your email client to send to adithanand10@gmail.com...';
      statusEl.classList.add('success');
      showToast('Opening email draft for adithanand10@gmail.com');

      window.location.href = mailtoUrl;
      form.reset();
    });
  }

  /* ========================================================================
     10. BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initCyberBackground();
    initHeroTicker();
    initTerminalTabs();
    initToolShowcases();
    initSplunkExplorer();
    initSkillsFilter();
    initNavigationAndScroll();
    initModalsAndResume();
    initContactForm();
  });
})();
