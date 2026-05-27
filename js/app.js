/**
 * Puriphan Sawatudomphon - Core Portal Application Controller
 * Vanilla ES6, Intersection Observers, Typewriter rotating engine,
 * and Dual-mode Web3Forms Contact form.
 */

document.addEventListener("DOMContentLoaded", () => {
  // ================= 1. STATE & UTILITY HANDLERS =================
  const state = {
    apiKey: localStorage.getItem("web3forms_key") || "YOUR_WEB3FORMS_ACCESS_KEY",
    activeFilter: "all",
    theme: localStorage.getItem("theme") || "dark" // Default to sleek dark mode
  };

  // Toggle Theme helper
  const applyTheme = (themeName) => {
    const root = document.documentElement;
    if (themeName === "light") {
      root.classList.add("light");
    } else {
      root.classList.remove("light");
    }
    localStorage.setItem("theme", themeName);
    state.theme = themeName;
  };

  // Initialize Theme (Persisted choices or system preference)
  const initTheme = () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      applyTheme(savedTheme);
    } else {
      const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
      applyTheme(prefersLight ? "light" : "dark");
    }
  };
  initTheme();

  // Handle Theme Toggle Button Click
  const themeToggleBtn = document.getElementById("theme-toggle");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const nextTheme = state.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  // ================= 2. DOM POPULATION ENGINE =================
  const hydrateDOM = () => {
    const data = window.RESUME_DATA;
    if (!data) {
      console.error("Resume data not loaded properly.");
      return;
    }

    // Profile Details
    document.getElementById("hero-name").textContent = data.profile.name;
    document.getElementById("hero-bio").textContent = data.profile.bio;
    document.getElementById("about-long-bio").textContent = data.profile.bio;
    document.getElementById("profile-email-link").textContent = data.profile.email;
    document.getElementById("profile-email-link").href = `mailto:${data.profile.email}`;
    document.getElementById("profile-github").href = data.profile.github;
    document.getElementById("profile-linkedin").href = data.profile.linkedin;
    document.getElementById("profile-phone").href = `tel:${data.profile.phone.replace(/\s+/g, '')}`;
    
    const avatarImg = document.getElementById("profile-avatar");
    if (avatarImg && data.profile.avatar) {
      avatarImg.src = data.profile.avatar;
    }

    // Experience Timeline
    const timelineContainer = document.getElementById("experience-timeline");
    if (timelineContainer) {
      timelineContainer.innerHTML = data.experience.map(exp => `
        <div class="timeline-item reveal">
          <div class="timeline-dot"></div>
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-1 mb-2">
            <div>
              <h3 class="font-display font-semibold text-base text-text-dominant">${exp.role}</h3>
              <p class="text-xs text-primary-action-blue font-semibold">${exp.company} • ${exp.location}</p>
            </div>
            <span class="text-[10px] font-mono font-bold tracking-wider text-text-tertiary bg-surface-light/40 dark:bg-neutral-dark-medium/50 px-3 py-1 rounded-full self-start md:self-center">${exp.period}</span>
          </div>
          <ul class="flex flex-col gap-2 pl-4 list-disc text-sm text-text-secondary dark:text-text-tertiary">
            ${exp.bullets.map(b => `<li>${b}</li>`).join("")}
          </ul>
        </div>
      `).join("");
    }

    // Education Grid
    const educationContainer = document.getElementById("education-grid");
    if (educationContainer) {
      educationContainer.innerHTML = data.education.map(edu => `
        <div class="bg-white dark:bg-neutral-dark-medium border border-surface-light dark:border-neutral-dark-medium/50 p-6 shadow-sm reveal flex flex-col justify-between">
          <div class="flex flex-col gap-3">
            <span class="text-[10px] font-mono font-bold tracking-wider text-text-tertiary bg-surface-light/40 dark:bg-neutral-dark-medium/50 px-3 py-1 rounded-full self-start">${edu.period}</span>
            <h3 class="font-display font-semibold text-base text-text-dominant leading-snug">${edu.degree}</h3>
            <p class="text-xs text-primary-action-blue font-semibold">${edu.institution} • ${edu.location}</p>
            <p class="text-xs text-text-secondary dark:text-text-tertiary mt-1 leading-relaxed">${edu.details}</p>
          </div>
        </div>
      `).join("");
    }

    // Skills Sections
    const populateSkills = (skillsArray, containerId) => {
      const container = document.getElementById(containerId);
      if (container) {
        container.innerHTML = skillsArray.map(skill => `
          <div>
            <div class="flex items-center justify-between text-xs font-semibold">
              <span class="text-text-secondary dark:text-text-tertiary">${skill.name}</span>
              <span class="text-primary-action-blue font-mono">${skill.level}%</span>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" data-level="${skill.level}"></div>
            </div>
          </div>
        `).join("");
      }
    };
    populateSkills(data.skills.languages, "skills-languages");
    populateSkills(data.skills.frameworks, "skills-frameworks");
    populateSkills(data.skills.tools, "skills-tools");

    // Project Cards
    const projectsContainer = document.getElementById("projects-grid");
    if (projectsContainer) {
      projectsContainer.innerHTML = data.projects.map(proj => `
        <div class="project-card reveal" data-category="${proj.category}" data-id="${proj.id}">
          <div class="project-image-box">
            <!-- Simulated premium dashboard grid background rather than empty placeholder -->
            <div class="absolute inset-0 bg-gradient-to-tr from-primary-action-blue/20 to-purple-900/10 flex items-center justify-center p-6">
              <i class="fa-solid ${proj.id === 'wansom' ? 'fa-leaf' : proj.id === 'resume-builder' ? 'fa-address-card' : 'fa-chart-line'} text-primary-action-blue/40 text-6xl"></i>
            </div>
            ${proj.image ? `<img src="${proj.image}" alt="${proj.title}" class="project-thumbnail absolute inset-0 w-full h-full object-cover">` : ''}
            <div class="project-overlay">
              <span class="text-[9px] font-bold text-white uppercase tracking-widest bg-primary-action-blue px-3 py-1 rounded-full mb-1">${proj.categoryName}</span>
            </div>
          </div>
          <div class="p-5 flex flex-col justify-between flex-grow">
            <div class="flex flex-col gap-2">
              <h3 class="font-display font-semibold text-base text-text-dominant tracking-tight leading-tight">${proj.title}</h3>
              <p class="text-xs text-text-secondary dark:text-text-tertiary leading-relaxed line-clamp-3">${proj.tagline}</p>
            </div>
            <div class="flex flex-wrap gap-1.5 mt-4">
              ${proj.technologies.slice(0, 3).map(tech => `<span class="tech-tag">${tech}</span>`).join("")}
              ${proj.technologies.length > 3 ? `<span class="tech-tag">+${proj.technologies.length - 3}</span>` : ""}
            </div>
          </div>
        </div>
      `).join("");

      // Re-bind click event triggers to project cards
      document.querySelectorAll(".project-card").forEach(card => {
        card.addEventListener("click", () => {
          openProjectModal(card.getAttribute("data-id"));
        });
      });
    }
  };
  hydrateDOM();

  // ================= 3. TYPEWRITER GREETING ROTATOR =================
  const startTypewriter = () => {
    const data = window.RESUME_DATA;
    if (!data || !data.typewriter || data.typewriter.length === 0) return;
    
    const targetText = document.getElementById("typewriter-text");
    if (!targetText) return;

    let arrayIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
      const currentSentence = data.typewriter[arrayIndex];
      
      if (isDeleting) {
        targetText.textContent = currentSentence.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Deletes faster than types
      } else {
        targetText.textContent = currentSentence.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }

      if (!isDeleting && charIndex === currentSentence.length) {
        isDeleting = true;
        typingSpeed = 2000; // Delay before deleting
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        arrayIndex = (arrayIndex + 1) % data.typewriter.length;
        typingSpeed = 500; // Small delay before typing next sentence
      }

      setTimeout(type, typingSpeed);
    };

    type();
  };
  startTypewriter();

  // ================= 4. RESPONSIVE MOBILE MENU DRAWER =================
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");

  const toggleMobileMenu = (forceClose = false) => {
    const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    const nextState = forceClose ? false : !isOpen;

    mobileMenuBtn.setAttribute("aria-expanded", nextState ? "true" : "false");
    
    if (nextState) {
      document.body.classList.add("mobile-menu-active");
      mobileDrawer.style.transform = "translateX(0)";
      drawerBackdrop.classList.remove("hidden");
    } else {
      document.body.classList.remove("mobile-menu-active");
      mobileDrawer.style.transform = "translateX(100%)";
      drawerBackdrop.classList.add("hidden");
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => toggleMobileMenu());
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener("click", () => toggleMobileMenu(true));
  }
  
  // Close drawer on clicking links
  document.querySelectorAll(".mobile-nav-link").forEach(link => {
    link.addEventListener("click", () => toggleMobileMenu(true));
  });

  // Floating sticky nav header shrink on scroll
  const siteHeader = document.getElementById("site-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      siteHeader.classList.add("glass-nav-shrunk");
    } else {
      siteHeader.classList.remove("glass-nav-shrunk");
    }
  });

  // ================= 5. INTERSECTION OBSERVER REVEALS =================
  const initReveals = () => {
    const revealCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          
          // If the intersecting element is a progress bar wrapper, animate progress fills
          const fills = entry.target.querySelectorAll(".progress-bar-fill");
          fills.forEach(fill => {
            const level = fill.getAttribute("data-level");
            fill.style.width = `${level}%`;
          });
          
          observer.unobserve(entry.target);
        }
      });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
      root: null,
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll(".reveal").forEach(el => {
      revealObserver.observe(el);
    });
  };
  initReveals();

  // ================= 6. PROJECT FILTERS & MODALS =================
  const filterTabs = document.querySelectorAll(".filter-tab");
  const projectCards = document.querySelectorAll(".project-card");

  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      // Toggle active states on tabs
      filterTabs.forEach(t => {
        t.classList.remove("active", "bg-primary-action-blue", "text-white");
        t.classList.add("border-surface-light", "dark:border-neutral-dark-medium", "text-text-secondary", "dark:text-text-tertiary");
      });
      tab.classList.add("active", "bg-primary-action-blue", "text-white");
      tab.classList.remove("border-surface-light", "dark:border-neutral-dark-medium", "text-text-secondary", "dark:text-text-tertiary");

      const filterValue = tab.getAttribute("data-filter");
      state.activeFilter = filterValue;

      // Toggle cards visible classes
      projectCards.forEach(card => {
        const cat = card.getAttribute("data-category");
        if (filterValue === "all" || cat === filterValue) {
          card.style.display = "flex";
          // Re-trigger layout pass to fire entrances
          setTimeout(() => card.classList.add("visible"), 50);
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // Modal Dialog Handlers
  const projectModal = document.getElementById("project-modal");
  const closeModals = () => {
    projectModal.classList.add("hidden");
    projectModal.classList.remove("flex");
    document.body.classList.remove("modal-open");
  };

  const openProjectModal = (projId) => {
    const data = window.RESUME_DATA;
    const project = data.projects.find(p => p.id === projId);
    if (!project) return;

    document.getElementById("modal-eyebrow").textContent = project.categoryName;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-tagline").textContent = project.tagline;
    document.getElementById("modal-description").textContent = project.description;
    
    // Tech tags list
    const tagsContainer = document.getElementById("modal-tech-tags");
    tagsContainer.innerHTML = project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join("");
    
    // Bullets checklist items
    const bulletsContainer = document.getElementById("modal-bullets");
    bulletsContainer.innerHTML = project.bullets.map(b => `
      <li class="flex items-start gap-3 text-sm text-text-secondary dark:text-text-tertiary leading-relaxed">
        <i class="fa-solid fa-circle-check text-primary-action-blue mt-1 flex-shrink-0 text-xs"></i>
        <span>${b}</span>
      </li>
    `).join("");

    // Setup action buttons
    document.getElementById("modal-demo-link").href = project.demoLink;
    document.getElementById("modal-code-link").href = project.codeLink;

    // Display
    projectModal.classList.remove("hidden");
    projectModal.classList.add("flex");
    document.body.classList.add("modal-open");
  };

  document.getElementById("close-modal-btn").addEventListener("click", closeModals);
  document.getElementById("modal-backdrop").addEventListener("click", closeModals);

  // ================= 7. DUAL-MODE WEB3FORMS CONTACT FORM ENGINE =================
  const keyIndicator = document.getElementById("key-indicator");
  const keyStatusText = document.getElementById("key-status-text");
  const configureKeyBtn = document.getElementById("configure-key-btn");
  const keyConfigModal = document.getElementById("key-config-modal");
  const keyModalBackdrop = document.getElementById("key-modal-backdrop");
  const closeKeyModalBtn = document.getElementById("close-key-modal-btn");
  const keyInput = document.getElementById("modal-key-input");
  const saveKeyBtn = document.getElementById("save-key-btn");
  const clearKeyBtn = document.getElementById("clear-key-btn");

  const updateApiKeyUI = () => {
    const isDefault = state.apiKey === "YOUR_WEB3FORMS_ACCESS_KEY";
    
    if (isDefault) {
      keyIndicator.className = "w-3 h-3 rounded-full bg-amber-500 animate-pulse";
      keyStatusText.textContent = "Demo Mode Active";
      keyStatusText.className = "text-xs font-semibold uppercase tracking-wider text-amber-500";
      keyInput.value = "";
    } else {
      keyIndicator.className = "w-3 h-3 rounded-full bg-emerald-500 animate-pulse";
      keyStatusText.textContent = "Real Delivery Mode Ready";
      keyStatusText.className = "text-xs font-semibold uppercase tracking-wider text-emerald-500";
      keyInput.value = state.apiKey;
    }
  };
  updateApiKeyUI();

  // Modal open/close actions for key configurations
  const toggleKeyModal = (isOpen) => {
    if (isOpen) {
      keyConfigModal.classList.remove("hidden");
      keyConfigModal.classList.add("flex");
    } else {
      keyConfigModal.classList.add("hidden");
      keyConfigModal.classList.remove("flex");
    }
  };

  configureKeyBtn.addEventListener("click", () => toggleKeyModal(true));
  closeKeyModalBtn.addEventListener("click", () => toggleKeyModal(false));
  keyModalBackdrop.addEventListener("click", () => toggleKeyModal(false));

  saveKeyBtn.addEventListener("click", () => {
    const keyVal = keyInput.value.trim();
    if (keyVal) {
      state.apiKey = keyVal;
      localStorage.setItem("web3forms_key", keyVal);
      updateApiKeyUI();
      toggleKeyModal(false);
    }
  });

  clearKeyBtn.addEventListener("click", () => {
    state.apiKey = "YOUR_WEB3FORMS_ACCESS_KEY";
    localStorage.removeItem("web3forms_key");
    updateApiKeyUI();
    toggleKeyModal(false);
  });

  // Contact Form Submission capture
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");
  const formSubmitBtn = document.getElementById("form-submit-btn");
  const btnText = document.getElementById("btn-text");
  const btnIcon = document.getElementById("btn-icon");

  const demoAlertModal = document.getElementById("demo-alert-modal");
  const demoModalBackdrop = document.getElementById("demo-modal-backdrop");
  const closeDemoAlertBtn = document.getElementById("close-demo-alert-btn");

  const showFeedback = (message, statusType) => {
    formFeedback.classList.remove("hidden", "bg-emerald-500/10", "text-emerald-500", "bg-rose-500/10", "text-rose-500");
    if (statusType === "success") {
      formFeedback.classList.add("bg-emerald-500/10", "text-emerald-500");
      formFeedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    } else {
      formFeedback.classList.add("bg-rose-500/10", "text-rose-500");
      formFeedback.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <span>${message}</span>`;
    }
    formFeedback.classList.remove("hidden");
  };

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const subject = document.getElementById("form-subject").value.trim();
    const message = document.getElementById("form-message").value.trim();

    if (!name || !email || !subject || !message) {
      showFeedback("Please complete all inputs.", "error");
      return;
    }

    const isDemoMode = state.apiKey === "YOUR_WEB3FORMS_ACCESS_KEY";

    if (isDemoMode) {
      // In DEMO Mode: pop simulated data guide
      document.getElementById("demo-data-name").textContent = name;
      document.getElementById("demo-data-email").textContent = email;
      document.getElementById("demo-data-subject").textContent = subject;
      document.getElementById("demo-data-message").textContent = message;

      demoAlertModal.classList.remove("hidden");
      demoAlertModal.classList.add("flex");
      
      // Clear form
      contactForm.reset();
      showFeedback("Demonstration alert shown. See email data simulation details.", "success");
    } else {
      // In REAL Mode: push POST fetch request to Web3Forms
      btnText.textContent = "Sending Message...";
      formSubmitBtn.disabled = true;
      btnIcon.className = "fa-solid fa-circle-notch animate-spin ml-2 text-xs";

      const formData = {
        access_key: state.apiKey,
        name: name,
        email: email,
        subject: `Resume Contact: ${subject}`,
        message: message,
        from_name: "KMITL Portfolio Site"
      };

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData)
      })
      .then(async (response) => {
        let json = await response.json();
        if (response.status == 200) {
          showFeedback("Thank you! Your message was delivered to Puriphan's inbox.", "success");
          contactForm.reset();
        } else {
          console.error(json);
          showFeedback(json.message || "Failed to submit message to Web3Forms.", "error");
        }
      })
      .catch((error) => {
        console.error(error);
        showFeedback("A network interruption occurred. Please try again.", "error");
      })
      .finally(() => {
        btnText.textContent = "Submit Message";
        formSubmitBtn.disabled = false;
        btnIcon.className = "fa-solid fa-paper-plane ml-2 text-xs";
      });
    }
  });

  const closeDemoAlert = () => {
    demoAlertModal.classList.add("hidden");
    demoAlertModal.classList.remove("flex");
  };
  closeDemoAlertBtn.addEventListener("click", closeDemoAlert);
  demoModalBackdrop.addEventListener("click", closeDemoAlert);

  // ================= 8. SKELETON LOADER FADEOUT =================
  const loader = document.getElementById("loader");
  if (loader) {
    // Add brief artificial delay to ensure the layout completes dynamic rendering
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.classList.add("hidden");
      }, 500); // Wait for fadeout animation to complete before display:none
    }, 800);
  }
});
