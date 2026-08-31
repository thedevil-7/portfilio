/**
 * Mohit Gehlot - Interactive Developer CLI Terminal (Easter Egg)
 * Emulates a real Unix shell to explore portfolio details via command line.
 */

class PortfolioTerminal {
  constructor() {
    this.history = [];
    this.historyIndex = -1;
    this.isOpen = false;
    this.init();
  }

  init() {
    this.terminalEl = document.getElementById("terminal-drawer");
    this.outputEl = document.getElementById("terminal-output");
    this.inputEl = document.getElementById("terminal-input");
    this.toggleBtn = document.getElementById("terminal-toggle-btn");
    this.closeBtn = document.getElementById("terminal-close-btn");

    if (!this.terminalEl || !this.inputEl) return;

    // Toggle button in navbar or hero
    if (this.toggleBtn) {
      this.toggleBtn.addEventListener("click", () => this.toggle());
    }
    if (this.closeBtn) {
      this.closeBtn.addEventListener("click", () => this.close());
    }

    // Keyboard shortcut: Press `~` (backtick) or `Ctrl + Shift + T` to toggle terminal
    window.addEventListener("keydown", (e) => {
      if (e.key === "`" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        this.toggle();
      }
    });

    // Input handlers
    this.inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const cmd = this.inputEl.value.trim();
        if (cmd) {
          this.history.push(cmd);
          this.historyIndex = this.history.length;
          this.executeCommand(cmd);
        }
        this.inputEl.value = "";
      } else if (e.key === "ArrowUp") {
        if (this.historyIndex > 0) {
          this.historyIndex--;
          this.inputEl.value = this.history[this.historyIndex] || "";
        }
      } else if (e.key === "ArrowDown") {
        if (this.historyIndex < this.history.length - 1) {
          this.historyIndex++;
          this.inputEl.value = this.history[this.historyIndex] || "";
        } else {
          this.historyIndex = this.history.length;
          this.inputEl.value = "";
        }
      }
    });
  }

  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    if (!this.terminalEl) return;
    this.terminalEl.classList.remove("hidden");
    requestAnimationFrame(() => {
      this.terminalEl.classList.add("open");
      if (this.inputEl) this.inputEl.focus();
    });
    this.isOpen = true;
    showToast("Interactive Dev Terminal opened! Type 'help' for commands.", "info", 2500);
  }

  close() {
    if (!this.terminalEl) return;
    this.terminalEl.classList.remove("open");
    setTimeout(() => {
      this.terminalEl.classList.add("hidden");
    }, 350);
    this.isOpen = false;
  }

  printLine(html, type = "") {
    if (!this.outputEl) return;
    const line = document.createElement("div");
    line.className = `leading-relaxed ${type}`;
    line.innerHTML = html;
    this.outputEl.appendChild(line);
    this.outputEl.scrollTop = this.outputEl.scrollHeight;
  }

  executeCommand(rawCmd) {
    // Print prompt line
    this.printLine(`<span class="text-primary">mohit@lpu-cse</span>:<span class="text-secondary">~</span>$ ${rawCmd}`);
    
    const parts = rawCmd.split(" ").filter(Boolean);
    const cmd = parts[0]?.toLowerCase();
    const arg = parts[1]?.toLowerCase();

    switch (cmd) {
      case "help":
        this.printLine(`
<div class="text-on-surface-variant space-y-1">
  <span class="text-primary font-bold">AVAILABLE COMMANDS:</span><br>
  • <span class="text-secondary">cv</span> / <span class="text-secondary">resume</span>      : Open interactive Curriculum Vitae (CV) viewer<br>
  • <span class="text-secondary">bio</span> / <span class="text-secondary">about</span>       : View Mohit's professional background & education<br>
  • <span class="text-secondary">skills</span>            : List all technical stacks & proficiencies<br>
  • <span class="text-secondary">projects</span>          : List featured projects<br>
  • <span class="text-secondary">project &lt;id&gt;</span>       : Open modal for specific project (e.g. 'project iot')<br>
  • <span class="text-secondary">certs</span>             : List academic & industry certifications<br>
  • <span class="text-secondary">contact</span>           : Display email, phone, and social handles<br>
  • <span class="text-secondary">cat cv.txt</span>        : Display quick resume summary in terminal<br>
  • <span class="text-secondary">clear</span>             : Clear terminal screen<br>
  • <span class="text-secondary">exit</span>              : Close terminal drawer
</div>`);
        break;

      case "cv":
      case "resume":
        this.printLine(`Opening <span class="text-primary font-bold">Mohit Gehlot's Curriculum Vitae (CV)</span>...`, "text-emerald-400");
        this.printLine(`
<div class="p-3 bg-surface-container-low/80 rounded border border-primary/30 text-xs font-mono space-y-2">
  <div class="text-primary font-bold text-sm">MOHIT GEHLOT - CV</div>
  <div>🎓 B.Tech CSE (AI/ML) @ Lovely Professional University</div>
  <div>💻 Skills: C, C++, Python, JavaScript, HTML, CSS, Wireshark, Git, GitHub, Linux, DSA, OOPS, CN</div>
  <div>🚀 Projects: IoT Accident Detection (Arduino UNO R4/Nano), Make KBC Game in C</div>
  <div>📜 Certifications: Coursera, Tech Veda, Infosys (Cyber Security & Python), NeoColab</div>
  <div class="pt-1">
    <button onclick="openCvModal(event)" class="px-3 py-1 bg-primary text-on-primary rounded text-xs font-semibold hover:bg-primary-bright transition-all inline-flex items-center gap-1 cursor-pointer">
      <span class="material-symbols-outlined text-xs">open_in_new</span> Launch Interactive CV Viewer
    </button>
  </div>
</div>`);
        openCvModal();
        break;

      case "about":
      case "bio":
        this.printLine(`
<div class="text-on-surface-variant space-y-1">
  <span class="text-primary font-bold">${PORTFOLIO_DATA.profile.name}</span> - ${PORTFOLIO_DATA.profile.role}<br>
  University: ${PORTFOLIO_DATA.profile.university}<br>
  Location: ${PORTFOLIO_DATA.profile.location}<br>
  Status: <span class="text-emerald-400 font-semibold">${PORTFOLIO_DATA.profile.status}</span><br>
  <p class="pt-1 text-sm">${PORTFOLIO_DATA.profile.bio}</p>
</div>`);
        break;

      case "skills":
        let skillsHtml = `<div class="space-y-2"><span class="text-primary font-bold">TECHNICAL SKILLS MATRIX:</span>`;
        PORTFOLIO_DATA.skills.forEach(cat => {
          skillsHtml += `<br><span class="text-secondary font-semibold">${cat.name}:</span> ${cat.items.map(i => i.name).join(", ")}`;
        });
        skillsHtml += `</div>`;
        this.printLine(skillsHtml);
        break;

      case "projects":
        let pList = `<div class="space-y-1"><span class="text-primary font-bold">FEATURED PROJECTS:</span><br>`;
        PORTFOLIO_DATA.projects.forEach((p, idx) => {
          pList += `[${idx + 1}] <span class="text-secondary font-semibold">${p.title}</span> (${p.tag}) -> Run: '<span class="text-primary cursor-pointer underline" onclick="openProjectModal('${p.id}')">project ${p.id}</span>'<br>`;
        });
        pList += `</div>`;
        this.printLine(pList);
        break;

      case "project":
        if (!arg) {
          this.printLine("Usage: project &lt;id&gt; (e.g., 'project iot-accident-detection' or 'project kbc-game-csharp')", "text-amber-400");
          return;
        }
        const match = PORTFOLIO_DATA.projects.find(p => p.id.includes(arg));
        if (match) {
          this.printLine(`Opening project modal for: <span class="text-primary font-bold">${match.title}</span>...`, "text-emerald-400");
          openProjectModal(match.id);
        } else {
          this.printLine(`Project '${arg}' not found. Type 'projects' to view valid IDs.`, "text-rose-400");
        }
        break;

      case "certs":
      case "certifications":
        let cList = `<div class="space-y-1"><span class="text-primary font-bold">VERIFIED CERTIFICATIONS:</span><br>`;
        PORTFOLIO_DATA.certifications.forEach((c, idx) => {
          cList += `[${idx + 1}] <span class="text-secondary font-semibold">${c.title}</span> (${c.issuer} • ${c.date}) -> <span class="text-primary cursor-pointer underline" onclick="openCertificateModal('${c.id}')">View</span><br>`;
        });
        cList += `</div>`;
        this.printLine(cList);
        break;

      case "contact":
        this.printLine(`
<div class="text-on-surface-variant space-y-1">
  <span class="text-primary font-bold">CONTACT DIRECTORY:</span><br>
  • Email   : <a href="mailto:${PORTFOLIO_DATA.profile.email}" class="text-secondary underline">${PORTFOLIO_DATA.profile.email}</a><br>
  • Phone   : <a href="tel:${PORTFOLIO_DATA.profile.phone}" class="text-secondary underline">${PORTFOLIO_DATA.profile.phone}</a><br>
  • GitHub  : <a href="${PORTFOLIO_DATA.profile.github}" target="_blank" class="text-secondary underline">${PORTFOLIO_DATA.profile.github}</a><br>
  • LinkedIn: <a href="${PORTFOLIO_DATA.profile.linkedin}" target="_blank" class="text-secondary underline">${PORTFOLIO_DATA.profile.linkedin}</a>
</div>`);
        break;

      case "cat":
        if (arg === "resume.txt" || arg === "resume" || arg === "cv.txt" || arg === "cv") {
          this.printLine(`
<div class="p-3 bg-black/60 rounded border border-outline-variant/30 text-xs font-mono space-y-2">
  <div class="text-primary font-bold text-sm">RESUME: ${PORTFOLIO_DATA.profile.name.toUpperCase()}</div>
  <div>EDUCATION: B.Tech CSE (AI/ML) @ Lovely Professional University (Aug'25 - Present)</div>
  <div>CORE SKILLS: C, C++, Python, JavaScript, HTML, CSS, Wireshark, Git, GitHub, Linux, DSA, OOPS, CN</div>
  <div>FLAGSHIP: IoT Real-Time Accident Detection & Driver Safety System</div>
  <div>CONTACT: ${PORTFOLIO_DATA.profile.email} | ${PORTFOLIO_DATA.profile.phone}</div>
  <div class="pt-1"><span class="text-secondary cursor-pointer underline" onclick="openCvModal(event)">Click here to open visual CV</span></div>
</div>`);
        } else {
          this.printLine(`cat: ${arg || 'file'}: No such file. Try 'cat cv.txt' or 'cv'`, "text-rose-400");
        }
        break;

      case "clear":
        if (this.outputEl) {
          this.outputEl.innerHTML = "";
          this.printLine("Terminal buffer cleared. Type 'help' for command manual.", "text-outline");
        }
        break;

      case "date":
        this.printLine(new Date().toString(), "text-outline");
        break;

      case "sudo":
        this.printLine("Permission granted! You are viewing Mohit Gehlot's Developer Portfolio with Superuser rights.", "text-emerald-400");
        break;

      case "exit":
      case "quit":
        this.close();
        break;

      default:
        this.printLine(`zsh: command not found: ${cmd}. Type 'help' to see all valid commands.`, "text-rose-400");
        break;
    }
  }
}

// Instantiate terminal after DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.portfolioTerminal = new PortfolioTerminal();
});
