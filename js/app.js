/**
 * Mohit Gehlot - Main Application Logic & UI Interactions
 */

document.addEventListener("DOMContentLoaded", () => {
  initDynamicTyping();
  initScrollspyAndProgress();
  initMobileMenu();
  initBackToTop();
  initSkillsRenderer();
  initCertificationsFilter();
  initContactForm();
  initQuickCopyButtons();
});

// ==========================================
// 1. Hero Dynamic Typing Effect
// ==========================================
function initDynamicTyping() {
  const target = document.getElementById("hero-dynamic-text");
  if (!target) return;

  const roles = [
    "Computer Science & Engineering (AI/ML) Student",
    "Full-Stack & Python Developer",
    "IoT & Embedded Systems Engineer",
    "Algorithmic Problem Solver"
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 70;

  function typeLoop() {
    const currentRole = roles[roleIdx];
    
    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 35;
    } else {
      target.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 75;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2200; // Pause at end of text
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 400; // Pause before typing new text
    }

    setTimeout(typeLoop, typingSpeed);
  }

  typeLoop();
}

// ==========================================
// 2. Scrollspy & Reading Progress Bar
// ==========================================
function initScrollspyAndProgress() {
  const progressBar = document.getElementById("scroll-progress");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    // 1. Update progress bar
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (progressBar) progressBar.style.width = scrolled + "%";

    // 2. Scrollspy active link detection
    let currentSection = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (winScroll >= sectionTop && winScroll < sectionTop + sectionHeight) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("text-primary", "font-bold", "border-b-2", "border-primary");
      link.classList.add("text-on-surface-variant");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("text-primary", "font-bold", "border-b-2", "border-primary");
        link.classList.remove("text-on-surface-variant");
      }
    });
  }, { passive: true });
}

// ==========================================
// 3. Mobile Navigation Drawer
// ==========================================
function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (!menuBtn || !mobileDrawer) return;

  function toggleMenu() {
    const isExpanded = mobileDrawer.classList.contains("hidden");
    if (isExpanded) {
      mobileDrawer.classList.remove("hidden");
      document.body.classList.add("overflow-hidden");
    } else {
      mobileDrawer.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    }
  }

  menuBtn.addEventListener("click", toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    });
  });
}

// ==========================================
// 4. Back to Top Floating Action
// ==========================================
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ==========================================
// 5. Skills Grid Interactive Filter
// ==========================================
function initSkillsRenderer() {
  const filterContainer = document.getElementById("skills-filter-tabs");
  const gridContainer = document.getElementById("skills-grid-container");
  if (!gridContainer) return;

  // Render initial skills
  renderSkills("all");

  if (filterContainer) {
    const buttons = filterContainer.querySelectorAll("button");
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        buttons.forEach(b => {
          b.classList.remove("bg-primary", "text-on-primary");
          b.classList.add("bg-surface-container", "text-on-surface-variant");
        });
        btn.classList.remove("bg-surface-container", "text-on-surface-variant");
        btn.classList.add("bg-primary", "text-on-primary");

        const category = btn.getAttribute("data-category");
        renderSkills(category);
      });
    });
  }
}

function renderSkills(categoryFilter = "all") {
  const gridContainer = document.getElementById("skills-grid-container");
  if (!gridContainer) return;

  const categories = categoryFilter === "all" 
    ? PORTFOLIO_DATA.skills 
    : PORTFOLIO_DATA.skills.filter(s => s.category === categoryFilter);

  gridContainer.innerHTML = categories.map(cat => `
    <div class="surface-card p-6 rounded-xl border border-outline-variant/20 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 flex flex-col">
      <div class="flex items-start gap-4 mb-4">
        <div class="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20">
          <span class="material-symbols-outlined text-2xl">${cat.icon}</span>
        </div>
        <div>
          <h3 class="font-body-lg text-lg text-on-surface font-bold font-headline-md">${cat.name}</h3>
          <p class="font-body-md text-xs text-outline mt-0.5">${cat.description}</p>
        </div>
      </div>

      <div class="space-y-3 mt-2">
        ${cat.items.map(item => `
          <div class="p-2.5 rounded-lg bg-surface-container-low border border-outline-variant/15 flex items-center justify-between group hover:border-primary/30 transition-all">
            <div class="flex items-center gap-2.5">
              <span class="material-symbols-outlined text-primary text-base">${item.icon}</span>
              <div>
                <span class="text-sm font-semibold text-on-surface block font-body-md">${item.name}</span>
                <span class="text-[11px] text-outline block font-label-sm">${item.highlight}</span>
              </div>
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-label-sm uppercase tracking-wider bg-surface-container text-primary-fixed-dim border border-outline-variant/20">${item.level}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

// ==========================================
// 6. Certifications Filter & Dynamic Cards
// ==========================================
function initCertificationsFilter() {
  const filterBtns = document.querySelectorAll(".cert-filter-btn");
  const container = document.getElementById("certs-grid-container");
  if (!container) return;

  renderCertifications("all");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => {
        b.classList.remove("bg-primary", "text-on-primary");
        b.classList.add("bg-surface-container", "text-on-surface-variant");
      });
      btn.classList.remove("bg-surface-container", "text-on-surface-variant");
      btn.classList.add("bg-primary", "text-on-primary");

      const category = btn.getAttribute("data-category");
      renderCertifications(category);
    });
  });
}

function renderCertifications(category = "all") {
  const container = document.getElementById("certs-grid-container");
  if (!container) return;

  const list = category === "all" 
    ? PORTFOLIO_DATA.certifications 
    : PORTFOLIO_DATA.certifications.filter(c => c.category === category);

  container.innerHTML = list.map(cert => `
    <div class="surface-card p-6 rounded-xl border border-outline-variant/20 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 flex flex-col h-full group">
      <div class="flex items-start justify-between mb-4">
        <div class="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary/20 transition-colors">
          <span class="material-symbols-outlined text-2xl">${cert.icon}</span>
        </div>
        <span class="px-2.5 py-1 rounded bg-surface-container-high text-[11px] font-label-sm text-outline-variant uppercase tracking-wider font-semibold border border-outline-variant/20">
          ${cert.date}
        </span>
      </div>

      <h3 class="font-body-lg text-lg text-on-surface font-bold mb-1 font-headline-md">${cert.title}</h3>
      <p class="font-body-md text-xs text-primary-fixed-dim mb-3 font-semibold">${cert.issuer}</p>
      
      <p class="text-xs font-body-md text-on-surface-variant mb-4 line-clamp-2">${cert.description}</p>

      <div class="mt-auto space-y-3 pt-2">
        <div class="flex flex-wrap gap-1.5">
          ${cert.skills.slice(0, 3).map(s => `
            <span class="px-2 py-0.5 rounded bg-surface-container text-[10px] font-label-sm text-outline border border-outline-variant/20">${s}</span>
          `).join("")}
          ${cert.skills.length > 3 ? `<span class="px-2 py-0.5 rounded bg-surface-container text-[10px] font-label-sm text-outline">+${cert.skills.length - 3}</span>` : ''}
        </div>

        <button onclick="openCertificateModal('${cert.id}')" class="w-full py-2.5 rounded-lg bg-primary/10 text-primary font-label-sm text-xs font-semibold flex items-center justify-center gap-2 hover:bg-primary hover:text-on-primary transition-all border border-primary/20">
          <span class="material-symbols-outlined text-sm">visibility</span> View Certificate Details
        </button>
      </div>
    </div>
  `).join("");
}

// ==========================================
// 7. Contact Form Handler with Validation & Toast
// ==========================================
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const msgInput = document.getElementById("contact-message");
    const submitBtn = document.getElementById("contact-submit-btn");

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const message = msgInput ? msgInput.value.trim() : "";

    if (!name || !email || !message) {
      showToast("Please fill in all fields before submitting.", "warning");
      return;
    }

    // Email format regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast("Please enter a valid email address.", "warning");
      return;
    }

    // Disable button & animate loading
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="material-symbols-outlined text-sm animate-spin">sync</span> Sending Message...`;
    }

    setTimeout(() => {
      // Simulate successful delivery & prepare mailto fallback
      showToast(`Thank you, ${name}! Your message has been received.`, "success", 4500);

      // Reset form
      form.reset();

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span class="material-symbols-outlined text-sm">check</span> Message Sent!`;
        setTimeout(() => {
          submitBtn.innerHTML = `<span class="material-symbols-outlined text-sm">send</span> Send Message`;
        }, 3000);
      }
    }, 1200);
  });
}

// ==========================================
// 8. Quick Copy Email / Phone Buttons
// ==========================================
function initQuickCopyButtons() {
  const emailBtn = document.getElementById("copy-email-btn");
  const phoneBtn = document.getElementById("copy-phone-btn");

  if (emailBtn) {
    emailBtn.addEventListener("click", () => copyToClipboard(PORTFOLIO_DATA.profile.email, "Email address"));
  }
  if (phoneBtn) {
    phoneBtn.addEventListener("click", () => copyToClipboard(PORTFOLIO_DATA.profile.phone, "Phone number"));
  }
}
