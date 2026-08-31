/**
 * Mohit Gehlot - Modals and Interactive Components Controller
 * Manages Project Detail Modal, Certificate Viewer Modal, and Toast Notifications
 */

// Global Toast Notification Dispatcher
function showToast(message, type = "info", duration = 3500) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  const iconName = type === "success" ? "check_circle" : type === "warning" ? "warning" : "info";
  
  toast.innerHTML = `
    <span class="material-symbols-outlined text-xl ${type === 'success' ? 'text-emerald-400' : type === 'warning' ? 'text-amber-400' : 'text-primary'}">${iconName}</span>
    <div class="flex-1 font-body-md text-sm">${message}</div>
    <button class="text-outline hover:text-white transition-colors" onclick="this.parentElement.remove()">
      <span class="material-symbols-outlined text-sm">close</span>
    </button>
  `;

  container.appendChild(toast);

  // Trigger animation frame for smooth sliding in
  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

// Copy to Clipboard Utility with Feedback
function copyToClipboard(text, label = "Item") {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`${label} copied to clipboard!`, "success");
    }).catch(() => {
      fallbackCopy(text, label);
    });
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand("copy");
    showToast(`${label} copied to clipboard!`, "success");
  } catch (err) {
    showToast(`Failed to copy: ${text}`, "warning");
  }
  document.body.removeChild(textArea);
}

// ==========================================
// Project Details Modal System
// ==========================================

function openProjectModal(projectId) {
  const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("project-modal-body");
  if (!modal || !modalBody) return;

  // Build tech badges
  const techBadges = project.techStack.map(tech => 
    `<span class="px-3 py-1 rounded-full bg-surface-container text-xs font-label-sm text-primary border border-outline-variant/30">${tech}</span>`
  ).join("");

  // Build features list
  const featuresList = project.features.map(f => 
    `<li class="flex items-start gap-3 text-sm text-on-surface-variant font-body-md">
      <span class="material-symbols-outlined text-primary text-base mt-0.5 flex-shrink-0">check_circle</span>
      <span>${f}</span>
    </li>`
  ).join("");

  // Build stats pills if present
  let statsHtml = "";
  if (project.demoStats) {
    statsHtml = Object.entries(project.demoStats).map(([key, val]) => `
      <div class="bg-surface-container-low p-3 rounded-lg border border-outline-variant/20 text-center">
        <div class="text-xs font-label-sm text-outline uppercase">${key}</div>
        <div class="text-base font-bold text-primary mt-0.5">${val}</div>
      </div>
    `).join("");
  }

  // Interactive Live Simulation Widget based on demoType
  let interactiveDemoHtml = "";
  if (project.demoType === "interactive_telemetry") {
    interactiveDemoHtml = `
      <div class="bg-surface-container-lowest p-5 rounded-xl border border-primary/30 mt-6 space-y-4">
        <div class="flex items-center justify-between border-b border-outline-variant/20 pb-3">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span class="font-label-sm text-xs text-on-surface font-semibold uppercase tracking-wider">Live IoT Telemetry Simulator</span>
          </div>
          <span class="text-xs font-label-sm text-primary-fixed-dim bg-primary/10 px-2 py-0.5 rounded">ESP32 Online</span>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-label-sm">
          <div class="bg-surface-container p-2.5 rounded border border-outline-variant/20">
            <span class="text-outline block mb-1">ACCEL (G-Force)</span>
            <span id="demo-accel" class="font-bold text-emerald-400">1.02 G (Normal)</span>
          </div>
          <div class="bg-surface-container p-2.5 rounded border border-outline-variant/20">
            <span class="text-outline block mb-1">ALCOHOL (MQ-3)</span>
            <span id="demo-alcohol" class="font-bold text-emerald-400">0.00 mg/L (Safe)</span>
          </div>
          <div class="bg-surface-container p-2.5 rounded border border-outline-variant/20">
            <span class="text-outline block mb-1">PROXIMITY</span>
            <span id="demo-dist" class="font-bold text-emerald-400">142 cm</span>
          </div>
          <div class="bg-surface-container p-2.5 rounded border border-outline-variant/20">
            <span class="text-outline block mb-1">GSM MODEM</span>
            <span class="font-bold text-primary">Connected (4G)</span>
          </div>
        </div>
        <div class="flex flex-wrap gap-2 pt-2">
          <button onclick="triggerIoTTest('impact')" class="px-3 py-1.5 rounded bg-primary/20 hover:bg-primary text-primary hover:text-on-primary text-xs font-label-sm transition-all">Simulate Impact Crash</button>
          <button onclick="triggerIoTTest('alcohol')" class="px-3 py-1.5 rounded bg-amber-500/20 hover:bg-amber-500 text-amber-400 hover:text-black text-xs font-label-sm transition-all">Simulate Alcohol Spike</button>
          <button onclick="triggerIoTTest('reset')" class="px-3 py-1.5 rounded bg-surface-container hover:bg-surface-container-high text-outline text-xs font-label-sm transition-all">Reset Sensors</button>
        </div>
        <div id="demo-telemetry-log" class="text-[11px] font-mono text-outline-variant bg-black/40 p-2.5 rounded border border-outline-variant/10 max-h-24 overflow-y-auto">
          [00:00:01] System boot. Sensors calibrated. Telemetry loop running @ 50Hz.
        </div>
      </div>
    `;
  } else if (project.demoType === "quiz_simulator") {
    interactiveDemoHtml = `
      <div class="bg-surface-container-lowest p-5 rounded-xl border border-secondary/30 mt-6 space-y-4">
        <div class="flex items-center justify-between border-b border-outline-variant/20 pb-3">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-secondary text-sm">psychology</span>
            <span class="font-label-sm text-xs text-on-surface font-semibold uppercase tracking-wider">KBC Interactive Mini-Quiz</span>
          </div>
          <span class="text-xs font-label-sm text-secondary bg-secondary/10 px-2 py-0.5 rounded">Prize: ₹ 50,00,000</span>
        </div>
        <p class="text-sm font-semibold text-on-surface font-body-md" id="kbc-q-text">Q: Which data structure operates on a First-In, First-Out (FIFO) principle?</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2" id="kbc-options">
          <button onclick="answerKbcQuiz(this, false)" class="p-2.5 rounded bg-surface-container hover:bg-primary/20 text-left text-xs font-label-sm text-on-surface border border-outline-variant/20 transition-all">A) Stack</button>
          <button onclick="answerKbcQuiz(this, true)" class="p-2.5 rounded bg-surface-container hover:bg-primary/20 text-left text-xs font-label-sm text-on-surface border border-outline-variant/20 transition-all">B) Queue</button>
          <button onclick="answerKbcQuiz(this, false)" class="p-2.5 rounded bg-surface-container hover:bg-primary/20 text-left text-xs font-label-sm text-on-surface border border-outline-variant/20 transition-all">C) Binary Tree</button>
          <button onclick="answerKbcQuiz(this, false)" class="p-2.5 rounded bg-surface-container hover:bg-primary/20 text-left text-xs font-label-sm text-on-surface border border-outline-variant/20 transition-all">D) Hash Map</button>
        </div>
        <div id="kbc-feedback" class="text-xs font-label-sm text-outline">Select an option to test the C scoring evaluation logic!</div>
      </div>
    `;
  }

  modalBody.innerHTML = `
    <div class="relative w-full aspect-video rounded-xl overflow-hidden border border-outline-variant/30 mb-6 bg-surface-container-lowest">
      <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover">
      <div class="absolute top-4 left-4">
        <span class="px-3 py-1 rounded-full bg-primary/90 backdrop-blur-md text-xs font-label-sm font-semibold text-on-primary uppercase tracking-wider">${project.badge}</span>
      </div>
    </div>

    <div class="space-y-4">
      <div>
        <div class="text-xs font-label-sm text-primary uppercase tracking-widest mb-1">${project.tag}</div>
        <h2 class="text-2xl md:text-3xl font-bold font-headline-md text-on-surface">${project.title}</h2>
        <p class="text-sm font-body-md text-primary-fixed-dim mt-1">${project.subtitle}</p>
      </div>

      ${statsHtml ? `<div class="grid grid-cols-3 gap-3 pt-2">${statsHtml}</div>` : ''}

      <div class="border-t border-outline-variant/20 pt-4">
        <h4 class="text-sm font-label-sm uppercase tracking-wider text-outline mb-2">Project Overview</h4>
        <p class="text-sm md:text-base font-body-lg text-on-surface-variant leading-relaxed whitespace-pre-line">${project.description}</p>
      </div>

      <div class="border-t border-outline-variant/20 pt-4">
        <h4 class="text-sm font-label-sm uppercase tracking-wider text-outline mb-3">Key Technical Features</h4>
        <ul class="space-y-2.5">${featuresList}</ul>
      </div>

      <div class="border-t border-outline-variant/20 pt-4">
        <h4 class="text-sm font-label-sm uppercase tracking-wider text-outline mb-3">Technology Stack & Tools</h4>
        <div class="flex flex-wrap gap-2">${techBadges}</div>
      </div>

      ${interactiveDemoHtml}

      <div class="border-t border-outline-variant/20 pt-6 flex items-center justify-end">
        <button onclick="closeProjectModal()" class="px-6 py-3 rounded-lg bg-surface-container border border-outline-variant/30 text-on-surface font-label-sm text-xs font-semibold hover:border-primary transition-all flex items-center gap-2">
          <span class="material-symbols-outlined text-sm">close</span> Close Details
        </button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  requestAnimationFrame(() => modal.classList.add("modal-active"));
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.classList.remove("modal-active");
  setTimeout(() => {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }, 300);
}

// IoT Live Simulation triggers
function triggerIoTTest(type) {
  const log = document.getElementById("demo-telemetry-log");
  const accel = document.getElementById("demo-accel");
  const alcohol = document.getElementById("demo-alcohol");

  const timeStr = new Date().toLocaleTimeString();

  if (type === "impact") {
    if (accel) {
      accel.textContent = "7.84 G (CRITICAL IMPACT!)";
      accel.className = "font-bold text-rose-400";
    }
    if (log) {
      log.innerHTML += `<br>[${timeStr}] <span class="text-rose-400">ALERT: High G-Force threshold exceeded (7.84G). GPS Geofence locked: Lat 31.2536° N, Lon 75.7037° E.</span><br>[${timeStr}] <span class="text-emerald-400">SIM800: SOS SMS dispatched to Emergency Contacts with Google Maps live pin.</span>`;
      log.scrollTop = log.scrollHeight;
    }
    showToast("Crash simulated: Emergency GPS Alert sent to dispatch!", "warning");
  } else if (type === "alcohol") {
    if (alcohol) {
      alcohol.textContent = "0.85 mg/L (OVER LIMIT)";
      alcohol.className = "font-bold text-amber-400";
    }
    if (log) {
      log.innerHTML += `<br>[${timeStr}] <span class="text-amber-400">WARNING: MQ-3 sensor detected BAC > 0.05%. Actuator ignition lockout enabled. Buzzer pulsing @ 5Hz.</span>`;
      log.scrollTop = log.scrollHeight;
    }
    showToast("Alcohol threshold exceeded: Ignition lockout active!", "warning");
  } else {
    if (accel) {
      accel.textContent = "1.02 G (Normal)";
      accel.className = "font-bold text-emerald-400";
    }
    if (alcohol) {
      alcohol.textContent = "0.00 mg/L (Safe)";
      alcohol.className = "font-bold text-emerald-400";
    }
    if (log) {
      log.innerHTML += `<br>[${timeStr}] Telemetry system calibrated to baseline.`;
      log.scrollTop = log.scrollHeight;
    }
    showToast("Sensors reset to default operational state", "info");
  }
}

// KBC Quiz Simulator logic
function answerKbcQuiz(btn, isCorrect) {
  const feedback = document.getElementById("kbc-feedback");
  const options = document.querySelectorAll("#kbc-options button");
  options.forEach(b => b.disabled = true);

  if (isCorrect) {
    btn.classList.remove("bg-surface-container");
    btn.classList.add("bg-emerald-600", "text-white");
    if (feedback) feedback.innerHTML = `<span class="text-emerald-400 font-bold">✓ Sahi Jawab! Correct!</span> Queue is a FIFO data structure. Prize unlocked: ₹ 50,00,000!`;
    showToast("Correct answer! ₹ 50,00,000 won in KBC Simulator!", "success");
  } else {
    btn.classList.remove("bg-surface-container");
    btn.classList.add("bg-rose-600", "text-white");
    if (feedback) feedback.innerHTML = `<span class="text-rose-400 font-bold">✗ Incorrect.</span> The correct answer is B) Queue.`;
    showToast("Incorrect answer in KBC simulation!", "warning");
  }
}

// ==========================================
// Certificate Viewer Modal System
// ==========================================

function openCertificateModal(certId) {
  const cert = PORTFOLIO_DATA.certifications.find(c => c.id === certId);
  if (!cert) return;

  const modal = document.getElementById("cert-modal");
  const modalBody = document.getElementById("cert-modal-body");
  if (!modal || !modalBody) return;

  const skillsList = cert.skills.map(s => 
    `<span class="px-3 py-1 rounded-full bg-surface-container text-xs font-label-sm text-on-surface-variant border border-outline-variant/30">${s}</span>`
  ).join("");

  let certificatePreviewHtml = "";

  if (cert.pdfUrl) {
    certificatePreviewHtml = `
      <!-- Direct Official PDF Viewer Embed -->
      <div class="relative w-full rounded-2xl overflow-hidden border border-outline-variant/30 shadow-2xl bg-slate-900 mb-6">
        <div class="flex flex-wrap items-center justify-between px-4 py-3 bg-surface-container border-b border-outline-variant/20 gap-2">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-rose-400 text-xl">picture_as_pdf</span>
            <span class="text-xs sm:text-sm font-label-sm font-bold text-on-surface">${cert.title} (Official PDF)</span>
          </div>
          <div class="flex items-center gap-2">
            <a href="${encodeURI(cert.pdfUrl)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-on-primary text-xs font-label-sm font-semibold transition-all flex items-center gap-1">
              <span class="material-symbols-outlined text-sm">open_in_new</span> Open Fullscreen
            </a>
            <a href="${encodeURI(cert.pdfUrl)}" download class="px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface hover:bg-primary hover:text-on-primary text-xs font-label-sm font-semibold transition-all flex items-center gap-1">
              <span class="material-symbols-outlined text-sm">download</span> Download PDF
            </a>
          </div>
        </div>
        
        <!-- Embedded PDF Viewer -->
        <div class="w-full h-[450px] sm:h-[580px] bg-white relative">
          <iframe src="${encodeURI(cert.pdfUrl)}#toolbar=1&navpanes=0" class="w-full h-full border-0" title="${cert.title}"></iframe>
        </div>
      </div>
    `;
  } else {
    certificatePreviewHtml = `
      <!-- Certificate Preview Card -->
      <div class="relative bg-gradient-to-br from-[#161618] via-[#10131a] to-[#0b0e15] p-6 md:p-8 rounded-2xl border border-primary/40 shadow-2xl overflow-hidden mb-6">
        <div class="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div class="flex items-center justify-between border-b border-outline-variant/20 pb-4 mb-6">
          <div class="flex items-center gap-3">
            <div class="p-3 rounded-xl bg-primary/15 text-primary border border-primary/30">
              <span class="material-symbols-outlined text-2xl">${cert.icon}</span>
            </div>
            <div>
              <div class="text-[11px] font-label-sm text-outline uppercase tracking-widest">Verified Academic Certificate</div>
              <div class="text-lg font-bold text-on-surface font-headline-md">${cert.issuer}</div>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-label-sm font-semibold flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Verified
          </span>
        </div>

        <div class="text-center py-4 space-y-2">
          <p class="text-xs font-label-sm text-outline uppercase tracking-wider">This is proudly presented to</p>
          <h3 class="text-2xl md:text-3xl font-bold font-headline-md text-primary glow-text">${PORTFOLIO_DATA.profile.name}</h3>
          <p class="text-sm font-body-md text-on-surface-variant max-w-md mx-auto pt-2">for successfully demonstrating competency in</p>
          <h4 class="text-xl font-bold text-on-surface pt-1">${cert.title}</h4>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-outline-variant/20 pt-4 mt-6 text-xs font-label-sm">
          <div>
            <span class="text-outline block mb-1">CREDENTIAL ID</span>
            <span class="font-mono text-on-surface font-semibold">${cert.credentialId}</span>
          </div>
          <div class="sm:text-right">
            <span class="text-outline block mb-1">ISSUE DATE</span>
            <span class="text-on-surface font-semibold">${cert.date}</span>
          </div>
          ${cert.signatory ? `
          <div class="sm:col-span-2 pt-2 border-t border-outline-variant/10 text-left">
            <span class="text-outline block text-[10px] uppercase">Authorized Signatory</span>
            <span class="text-on-surface font-semibold text-xs">${cert.signatory}</span>
          </div>` : ''}
        </div>
      </div>
    `;
  }

  modalBody.innerHTML = `
    ${certificatePreviewHtml}

    <!-- Description & Skills -->
    <div class="space-y-4">
      <div>
        <h4 class="text-xs font-label-sm uppercase tracking-wider text-outline mb-2">Curriculum & Competencies</h4>
        <p class="text-sm font-body-md text-on-surface-variant leading-relaxed">${cert.description}</p>
      </div>

      <div>
        <h4 class="text-xs font-label-sm uppercase tracking-wider text-outline mb-2">Verified Skills & Tools</h4>
        <div class="flex flex-wrap gap-2">${skillsList}</div>
      </div>

      <div class="border-t border-outline-variant/20 pt-5 flex flex-wrap items-center justify-between gap-4">
        <a href="${cert.verifyUrl}" target="_blank" class="px-5 py-2.5 rounded bg-primary text-on-primary font-label-sm text-xs font-semibold hover:bg-primary-container transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(173,198,255,0.3)]">
          <span class="material-symbols-outlined text-sm">verified</span> Verify Online Credential
        </a>
        <button onclick="window.print()" class="px-4 py-2.5 rounded bg-surface-container border border-outline-variant/30 text-on-surface font-label-sm text-xs hover:border-primary transition-all flex items-center gap-2">
          <span class="material-symbols-outlined text-sm">download</span> Save / Print Certificate
        </button>
        <button onclick="copyToClipboard('${cert.credentialId}', 'Credential ID')" class="px-4 py-2.5 rounded bg-surface-container border border-outline-variant/30 text-on-surface font-label-sm text-xs hover:border-primary transition-all flex items-center gap-2">
          <span class="material-symbols-outlined text-sm">content_copy</span> Copy Credential ID
        </button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  requestAnimationFrame(() => modal.classList.add("modal-active"));
}

function closeCertificateModal() {
  const modal = document.getElementById("cert-modal");
  if (!modal) return;
  modal.classList.remove("modal-active");
  setTimeout(() => {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }, 300);
}

// ==========================================
// Email Pop-up Modal System
// ==========================================

function openEmailModal(e, defaultSubject = "") {
  if (e && e.preventDefault) e.preventDefault();

  const modal = document.getElementById("email-modal");
  const modalBody = document.getElementById("email-modal-body");
  if (!modal || !modalBody) return;

  const email = PORTFOLIO_DATA.profile.email;
  const encodedEmail = encodeURIComponent(email);
  const subjectText = defaultSubject || "Inquiry from Portfolio / Project Collaboration";
  const encodedSubject = encodeURIComponent(subjectText);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedEmail}&su=${encodedSubject}`;
  const outlookUrl = `https://outlook.live.com/owa/?path=/mail/action/compose&to=${encodedEmail}&subject=${encodedSubject}`;
  const mailtoUrl = `mailto:${email}?subject=${encodedSubject}`;

  modalBody.innerHTML = `
    <!-- Header -->
    <div class="flex items-center gap-3.5 mb-5">
      <div class="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary flex-shrink-0">
        <span class="material-symbols-outlined text-2xl">mail</span>
      </div>
      <div>
        <h3 class="text-xl md:text-2xl font-bold font-headline-md text-on-surface">Send an Email</h3>
        <p class="text-xs font-body-md text-outline">Choose your preferred email client or copy my address directly</p>
      </div>
    </div>

    <!-- Direct Email Address Card with Copy Button -->
    <div class="bg-surface-container-low p-4 rounded-xl border border-primary/20 flex items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-3 min-w-0">
        <span class="material-symbols-outlined text-primary text-xl flex-shrink-0">alternate_email</span>
        <div class="truncate">
          <p class="text-[10px] uppercase font-label-sm text-outline tracking-wider">Direct Email Address</p>
          <p class="text-sm md:text-base font-semibold font-mono text-on-surface select-all truncate">${email}</p>
        </div>
      </div>
      <button onclick="copyToClipboard('${email}', 'Email address')" class="px-3.5 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-on-primary border border-primary/30 transition-all flex items-center gap-1.5 text-xs font-label-sm font-semibold flex-shrink-0" title="Copy to Clipboard">
        <span class="material-symbols-outlined text-sm">content_copy</span> Copy
      </button>
    </div>

    <!-- Quick Subject Topic Selectors -->
    <div class="mb-5">
      <p class="text-xs font-label-sm uppercase tracking-wider text-outline mb-2.5">Select Purpose / Topic:</p>
      <div class="flex flex-wrap gap-2" id="email-topic-chips">
        <button type="button" onclick="setEmailTopic(this, '🤝 Project Collaboration / Hiring')" class="email-topic-chip active px-3 py-1.5 rounded-full text-xs font-label-sm bg-primary/15 text-primary border border-primary/40 hover:bg-primary/25 transition-all">
          🤝 Project Collaboration
        </button>
        <button type="button" onclick="setEmailTopic(this, '💼 Internship & Opportunity')" class="email-topic-chip px-3 py-1.5 rounded-full text-xs font-label-sm bg-surface-container text-on-surface-variant border border-outline-variant/30 hover:border-primary/40 hover:text-primary transition-all">
          💼 Internship Opportunity
        </button>
        <button type="button" onclick="setEmailTopic(this, '💡 General Engineering Query')" class="email-topic-chip px-3 py-1.5 rounded-full text-xs font-label-sm bg-surface-container text-on-surface-variant border border-outline-variant/30 hover:border-primary/40 hover:text-primary transition-all">
          💡 General Inquiry
        </button>
      </div>
    </div>

    <!-- Client Launch Options -->
    <div class="space-y-2.5 mb-5">
      <p class="text-xs font-label-sm uppercase tracking-wider text-outline mb-1">Open Directly In:</p>
      
      <!-- Gmail Web -->
      <a id="email-gmail-link" href="${gmailUrl}" target="_blank" class="w-full surface-card p-3.5 rounded-xl border border-outline-variant/20 flex items-center justify-between group hover:border-primary/50 hover:bg-primary/5 transition-all">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center">
            <span class="material-symbols-outlined text-lg">mail</span>
          </div>
          <div class="text-left">
            <p class="text-xs font-semibold text-on-surface font-label-sm group-hover:text-primary transition-colors">Gmail (Web Browser)</p>
            <p class="text-[11px] text-outline">Open compose window in Google Mail</p>
          </div>
        </div>
        <span class="material-symbols-outlined text-outline group-hover:text-primary text-base transition-colors">open_in_new</span>
      </a>

      <!-- Outlook Web -->
      <a id="email-outlook-link" href="${outlookUrl}" target="_blank" class="w-full surface-card p-3.5 rounded-xl border border-outline-variant/20 flex items-center justify-between group hover:border-primary/50 hover:bg-primary/5 transition-all">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
            <span class="material-symbols-outlined text-lg">mark_email_unread</span>
          </div>
          <div class="text-left">
            <p class="text-xs font-semibold text-on-surface font-label-sm group-hover:text-primary transition-colors">Outlook / Hotmail (Web)</p>
            <p class="text-[11px] text-outline">Open compose window in Outlook</p>
          </div>
        </div>
        <span class="material-symbols-outlined text-outline group-hover:text-primary text-base transition-colors">open_in_new</span>
      </a>

      <!-- Default App (Mailto) -->
      <a id="email-default-link" href="${mailtoUrl}" class="w-full surface-card p-3.5 rounded-xl border border-outline-variant/20 flex items-center justify-between group hover:border-primary/50 hover:bg-primary/5 transition-all">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <span class="material-symbols-outlined text-lg">devices</span>
          </div>
          <div class="text-left">
            <p class="text-xs font-semibold text-on-surface font-label-sm group-hover:text-primary transition-colors">Default Email App</p>
            <p class="text-[11px] text-outline">Apple Mail, Windows Mail, Thunderbird, etc.</p>
          </div>
        </div>
        <span class="material-symbols-outlined text-outline group-hover:text-primary text-base transition-colors">arrow_forward</span>
      </a>
    </div>

    <!-- Availability & Response Time -->
    <div class="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/20 flex items-center gap-3 text-xs text-outline font-body-md mb-4">
      <span class="material-symbols-outlined text-amber-400 text-lg flex-shrink-0">schedule</span>
      <span>Active response hours: <strong>9:00 AM – 6:00 PM IST</strong> (Phagwara / Jodhpur)</span>
    </div>

    <!-- Quick Message on Page Alternative -->
    <div class="pt-3 text-center border-t border-outline-variant/15">
      <button type="button" onclick="closeEmailModal(); document.getElementById('contact').scrollIntoView({behavior: 'smooth'});" class="text-xs font-label-sm text-outline hover:text-primary transition-colors flex items-center justify-center gap-1.5 mx-auto">
        <span class="material-symbols-outlined text-sm">edit_note</span> Or fill out the direct contact message form
      </button>
    </div>
  `;

  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  requestAnimationFrame(() => modal.classList.add("modal-active"));
}

function setEmailTopic(btn, topic) {
  document.querySelectorAll("#email-topic-chips .email-topic-chip").forEach(el => {
    el.classList.remove("active", "bg-primary/15", "text-primary", "border-primary/40");
    el.classList.add("bg-surface-container", "text-on-surface-variant", "border-outline-variant/30");
  });
  btn.classList.add("active", "bg-primary/15", "text-primary", "border-primary/40");
  btn.classList.remove("bg-surface-container", "text-on-surface-variant", "border-outline-variant/30");

  const email = PORTFOLIO_DATA.profile.email;
  const encodedEmail = encodeURIComponent(email);
  const encodedSubject = encodeURIComponent(topic);

  const gmailLink = document.getElementById("email-gmail-link");
  const outlookLink = document.getElementById("email-outlook-link");
  const defaultLink = document.getElementById("email-default-link");

  if (gmailLink) gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedEmail}&su=${encodedSubject}`;
  if (outlookLink) outlookLink.href = `https://outlook.live.com/owa/?path=/mail/action/compose&to=${encodedEmail}&subject=${encodedSubject}`;
  if (defaultLink) defaultLink.href = `mailto:${email}?subject=${encodedSubject}`;
}

function closeEmailModal() {
  const modal = document.getElementById("email-modal");
  if (!modal) return;
  modal.classList.remove("modal-active");
  setTimeout(() => {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }, 300);
}

// ==========================================
// Phone / WhatsApp Pop-up Modal System
// ==========================================

function openPhoneModal(e) {
  if (e && e.preventDefault) e.preventDefault();

  const modal = document.getElementById("phone-modal");
  const modalBody = document.getElementById("phone-modal-body");
  if (!modal || !modalBody) return;

  const phone = PORTFOLIO_DATA.profile.phone;
  const rawPhone = phone.replace(/[^0-9]/g, ""); // "917878316493"
  const telUrl = `tel:+${rawPhone}`;
  const whatsappUrl = `https://wa.me/${rawPhone}?text=${encodeURIComponent("Hi Mohit, I saw your portfolio and would love to connect!")}`;
  const smsUrl = `sms:+${rawPhone}`;

  modalBody.innerHTML = `
    <!-- Header -->
    <div class="flex items-center gap-3.5 mb-5">
      <div class="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 flex-shrink-0">
        <span class="material-symbols-outlined text-2xl">call</span>
      </div>
      <div>
        <h3 class="text-xl md:text-2xl font-bold font-headline-md text-on-surface">Call &amp; WhatsApp</h3>
        <p class="text-xs font-body-md text-outline">Direct phone communication and instant messaging</p>
      </div>
    </div>

    <!-- Direct Phone Number Card with Copy Button -->
    <div class="bg-surface-container-low p-4 rounded-xl border border-emerald-500/20 flex items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-3 min-w-0">
        <span class="material-symbols-outlined text-emerald-400 text-xl flex-shrink-0">phone_iphone</span>
        <div class="truncate">
          <p class="text-[10px] uppercase font-label-sm text-outline tracking-wider">Direct Phone Number</p>
          <p class="text-base md:text-lg font-semibold font-mono text-on-surface select-all">${phone}</p>
        </div>
      </div>
      <button onclick="copyToClipboard('${phone}', 'Phone number')" class="px-3.5 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white border border-emerald-500/30 transition-all flex items-center gap-1.5 text-xs font-label-sm font-semibold flex-shrink-0" title="Copy to Clipboard">
        <span class="material-symbols-outlined text-sm">content_copy</span> Copy
      </button>
    </div>

    <!-- Communication Launch Options -->
    <div class="space-y-2.5 mb-5">
      <p class="text-xs font-label-sm uppercase tracking-wider text-outline mb-1">Direct Actions:</p>
      
      <!-- WhatsApp Direct -->
      <a href="${whatsappUrl}" target="_blank" class="w-full surface-card p-3.5 rounded-xl border border-outline-variant/20 flex items-center justify-between group hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
            <span class="material-symbols-outlined text-lg">chat</span>
          </div>
          <div class="text-left">
            <p class="text-xs font-semibold text-on-surface font-label-sm group-hover:text-emerald-400 transition-colors">Chat on WhatsApp</p>
            <p class="text-[11px] text-outline">Open instant WhatsApp chat conversation</p>
          </div>
        </div>
        <span class="material-symbols-outlined text-outline group-hover:text-emerald-400 text-base transition-colors">open_in_new</span>
      </a>

      <!-- Direct Phone Call -->
      <a href="${telUrl}" class="w-full surface-card p-3.5 rounded-xl border border-outline-variant/20 flex items-center justify-between group hover:border-primary/50 hover:bg-primary/5 transition-all">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <span class="material-symbols-outlined text-lg">call</span>
          </div>
          <div class="text-left">
            <p class="text-xs font-semibold text-on-surface font-label-sm group-hover:text-primary transition-colors">Direct Voice Call</p>
            <p class="text-[11px] text-outline">Launch dialer on mobile or desktop phone app</p>
          </div>
        </div>
        <span class="material-symbols-outlined text-outline group-hover:text-primary text-base transition-colors">arrow_forward</span>
      </a>

      <!-- Send SMS -->
      <a href="${smsUrl}" class="w-full surface-card p-3.5 rounded-xl border border-outline-variant/20 flex items-center justify-between group hover:border-primary/50 hover:bg-primary/5 transition-all">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
            <span class="material-symbols-outlined text-lg">sms</span>
          </div>
          <div class="text-left">
            <p class="text-xs font-semibold text-on-surface font-label-sm group-hover:text-cyan-400 transition-colors">Send SMS / Text</p>
            <p class="text-[11px] text-outline">Open default text messaging app</p>
          </div>
        </div>
        <span class="material-symbols-outlined text-outline group-hover:text-cyan-400 text-base transition-colors">arrow_forward</span>
      </a>
    </div>

    <!-- Availability & Timezone Note -->
    <div class="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/20 flex items-center gap-3 text-xs text-outline font-body-md">
      <span class="material-symbols-outlined text-amber-400 text-lg flex-shrink-0">schedule</span>
      <span>Available for calls: <strong>9:00 AM – 6:00 PM IST</strong> (Phagwara / Jodhpur)</span>
    </div>
  `;

  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  requestAnimationFrame(() => modal.classList.add("modal-active"));
}

function closePhoneModal() {
  const modal = document.getElementById("phone-modal");
  if (!modal) return;
  modal.classList.remove("modal-active");
  setTimeout(() => {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }, 300);
}

// ==========================================
// Curriculum Vitae (CV) Modal System
// ==========================================

let cvPaperMode = false;

function openCvModal(e) {
  if (e && e.preventDefault) e.preventDefault();

  const modal = document.getElementById("cv-modal");
  const modalBody = document.getElementById("cv-modal-body");
  if (!modal || !modalBody) return;

  const cv = PORTFOLIO_DATA.cv;
  if (!cv) return;

  modalBody.innerHTML = `
    <!-- Top Action Control Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-outline-variant/25">
      <div class="flex items-center gap-2.5">
        <div class="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
          <span class="material-symbols-outlined text-xl">description</span>
        </div>
        <div>
          <h3 class="text-lg md:text-xl font-bold font-headline-md text-on-surface">Curriculum Vitae</h3>
          <p class="text-xs font-label-sm text-outline uppercase tracking-wider">Mohit Gehlot • CSE (AI/ML)</p>
        </div>
      </div>

      <!-- Quick Action Buttons -->
      <div class="flex flex-wrap items-center gap-2">
        <a href="${cv.pdfUrl || 'assets/Mohit_Gehlot_CV.pdf'}" download="Mohit_Gehlot_CV.pdf" class="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-label-sm font-semibold transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.3)]" title="Download Official CV PDF">
          <span class="material-symbols-outlined text-sm">download</span> Download PDF
        </a>
        <button onclick="printCv()" class="px-3.5 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-bright text-xs font-label-sm font-semibold transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(173,198,255,0.25)]" title="Print or Save as PDF">
          <span class="material-symbols-outlined text-sm">print</span> Print / Save
        </button>
        <a href="cv.html" target="_blank" class="px-3 py-2 rounded-lg bg-surface-container text-on-surface hover:text-primary hover:bg-surface-container-high border border-outline-variant/30 text-xs font-label-sm font-semibold transition-all flex items-center gap-1.5" title="Open Standalone CV in New Window">
          <span class="material-symbols-outlined text-sm">open_in_new</span> Open Fullpage
        </a>
        <button onclick="copyCvPlainText()" class="px-3 py-2 rounded-lg bg-surface-container text-on-surface hover:text-primary hover:bg-surface-container-high border border-outline-variant/30 text-xs font-label-sm font-semibold transition-all flex items-center gap-1.5" title="Copy ATS Plain Text">
          <span class="material-symbols-outlined text-sm">content_copy</span> Copy Text
        </button>
        <button onclick="toggleCvPaperMode()" id="cv-paper-mode-btn" class="px-3 py-2 rounded-lg bg-surface-container text-on-surface hover:text-primary hover:bg-surface-container-high border border-outline-variant/30 text-xs font-label-sm font-semibold transition-all flex items-center gap-1.5" title="Toggle Clean Paper / Obsidian Dark Theme">
          <span class="material-symbols-outlined text-sm">palette</span> <span id="cv-theme-mode-text">${cvPaperMode ? 'Dark Theme' : 'Paper Sheet'}</span>
        </button>
      </div>
    </div>

    <!-- CV Paper Document Container -->
    <div id="cv-document-container" class="${cvPaperMode ? 'cv-paper-light' : 'cv-paper-dark'} p-6 sm:p-10 rounded-2xl border border-outline-variant/30 transition-all shadow-xl space-y-6">
      
      <!-- 1. CV Header -->
      <div class="border-b-2 border-primary/40 pb-5">
        <h1 class="text-3xl sm:text-4xl font-bold font-headline-md tracking-tight ${cvPaperMode ? 'text-slate-900' : 'text-primary glow-text'}">
          ${cv.name}
        </h1>

        <!-- Contact Links Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 mt-3 text-xs sm:text-sm font-body-md ${cvPaperMode ? 'text-slate-700' : 'text-on-surface-variant'}">
          <div class="flex items-center gap-2">
            <span class="font-semibold ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">LinkedIn:</span>
            <a href="${cv.linkedin.url}" target="_blank" class="text-primary hover:underline truncate">${cv.linkedin.text}</a>
          </div>
          <div class="flex items-center gap-2">
            <span class="font-semibold ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Email:</span>
            <a href="mailto:${cv.email}" onclick="openEmailModal(event)" class="text-primary hover:underline truncate">${cv.email}</a>
          </div>
          <div class="flex items-center gap-2">
            <span class="font-semibold ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Github:</span>
            <a href="${cv.github.url}" target="_blank" class="text-primary hover:underline truncate">${cv.github.text}</a>
          </div>
          <div class="flex items-center gap-2">
            <span class="font-semibold ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Mobile:</span>
            <a href="tel:${cv.phone}" onclick="openPhoneModal(event)" class="text-primary hover:underline">${cv.phone}</a>
          </div>
          <div class="sm:col-span-2 flex items-center gap-2">
            <span class="font-semibold ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Hacker Rank:</span>
            <a href="${cv.hackerrank.url}" target="_blank" class="text-primary hover:underline truncate">${cv.hackerrank.text}</a>
          </div>
        </div>
      </div>

      <!-- 2. SKILLS Section -->
      <div>
        <div class="flex items-center gap-2 border-b border-outline-variant/30 pb-1.5 mb-3">
          <span class="material-symbols-outlined text-primary text-lg">code</span>
          <h2 class="text-base sm:text-lg font-bold font-headline-md uppercase tracking-wider ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Skills</h2>
        </div>
        <div class="space-y-2 text-xs sm:text-sm font-body-md ${cvPaperMode ? 'text-slate-800' : 'text-on-surface-variant'}">
          <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
            <span class="font-bold sm:min-w-[140px] ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Languages:</span>
            <span class="font-mono text-xs sm:text-sm ${cvPaperMode ? 'text-blue-800' : 'text-primary'}">${cv.skills.languages}</span>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
            <span class="font-bold sm:min-w-[140px] ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Web Technologies:</span>
            <span class="${cvPaperMode ? 'text-slate-800' : 'text-on-surface'}">${cv.skills.web}</span>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
            <span class="font-bold sm:min-w-[140px] ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Tools/Platforms:</span>
            <span class="${cvPaperMode ? 'text-slate-800' : 'text-on-surface'}">${cv.skills.tools}</span>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
            <span class="font-bold sm:min-w-[140px] ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Soft Skills:</span>
            <span class="${cvPaperMode ? 'text-slate-800' : 'text-on-surface'}">${cv.skills.soft}</span>
          </div>
        </div>
      </div>

      <!-- 3. PROJECTS Section -->
      <div>
        <div class="flex items-center gap-2 border-b border-outline-variant/30 pb-1.5 mb-3">
          <span class="material-symbols-outlined text-primary text-lg">deployed_code</span>
          <h2 class="text-base sm:text-lg font-bold font-headline-md uppercase tracking-wider ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Projects</h2>
        </div>

        <div class="space-y-5 text-xs sm:text-sm font-body-md">
          <!-- Project 1: IoT -->
          <div>
            <h3 class="font-bold text-sm sm:text-base ${cvPaperMode ? 'text-blue-900' : 'text-primary'} mb-2">
              ${cv.projects[0].title}
            </h3>
            <ul class="space-y-1.5 pl-4 list-disc ${cvPaperMode ? 'text-slate-800' : 'text-on-surface-variant'} marker:text-primary">
              ${cv.projects[0].points.map(pt => `<li>${pt}</li>`).join("")}
            </ul>
          </div>

          <!-- Project 2: KBC -->
          <div>
            <h3 class="font-bold text-sm sm:text-base ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'} mb-2">
              ${cv.projects[1].title}
            </h3>
            <ul class="space-y-1.5 pl-4 list-disc ${cvPaperMode ? 'text-slate-800' : 'text-on-surface-variant'} marker:text-primary">
              ${cv.projects[1].points.map(pt => `<li>${pt}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>

      <!-- 4. CERTIFICATES Section -->
      <div>
        <div class="flex items-center gap-2 border-b border-outline-variant/30 pb-1.5 mb-3">
          <span class="material-symbols-outlined text-primary text-lg">workspace_premium</span>
          <h2 class="text-base sm:text-lg font-bold font-headline-md uppercase tracking-wider ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Certificates</h2>
        </div>

        <div class="space-y-2 text-xs sm:text-sm font-body-md">
          ${cv.certificates.map(cert => `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between py-1 border-b border-outline-variant/10 gap-1">
              <span class="${cvPaperMode ? 'text-slate-900 font-medium' : 'text-on-surface'}">
                ${cert.name} | <span class="${cvPaperMode ? 'text-blue-800 font-semibold' : 'text-primary'}">${cert.issuer}</span>
              </span>
              <span class="text-xs font-mono font-semibold ${cvPaperMode ? 'text-slate-600' : 'text-outline'} sm:text-right">
                ${cert.date}
              </span>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- 5. EDUCATION Section -->
      <div>
        <div class="flex items-center gap-2 border-b border-outline-variant/30 pb-1.5 mb-3">
          <span class="material-symbols-outlined text-primary text-lg">school</span>
          <h2 class="text-base sm:text-lg font-bold font-headline-md uppercase tracking-wider ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Education</h2>
        </div>

        <div class="space-y-4 text-xs sm:text-sm font-body-md">
          <!-- LPU B.Tech -->
          <div class="flex flex-col sm:flex-row justify-between gap-1">
            <div>
              <div class="font-bold ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">${cv.education[0].institution}</div>
              <div class="${cvPaperMode ? 'text-slate-700' : 'text-on-surface-variant'}">${cv.education[0].degree}</div>
              <div class="${cvPaperMode ? 'text-red-800 font-semibold' : 'text-rose-400 font-semibold'}">${cv.education[0].field}</div>
            </div>
            <div class="sm:text-right text-xs font-mono font-semibold ${cvPaperMode ? 'text-slate-600' : 'text-outline'}">
              <div>${cv.education[0].location}</div>
              <div>${cv.education[0].duration}</div>
            </div>
          </div>

          <!-- School Intermediate -->
          <div class="flex flex-col sm:flex-row justify-between gap-1 pt-2 border-t border-outline-variant/10 border-l-2 border-red-700 pl-3">
            <div>
              <div class="font-bold ${cvPaperMode ? 'text-red-800' : 'text-rose-400'}">${cv.education[1].institution}</div>
              <div class="${cvPaperMode ? 'text-slate-700' : 'text-on-surface-variant'}">${cv.education[1].degree}</div>
              <div class="font-bold ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">Percentage: ${cv.education[1].percentage}</div>
            </div>
            <div class="sm:text-right text-xs font-mono font-semibold ${cvPaperMode ? 'text-slate-600' : 'text-outline'}">
              <div>${cv.education[1].location}</div>
              <div>${cv.education[1].duration}</div>
            </div>
          </div>

          <!-- School Matriculation -->
          <div class="flex flex-col sm:flex-row justify-between gap-1 pt-2 border-t border-outline-variant/10 border-l-2 border-red-700 pl-3">
            <div>
              <div class="font-bold ${cvPaperMode ? 'text-red-800' : 'text-rose-400'}">${cv.education[2].institution}</div>
              <div class="${cvPaperMode ? 'text-slate-700' : 'text-on-surface-variant'}">${cv.education[2].degree}</div>
              <div class="font-bold ${cvPaperMode ? 'text-slate-900' : 'text-on-surface'}">${cv.education[2].field}; Percentage: ${cv.education[2].percentage}</div>
            </div>
            <div class="sm:text-right text-xs font-mono font-semibold ${cvPaperMode ? 'text-slate-600' : 'text-outline'}">
              <div>${cv.education[2].location}</div>
              <div>${cv.education[2].duration}</div>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Bottom Actions -->
    <div class="flex flex-wrap items-center justify-between gap-3 pt-6 mt-6 border-t border-outline-variant/20">
      <div class="text-xs text-outline font-label-sm">
        Official Curriculum Vitae • Mohit Gehlot
      </div>
      <div class="flex items-center gap-2">
        <a href="${cv.pdfUrl || 'assets/Mohit_Gehlot_CV.pdf'}" download="Mohit_Gehlot_CV.pdf" class="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-label-sm font-semibold transition-all flex items-center gap-1.5 shadow-sm">
          <span class="material-symbols-outlined text-sm">download</span> Download PDF
        </a>
        <button onclick="printCv()" class="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-bright text-xs font-label-sm font-semibold transition-all flex items-center gap-1.5 shadow-[0_0_12px_rgba(173,198,255,0.25)]">
          <span class="material-symbols-outlined text-sm">print</span> Print / Save
        </button>
        <button onclick="closeCvModal()" class="px-4 py-2 rounded-lg bg-surface-container border border-outline-variant/30 text-on-surface hover:bg-surface-container-high text-xs font-label-sm transition-all">
          Close
        </button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  requestAnimationFrame(() => modal.classList.add("modal-active"));
}

function closeCvModal() {
  const modal = document.getElementById("cv-modal");
  if (!modal) return;
  modal.classList.remove("modal-active");
  setTimeout(() => {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }, 300);
}

function toggleCvPaperMode() {
  cvPaperMode = !cvPaperMode;
  const container = document.getElementById("cv-document-container");
  const modeText = document.getElementById("cv-theme-mode-text");
  
  if (container) {
    if (cvPaperMode) {
      container.classList.remove("cv-paper-dark");
      container.classList.add("cv-paper-light");
    } else {
      container.classList.remove("cv-paper-light");
      container.classList.add("cv-paper-dark");
    }
  }
  
  if (modeText) {
    modeText.textContent = cvPaperMode ? 'Dark Theme' : 'Paper Sheet';
  }
  
  // Re-render CV modal to update text colors properly
  openCvModal();
}

function printCv() {
  window.print();
}

function copyCvPlainText() {
  const cv = PORTFOLIO_DATA.cv;
  if (!cv) return;

  const plainText = `
Mohit Gehlot
LinkedIn: ${cv.linkedin.text} | Email: ${cv.email}
Github : ${cv.github.text} | Mobile: ${cv.phone}
Hacker Rank : ${cv.hackerrank.text}

SKILLS
Languages: ${cv.skills.languages}
Web Technologies: ${cv.skills.web}
Tools/Platforms: ${cv.skills.tools}
Soft Skills: ${cv.skills.soft}

PROJECTS
${cv.projects[0].title}
${cv.projects[0].points.map(p => `• ${p}`).join("\n")}

${cv.projects[1].title}
${cv.projects[1].points.map(p => `• ${p}`).join("\n")}

CERTIFICATES
${cv.certificates.map(c => `${c.name}| ${c.issuer} \t ${c.date}`).join("\n")}

EDUCATION
${cv.education[0].institution} \t ${cv.education[0].location}
${cv.education[0].degree} \t ${cv.education[0].duration}
${cv.education[0].field}

${cv.education[1].institution} \t ${cv.education[1].location}
${cv.education[1].degree} \t ${cv.education[1].duration}
Percentage: ${cv.education[1].percentage}

${cv.education[2].institution} \t ${cv.education[2].location}
${cv.education[2].degree} \t ${cv.education[2].duration}
${cv.education[2].field}; Percentage: ${cv.education[2].percentage}
`.trim();

  copyToClipboard(plainText, "Full CV Plain Text");
}

// Global modal escape and backdrop listeners
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProjectModal();
    closeCertificateModal();
    closeEmailModal();
    closePhoneModal();
    closeCvModal();
  }
});

