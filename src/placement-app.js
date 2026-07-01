/**
 * Placement Portal - Client App Controller (v6/v7)
 */

function initApp() {
  // --- ELEMENTS CACHE ---
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");
  const sunIcon = themeToggle ? themeToggle.querySelector(".sun-icon") : null;
  const moonIcon = themeToggle ? themeToggle.querySelector(".moon-icon") : null;

  // Sidebar Role menus
  const navMenus = {
    guest: document.getElementById("nav-guest"),
    student: document.getElementById("nav-student"),
    recruiter: document.getElementById("nav-recruiter"),
    tpo: document.getElementById("nav-tpo"),
    admin: document.getElementById("nav-admin")
  };

  const roleSelectBox = document.getElementById("role-select-box");
  const profileAvatar = document.getElementById("profile-avatar");
  const profileName = document.getElementById("profile-name");
  const profileRole = document.getElementById("profile-role");
  const searchBar = document.getElementById("search-bar");

  // Dynamic Panels list
  const panels = document.querySelectorAll(".panel");
  const sidebarNavItems = document.querySelectorAll(".nav-item");

  // Global Session State
  let currentRole = "guest";
  let activePanel = "guest-home";

  // Calendar State (Defaulting to July 2026 for seed data)
  let calendarYear = 2026;
  let calendarMonth = 6; // 0-indexed (6 = July)

  // --- COMPANY TABS WIRING ---
  const compTabAboutBtn = document.getElementById("comp-tab-about-btn");
  const compTabReviewsBtn = document.getElementById("comp-tab-reviews-btn");
  const compTabJobsBtn = document.getElementById("comp-tab-jobs-btn");
  const compTabAbout = document.getElementById("comp-tab-about");
  const compTabReviews = document.getElementById("comp-tab-reviews");
  const compTabJobs = document.getElementById("comp-tab-jobs");

  function switchCompTab(activeTab) {
    if (!compTabAboutBtn || !compTabReviewsBtn || !compTabJobsBtn) return;
    [compTabAboutBtn, compTabReviewsBtn, compTabJobsBtn].forEach(b => {
      if (b) {
        b.style.background = "";
        b.style.borderColor = "";
      }
    });
    [compTabAbout, compTabReviews, compTabJobs].forEach(c => {
      if (c) c.style.display = "none";
    });

    if (activeTab === "about" && compTabAboutBtn && compTabAbout) {
      compTabAboutBtn.style.background = "rgba(29, 78, 216, 0.15)";
      compTabAboutBtn.style.borderColor = "var(--accent-primary)";
      compTabAbout.style.display = "block";
    } else if (activeTab === "reviews" && compTabReviewsBtn && compTabReviews) {
      compTabReviewsBtn.style.background = "rgba(29, 78, 216, 0.15)";
      compTabReviewsBtn.style.borderColor = "var(--accent-primary)";
      compTabReviews.style.display = "block";
    } else if (activeTab === "jobs" && compTabJobsBtn && compTabJobs) {
      compTabJobsBtn.style.background = "rgba(29, 78, 216, 0.15)";
      compTabJobsBtn.style.borderColor = "var(--accent-primary)";
      compTabJobs.style.display = "block";
    }
  }

  if (compTabAboutBtn) compTabAboutBtn.addEventListener("click", () => switchCompTab("about"));
  if (compTabReviewsBtn) compTabReviewsBtn.addEventListener("click", () => switchCompTab("reviews"));
  if (compTabJobsBtn) compTabJobsBtn.addEventListener("click", () => switchCompTab("jobs"));

  // --- THEME TOGGLE ---
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      body.classList.toggle("light-theme");
      const isLight = body.classList.contains("light-theme");
      if (sunIcon && moonIcon) {
        if (isLight) {
          sunIcon.style.display = "block";
          moonIcon.style.display = "none";
        } else {
          sunIcon.style.display = "none";
          moonIcon.style.display = "block";
        }
      }
      showToast(`Switched to ${isLight ? "Light" : "Dark"} Mode!`);
    });
  }

  // --- ROLE SWITCHING ---
  if (roleSelectBox) {
    roleSelectBox.addEventListener("change", (e) => {
      const role = e.target.value;
      currentRole = role;

      // Toggle back to guest button visibility
      const backToGuestContainer = document.getElementById("back-to-guest-home-container");
      if (backToGuestContainer) {
        backToGuestContainer.style.display = (role === "guest") ? "none" : "block";
      }

      // Toggle menu visibility
      Object.keys(navMenus).forEach(m => {
        const menuEl = navMenus[m];
        if (menuEl) {
          if (m === role) {
            menuEl.style.display = "block";
          } else {
            menuEl.style.display = "none";
          }
        }
      });

      // Update avatar cards
      if (role === "guest") {
        if (profileAvatar) {
          profileAvatar.textContent = "PM";
          profileAvatar.style.background = "linear-gradient(135deg, #475569 0%, #64748b 100%)";
        }
        if (profileName) profileName.textContent = "Guest Profile";
        if (profileRole) profileRole.textContent = "Visitor";
        const sContainer = document.getElementById("global-search-container");
        if (sContainer) sContainer.style.visibility = "hidden";
        switchPanel("guest-home");
      } else if (role === "student") {
        const profile = window.placementStore.getUserProfile();
        
        // Auto-initialize new profiles to avoid forced popup block
        if (profile.isNewProfile || profile.name === "Alex Mercer" || !profile.name) {
          profile.isNewProfile = false;
          profile.name = "Axit Kumar";
          profile.email = "axit.kumar.cse23@pmec.ac.in";
          profile.roll = "2301105080";
          profile.branch = "Computer Science and Engineering";
          profile.cgpa = "8.85";
          profile.backlogs = "0";
          profile.attendance = "92%";
          profile.eligible = true;
          window.placementStore.saveUserProfile(profile);

          const resData = window.placementStore.getResumeData();
          resData.name = profile.name;
          resData.email = profile.email;
          resData.degree = "B.Tech in Computer Science and Engineering";
          resData.cgpa = "8.85 / 10.0";
          window.placementStore.saveResumeData(resData);
          if (window.syncRoleStates) window.syncRoleStates("student");
        }

        // Sync profile details
        if (profileAvatar) {
          const initials = profile.name.split(" ").map(n => n.charAt(0)).join("").toUpperCase().slice(0, 2);
          profileAvatar.textContent = initials || "ST";
          profileAvatar.style.background = "linear-gradient(135deg, var(--accent-secondary) 0%, var(--accent-primary) 100%)";
        }
        if (profileName) profileName.textContent = profile.name;
        if (profileRole) profileRole.textContent = "Student";
        const sContainer = document.getElementById("global-search-container");
        if (sContainer) sContainer.style.visibility = "visible";
        switchPanel("student-dashboard");
      } else if (role === "recruiter") {
        if (profileAvatar) {
          profileAvatar.textContent = "RJ";
          profileAvatar.style.background = "linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-success) 100%)";
        }
        if (profileName) profileName.textContent = "Reliance Jio";
        if (profileRole) profileRole.textContent = "Recruiter";
        const sContainer = document.getElementById("global-search-container");
        if (sContainer) sContainer.style.visibility = "hidden";
        switchPanel("recruiter-profile");
      } else if (role === "tpo") {
        if (profileAvatar) {
          profileAvatar.textContent = "TP";
          profileAvatar.style.background = "linear-gradient(135deg, var(--accent-warning) 0%, var(--accent-danger) 100%)";
        }
        if (profileName) profileName.textContent = "Dr. S. K. Panda";
        if (profileRole) profileRole.textContent = "Officer (TPO)";
        const sContainer = document.getElementById("global-search-container");
        if (sContainer) sContainer.style.visibility = "hidden";
        switchPanel("tpo-approvals");
      } else if (role === "admin") {
        if (profileAvatar) {
          profileAvatar.textContent = "AD";
          profileAvatar.style.background = "linear-gradient(135deg, #111827 0%, #374151 100%)";
        }
        if (profileName) profileName.textContent = "Admin Root";
        if (profileRole) profileRole.textContent = "Administrator";
        const sContainer = document.getElementById("global-search-container");
        if (sContainer) sContainer.style.visibility = "hidden";
        switchPanel("admin-users");
      }

      showToast(`Session: Loaded ${role.toUpperCase()} environment.`);
    });
  }

  // --- PANEL ROUTING ---
  sidebarNavItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const targetPanel = item.getAttribute("data-panel");
      switchPanel(targetPanel);
    });
  });

  async function switchPanel(panelId) {
    activePanel = panelId;

    sidebarNavItems.forEach(item => {
      if (item.getAttribute("data-panel") === panelId) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    panels.forEach(panel => {
      if (panel.id === `panel-${panelId}`) {
        panel.classList.add("active");
      } else {
        panel.classList.remove("active");
      }
    });

    await renderPanelData(panelId);
  }

  async function renderPanelData(panelId) {
    switch (panelId) {
      case "portal-admin":
        if (window.renderPortalAdmin) await window.renderPortalAdmin();
        break;
      case "guest-home":
        await renderGuestHome();
        break;
      case "shared-jobs":
        await renderSharedJobs();
        break;
      case "shared-companies":
        await renderSharedCompanies();
        break;
      case "student-dashboard":
        await renderStudentDashboard();
        break;
      case "student-profile":
        await renderStudentProfile();
        break;
      case "student-resumes":
        await renderStudentResumes();
        break;
      case "student-prep":
        await renderStudentPrep();
        break;
      case "student-forum":
        await renderStudentForum();
        break;
      case "student-calendar":
        await renderStudentCalendar();
        break;
      case "recruiter-candidates":
        await renderRecruiterCandidates();
        break;
      case "tpo-approvals":
        await renderTpoApprovals();
        break;
      case "admin-users":
        await renderAdminUsers();
        break;
      default:
        break;
    }
  }

  // --- 1. PUBLIC GUEST PANELS ---
  
  async function renderGuestHome() {
    const stats = await window.placementStore.getStats();
    document.getElementById("pub-stat-placed").textContent = stats.placedCount + "+";
    document.getElementById("pub-stat-companies").textContent = stats.companiesVisited + "+";
    document.getElementById("pub-stat-highest").textContent = stats.highestPackage;
    document.getElementById("pub-stat-avg").textContent = stats.averagePackage;

    const events = await window.placementStore.getEvents();
    const container = document.getElementById("pub-upcoming-drives");
    
    if (events.length === 0) {
      container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No upcoming recruitment drives scheduled.</div>`;
      return;
    }

    container.innerHTML = events.slice(0, 3).map(ev => `
      <div class="stat-card" style="text-align: left; align-items: flex-start; background: var(--bg-card); padding: 1.5rem; gap: 0.5rem;">
        <span class="status-badge status-screening" style="font-size: 0.65rem;">Registering</span>
        <h3 style="color: var(--text-primary); font-size: 1.05rem; margin-top: 0.25rem;">${ev.title}</h3>
        <p style="font-size: 0.8rem; color: var(--text-secondary);">📅 Date: ${ev.date} | Venue: ${ev.venue}</p>
        <p style="font-size: 0.8rem; color: var(--accent-primary); font-weight: 600;">🎯 Limits: ${ev.eligibility}</p>
        <div style="display:flex; justify-content:space-between; width:100%; border-top: 1px solid var(--border-color); padding-top: 0.5rem; margin-top: 0.5rem; font-size: 0.75rem; color: var(--text-muted);">
          <span>Deadline: ${ev.deadline}</span>
          <span>Seats: ${ev.seats}</span>
        </div>
      </div>
    `).join("");
  }

  document.getElementById("hero-search-jobs-btn").addEventListener("click", () => {
    switchPanel("shared-jobs");
  });

  document.getElementById("hero-portal-login-btn").addEventListener("click", () => {
    roleSelectBox.value = "student";
    roleSelectBox.dispatchEvent(new Event("change"));
  });

  async function renderSharedJobs() {
    const jobs = await window.placementStore.getJobs();
    const query = searchBar ? searchBar.value.toLowerCase().trim() : "";
    const filterTypeEl = document.getElementById("pub-filter-type");
    const filterDeptEl = document.getElementById("pub-filter-dept");
    const type = filterTypeEl ? filterTypeEl.value.trim() : "";
    const dept = filterDeptEl ? filterDeptEl.value.trim() : "";

    const filtered = jobs.filter(job => {
      const matchesQuery = !query || 
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        (job.description || "").toLowerCase().includes(query);
      
      const matchesType = !type || job.type.toLowerCase() === type.toLowerCase();
      
      const jobDept = (job.department || "").toLowerCase().trim();
      const selDept = (dept || "").toLowerCase().trim();

      // Loose/smart department matching
      const matchesDept = !selDept || 
        jobDept === selDept ||
        jobDept.includes(selDept) ||
        selDept.includes(jobDept) ||
        (selDept.includes("cse") && jobDept.includes("computer science")) ||
        (selDept.includes("etc") && jobDept.includes("electronics")) ||
        (selDept.includes("electrical") && jobDept.includes("electrical")) ||
        (selDept.includes("mechanical") && jobDept.includes("mechanical")) ||
        (selDept.includes("civil") && jobDept.includes("civil")) ||
        (selDept.includes("automobile") && jobDept.includes("automobile")) ||
        (selDept.includes("chemical") && jobDept.includes("chemical")) ||
        (selDept.includes("metallurgy") && jobDept.includes("metallurgical"));

      return matchesQuery && matchesType && matchesDept;
    });

    const container = document.getElementById("pub-jobs-list");
    if (filtered.length === 0) {
      container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem;">No postings found matching current filter parameters.</div>`;
      return;
    }

    container.innerHTML = filtered.map(job => `
      <div class="job-card">
        <div class="job-card-header">
          <div class="company-logo" style="background: ${job.logoColor};">${job.logoText}</div>
          <span class="job-type-tag">${job.type}</span>
        </div>
        <div class="job-card-body">
          <h3 class="job-title">${job.title}</h3>
          <p class="job-company-name" style="cursor: pointer; color: var(--accent-primary); font-weight: 600;" onclick="openCompanyDetailModal('${job.company}')">${job.company}</p>
          <div class="job-meta-list" style="margin-top: 0.5rem;">
            <div class="job-meta-item">📍 <span>${job.location}</span></div>
            <div class="job-meta-item">🎓 <span>${(job.department || "General").split(" ")[0]} Eng.</span></div>
          </div>
        </div>
        <div class="job-card-footer" style="flex-direction: column; align-items: stretch; gap: 0.75rem;">
          <div style="display: flex; justify-content: space-between; font-size: 0.8rem; align-items: center;">
            <span style="color: var(--text-muted);">Deadline: ${job.deadline}</span>
            <strong style="color: var(--text-primary);">${job.salary}</strong>
          </div>
          <button class="btn btn-secondary btn-small job-apply-direct-btn" data-job-id="${job.id}">View & Apply</button>
        </div>
      </div>
    `).join("");

    // Wire clicks to open details
    document.querySelectorAll(".job-apply-direct-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const jobId = btn.getAttribute("data-job-id");
        openJobDetailModal(jobId);
      });
    });
  }

  window.openJobDetailModal = async function(jobId) {
    const jobs = await window.placementStore.getJobs();
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;

    // Populate fields
    document.getElementById("modal-company-logo").style.background = job.logoColor;
    document.getElementById("modal-company-logo").textContent = job.logoText;
    document.getElementById("modal-job-title").textContent = job.title;
    document.getElementById("modal-job-company").textContent = job.company;
    document.getElementById("modal-job-salary").textContent = job.salary;
    document.getElementById("modal-job-location").textContent = job.location;
    document.getElementById("modal-job-type").textContent = job.type;
    document.getElementById("modal-job-eligibility").textContent = job.eligibility;

    // Requirements bullets
    const reqsList = document.getElementById("modal-job-reqs");
    if (job.requirements && job.requirements.length > 0) {
      reqsList.innerHTML = job.requirements.map(req => `<li>${req}</li>`).join("");
    } else {
      reqsList.innerHTML = `<li>No specific requirements listed.</li>`;
    }

    // Description text
    document.getElementById("modal-job-desc").textContent = job.description || "";

    // Resume selection & Apply flow details
    const applySection = document.getElementById("apply-section");
    const submitBtn = document.getElementById("submit-application-btn");

    if (currentRole === "student") {
      applySection.style.display = "block";
      submitBtn.textContent = "Submit Application";
      submitBtn.className = "btn btn-primary";

      // Load resumes list
      const resumes = await window.placementStore.getResumes();
      const select = document.getElementById("apply-resume-select");
      if (resumes.length === 0) {
        select.innerHTML = `<option value="">-- No Resumes Uploaded --</option>`;
        submitBtn.disabled = true;
        submitBtn.onclick = function() {
          alert("Please build/upload a resume first before applying!");
        };
      } else {
        select.innerHTML = resumes.map(res => `<option value="${res.id}">${res.name} (${res.size})</option>`).join("");
        submitBtn.disabled = false;
        submitBtn.onclick = async function() {
          const resId = select.value;
          if (!resId) return;

          const app = await window.placementStore.addApplication(jobId, resId);
          if (app) {
            closeModal("job-detail-modal");
            showToast("Application submitted successfully!");
            await renderStudentDashboard();
          } else {
            showToast("You have already applied to this position!", "error");
          }
        };
      }
    } else {
      // Guest view
      applySection.style.display = "none";
      submitBtn.textContent = "Login to Apply";
      submitBtn.className = "btn btn-primary";
      submitBtn.disabled = false;
      submitBtn.onclick = function() {
        closeModal("job-detail-modal");
        roleSelectBox.value = "student";
        roleSelectBox.dispatchEvent(new Event("change"));
        showToast("Logged in as student. Please view jobs again to apply!");
      };
    }

    document.getElementById("job-detail-modal").classList.add("active");
  };

  const pubFilterType = document.getElementById("pub-filter-type");
  const pubFilterDept = document.getElementById("pub-filter-dept");

  if (pubFilterType) pubFilterType.addEventListener("change", renderSharedJobs);
  if (pubFilterDept) pubFilterDept.addEventListener("change", renderSharedJobs);

  // Calendar Controls
  const calPrevBtn = document.getElementById("calendar-prev-month");
  const calNextBtn = document.getElementById("calendar-next-month");

  if (calPrevBtn) {
    calPrevBtn.addEventListener("click", () => {
      calendarMonth--;
      if (calendarMonth < 0) {
        calendarMonth = 11;
        calendarYear--;
      }
      renderStudentCalendar();
    });
  }

  if (calNextBtn) {
    calNextBtn.addEventListener("click", () => {
      calendarMonth++;
      if (calendarMonth > 11) {
        calendarMonth = 0;
        calendarYear++;
      }
      renderStudentCalendar();
    });
  }
  
  if (searchBar) {
    searchBar.addEventListener("input", () => {
      if (activePanel === "shared-jobs") renderSharedJobs();
      if (activePanel === "shared-companies") renderSharedCompanies();
    });
  }

  async function renderSharedCompanies() {
    const jobs = await window.placementStore.getJobs();
    const query = searchBar.value.toLowerCase().trim();
    let companyNames = [...new Set(jobs.map(j => j.company))];

    if (query) {
      companyNames = companyNames.filter(name => name.toLowerCase().includes(query));
    }

    const container = document.getElementById("pub-companies-list");
    if (companyNames.length === 0) {
      container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem;">No companies found matching current search term.</div>`;
      return;
    }

    const companyCards = await Promise.all(companyNames.map(async name => {
      const cJobs = jobs.filter(j => j.company === name);
      const randomColor = cJobs[0].logoColor;
      const initials = name.charAt(0);
      const reviews = await window.placementStore.getCompanyReviews(name);
      
      return `
        <div class="job-card" style="cursor: pointer;" onclick="openCompanyDetailModal('${name}')">
          <div class="job-card-header">
            <div class="company-logo" style="background: ${randomColor};">${initials}</div>
            <span class="job-type-tag remote" style="text-transform: uppercase;">Active Partner</span>
          </div>
          <div class="job-card-body">
            <h3 class="job-title" style="margin-bottom: 0.5rem;">${name}</h3>
            <p style="font-size: 0.8rem; color: var(--text-muted); line-height: 1.4;">Active openings: ${cJobs.length} roles. Primary domain hires: Engineering, Operations, Analysis.</p>
          </div>
          <div class="job-card-footer" style="border-top: 1px solid var(--border-color); padding-top: 0.75rem; margin-top: 0.5rem; justify-content: space-between; align-items: center;">
            <span style="font-size: 0.75rem; color: var(--accent-success); font-weight:600;">★ ${reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : "N/A"} (${reviews.length} reviews)</span>
            <button class="btn btn-secondary btn-small">View Profile</button>
          </div>
        </div>
      `;
    }));

    container.innerHTML = companyCards.join("");
  }

  // --- COMPANY PROFILE DETAIL MODAL HANDLERS ---
  window.openCompanyDetailModal = async function(companyName) {
    const jobs = await window.placementStore.getJobs();
    const cJobs = jobs.filter(j => j.company.toLowerCase() === companyName.toLowerCase());
    if (cJobs.length === 0) return;

    // Company attributes based on seeded records
    const sampleComp = cJobs[0];
    const initial = companyName.charAt(0);

    document.getElementById("comp-modal-logo").style.background = sampleComp.logoColor;
    document.getElementById("comp-modal-logo").textContent = initial;
    document.getElementById("comp-modal-name").textContent = companyName;
    document.getElementById("comp-modal-location").textContent = `📍 ${sampleComp.location}`;

    // Industry and Description
    let industry = "Engineering & Operations";
    let aboutText = `${companyName} is an industry leader partner working closely with PMEC cell to recruit graduates.`;
    let hiringProcess = "Standard campus evaluation: 1. Online Aptitude Assessment, 2. Technical Panel Interview, 3. HR alignment.";

    if (companyName.toLowerCase().includes("jio") || companyName.toLowerCase().includes("airtel")) {
      industry = "Telecommunications & Networking";
      aboutText = `${companyName} provides high-speed broadband, cellular tower operations, and digital platforms infrastructure nationwide.`;
    } else if (companyName.toLowerCase().includes("tata steel") || companyName.toLowerCase().includes("sail") || companyName.toLowerCase().includes("jsw")) {
      industry = "Metallurgy & Steel Manufacturing";
      aboutText = `${companyName} operates heavy manufacturing blast furnaces, metal coil rolling mills, and material testing labs.`;
    } else if (companyName.toLowerCase().includes("l&t") || companyName.toLowerCase().includes("shapoorji")) {
      industry = "Civil Construction & Heavy Infrastructure";
      aboutText = `${companyName} constructs bridges, highways, real estate complexes, and high-voltage power networks.`;
    }

    document.getElementById("comp-modal-industry").textContent = industry;
    document.getElementById("comp-modal-about-text").textContent = aboutText;
    document.getElementById("comp-modal-hiring-process").textContent = hiringProcess;

    // Past placement records table
    const pastRecords = document.getElementById("comp-modal-past-records");
    pastRecords.innerHTML = `
      <tr><td>2023-24</td><td>12 Hired</td><td>₹7.5 LPA</td><td>₹5.8 LPA</td></tr>
      <tr><td>2024-25</td><td>18 Hired</td><td>₹9.6 LPA</td><td>₹6.4 LPA</td></tr>
      <tr><td>2025-26 (Active)</td><td>${cJobs.length + 2} Hired</td><td>${sampleComp.salary.split(" / ")[0]}</td><td>₹6.8 LPA</td></tr>
    `;

    // Active openings list tab
    const compJobsList = document.getElementById("comp-modal-jobs-list");
    compJobsList.innerHTML = cJobs.map(job => `
      <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.02); padding: 0.75rem 1rem; border-radius: 8px; border: var(--glass-border);">
        <div>
          <strong style="color:var(--text-primary); font-size:0.85rem;">${job.title}</strong>
          <span style="display:block; font-size:0.75rem; color:var(--text-muted);">${job.location} | ${job.salary}</span>
        </div>
        <button class="btn btn-primary btn-small comp-modal-apply-btn" data-job-id="${job.id}">Apply Now</button>
      </div>
    `).join("");

    document.querySelectorAll(".comp-modal-apply-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const jobId = btn.getAttribute("data-job-id");
        closeModal("company-detail-modal");
        openJobDetailModal(jobId);
      });
    });

    // Reviews tab
    await renderModalReviews(companyName);

    // Toggle Review Submission form based on role
    const reviewFormSection = document.getElementById("comp-modal-write-review-section");
    if (currentRole === "student") {
      reviewFormSection.style.display = "block";
      const profile = window.placementStore.getUserProfile();
      document.getElementById("comp-review-author-input").value = `${profile.name} (Student)`;
    } else {
      reviewFormSection.style.display = "none";
    }

    // Default to "About" tab
    switchCompTab("about");

    // Clear submission input text
    document.getElementById("comp-review-text-input").value = "";

    // Unbind / Bind submit handler to prevent multi-submit bugs
    const reviewForm = document.getElementById("comp-review-submit-form");
    reviewForm.onsubmit = async function(e) {
      e.preventDefault();
      const rating = document.getElementById("comp-review-rating-input").value;
      const text = document.getElementById("comp-review-text-input").value.trim();
      const author = document.getElementById("comp-review-author-input").value;

      await window.placementStore.addCompanyReview(companyName, rating, text, author);
      await renderModalReviews(companyName);
      document.getElementById("comp-review-text-input").value = "";
      showToast("Company review posted!");
      
      // Update Companies catalog card numbers
      await renderSharedCompanies();
    };

    document.getElementById("company-detail-modal").classList.add("active");
  };

  async function renderModalReviews(companyName) {
    const reviews = await window.placementStore.getCompanyReviews(companyName);
    const reviewsList = document.getElementById("comp-modal-reviews-list");
    const avgRatingText = document.getElementById("comp-modal-avg-rating");

    if (reviews.length === 0) {
      reviewsList.innerHTML = `<div style="text-align: center; color: var(--text-muted); font-size: 0.8rem; padding: 1.5rem;">No reviews posted yet. Be the first to share your interview experience!</div>`;
      avgRatingText.textContent = "★ N/A";
      return;
    }

    const averageRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1);
    avgRatingText.textContent = `★ ${averageRating} / 5.0 (${reviews.length} reviews)`;

    reviewsList.innerHTML = reviews.map(r => {
      const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
      return `
        <div style="background: rgba(255,255,255,0.03); padding:0.75rem 1rem; border-radius:8px; border: var(--glass-border);">
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:var(--text-muted); margin-bottom: 0.25rem;">
            <strong>${r.author}</strong>
            <span style="color:var(--accent-warning); font-weight:700;">${stars}</span>
          </div>
          <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.4;">${r.text}</p>
          <span style="font-size: 0.65rem; color: var(--text-muted); display: block; margin-top: 0.25rem;">Reviewed: ${new Date(r.date).toLocaleDateString()}</span>
        </div>
      `;
    }).join("");
  }


  // --- 2. STUDENT WORKSPACE PANELS ---

  async function renderStudentDashboard() {
    const profile = await window.placementStore.fetchUserProfileFromServer();
    document.getElementById("student-welcome-title").textContent = `Welcome back, ${profile.name}!`;
    document.getElementById("profile-progress-bar").style.width = profile.profileComplete + "%";
    document.getElementById("profile-progress-text").textContent = profile.profileComplete + "%";
    document.getElementById("student-attendance-value").textContent = profile.attendance;

    // Load academic credential summary elements
    const dashRoll = document.getElementById("dash-student-roll");
    const dashBranch = document.getElementById("dash-student-branch");
    const dashCgpa = document.getElementById("dash-student-cgpa");
    const dashElig = document.getElementById("dash-student-eligible");

    if (dashRoll) dashRoll.textContent = profile.roll || "Unset";
    if (dashBranch) {
      if (profile.branch) {
        dashBranch.textContent = profile.branch.replace("Engineering", "Eng.");
      } else {
        dashBranch.textContent = "Unset";
      }
    }
    if (dashCgpa) dashCgpa.textContent = profile.cgpa ? `${profile.cgpa} / 10.0` : "Unset";
    if (dashElig) {
      dashElig.textContent = profile.eligible ? "Verified Eligible" : "Suspended / Ineligible";
      dashElig.className = profile.eligible ? "status-badge status-placed" : "status-badge status-rejected";
    }

    // Load notices
    const notices = await window.placementStore.getNotices();
    const feed = document.getElementById("student-notices-feed");
    
    if (notices.length === 0) {
      feed.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 1.5rem;">No active TPO alerts.</div>`;
    } else {
      feed.innerHTML = notices.map(n => `
        <div class="notice-card ${n.type || 'drive'}">
          <div class="notice-header">
            <span class="notice-badge ${n.type || 'drive'}">${n.type || 'drive'}</span>
            <span class="notice-date">${new Date(n.date).toLocaleDateString()}</span>
          </div>
          <h3 class="notice-title-text">${n.title}</h3>
          <p class="notice-body-text">${n.text}</p>
        </div>
      `).join("");
    }

    // Placed offers
    const apps = await window.placementStore.getApplications();
    const offerLetterBox = document.getElementById("offer-letter-box");
    const placedApps = apps.filter(a => a.status === "Offer Extended");
    
    if (placedApps.length === 0) {
      offerLetterBox.innerHTML = `<p style="font-size: 0.8rem; color: var(--text-muted);">No placement offers received yet.</p>`;
    } else {
      offerLetterBox.innerHTML = placedApps.map(a => `
        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(16, 185, 129, 0.05); padding: 0.75rem 1rem; border-radius: 8px; border: 1px solid rgba(16, 185, 129, 0.2);">
          <div>
            <strong style="color: var(--text-primary); font-size: 0.85rem; display:block;">${a.jobTitle}</strong>
            <span style="font-size: 0.75rem; color: var(--text-muted);">${a.company}</span>
          </div>
          <button class="btn btn-primary btn-small" onclick="alert('Downloading offer letter from ${a.company}...');">Download Offer Letter</button>
        </div>
      `).join("");
    }
  }

  async function renderStudentProfile() {
    const profile = await window.placementStore.fetchUserProfileFromServer();
    document.getElementById("profile-edit-name").value = profile.name;
    document.getElementById("profile-edit-email").value = profile.email;
    document.getElementById("profile-edit-roll").value = profile.roll;
    document.getElementById("profile-edit-branch").value = profile.branch;
    document.getElementById("profile-edit-cgpa").value = profile.cgpa;
    document.getElementById("profile-edit-backlogs").value = profile.backlogs;

    const resData = await window.placementStore.getResumeData();
    document.getElementById("profile-edit-github").value = resData.github || "";
    document.getElementById("profile-edit-linkedin").value = resData.linkedin || "";
    document.getElementById("profile-edit-portfolio").value = resData.portfolio || "";

    await renderCertificates();
  }

  // Submit Profile Form
  document.getElementById("student-profile-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const profile = window.placementStore.getUserProfile();
    profile.name = document.getElementById("profile-edit-name").value.trim();
    profile.email = document.getElementById("profile-edit-email").value.trim();
    profile.cgpa = document.getElementById("profile-edit-cgpa").value.trim();
    profile.backlogs = document.getElementById("profile-edit-backlogs").value;

    await window.placementStore.saveUserProfile(profile);

    const resData = await window.placementStore.getResumeData();
    resData.name = profile.name;
    resData.email = profile.email;
    resData.github = document.getElementById("profile-edit-github").value.trim();
    resData.linkedin = document.getElementById("profile-edit-linkedin").value.trim();
    resData.portfolio = document.getElementById("profile-edit-portfolio").value.trim();
    await window.placementStore.saveResumeData(resData);

    // Update global sidebar profile
    profileName.textContent = profile.name;
    
    if (window.syncRoleStates) window.syncRoleStates("student");
    showToast("Profile credentials updated successfully!");
  });

  const saveStudentToDatabase = async (studentPayload) => {
    try {
      await fetch('/api/portal/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roll: studentPayload.roll,
          name: studentPayload.name,
          email: studentPayload.email,
          branch: studentPayload.branch === "CSE" ? "Computer Science" : (studentPayload.branch === "IT" ? "Information Technology" : (studentPayload.branch === "ETC" ? "Electronics" : (studentPayload.branch === "ME" ? "Mechanical" : (studentPayload.branch === "CE" ? "Civil" : studentPayload.branch)))),
          cgpa: parseFloat(studentPayload.cgpa) || 8.5,
          backlogs: parseInt(studentPayload.backlogs) || 0,
          attendance: parseInt(studentPayload.attendance) || 85,
          status: 'Active'
        })
      });
    } catch (err) {
      console.error("Failed to persist student to MySQL database: ", err);
    }
  };

  // Initial Student Registration Form Submit
  const regForm = document.getElementById("student-reg-form");
  if (regForm) {
    regForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("reg-student-name").value.trim();
      const roll = document.getElementById("reg-student-roll").value.trim();
      const cgpa = document.getElementById("reg-student-cgpa").value.trim();
      const email = document.getElementById("reg-student-email").value.trim();
      const branch = document.getElementById("reg-student-branch").value;
      const backlogs = document.getElementById("reg-student-backlogs").value;
      const github = document.getElementById("reg-student-github").value.trim();
      const linkedin = document.getElementById("reg-student-linkedin").value.trim();
      const portfolio = document.getElementById("reg-student-portfolio").value.trim();
      const attendance = document.getElementById("reg-student-attendance").value.trim();
      const eligibleVal = document.getElementById("reg-student-eligible").value;

      const profile = {
        name,
        email,
        roll,
        branch,
        cgpa,
        backlogs: backlogs || "0",
        attendance: attendance || "85%",
        profileComplete: 90,
        eligible: eligibleVal === "true" || eligibleVal === true,
        isNewProfile: false,
        online_registered: true
      };

      await window.placementStore.saveUserProfile(profile);
      await saveStudentToDatabase(profile);

      // Sync resume builder
      const resData = await window.placementStore.getResumeData();
      resData.name = name;
      resData.email = email;
      resData.degree = `B.Tech in ${branch}`;
      resData.cgpa = `${cgpa} / 10.0`;
      resData.github = github;
      resData.linkedin = linkedin;
      resData.portfolio = portfolio;
      await window.placementStore.saveResumeData(resData);

      // Update avatar and labels
      if (profileAvatar) {
        const initials = name.split(" ").map(n => n.charAt(0)).join("").toUpperCase().slice(0, 2);
        profileAvatar.textContent = initials || "ST";
        profileAvatar.style.background = "linear-gradient(135deg, var(--accent-secondary) 0%, var(--accent-primary) 100%)";
      }
      if (profileName) profileName.textContent = name;
      if (profileRole) profileRole.textContent = "Student";
      
      const sContainer = document.getElementById("global-search-container");
      if (sContainer) sContainer.style.visibility = "visible";

      // Hide modal
      document.getElementById("student-registration-modal").classList.remove("active");
      
      if (window.syncRoleStates) window.syncRoleStates("student");
      
      // Load student panels
      switchPanel("student-dashboard");
      showToast(`Welcome to PMEC Portal, ${name}!`);
    });
  }

  async function renderCertificates() {
    const certs = await window.placementStore.getCertificates();
    const list = document.getElementById("student-certificates-list");

    if (certs.length === 0) {
      list.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted); padding: 1.5rem;">No verified credentials added.</td></tr>`;
      return;
    }

    list.innerHTML = certs.map(c => `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td>${c.issuer}</td>
        <td><span class="status-badge status-applied" style="padding: 0.15rem 0.5rem; font-size: 0.75rem;">${c.category}</span></td>
        <td style="text-align: right;">
          <button class="btn btn-danger btn-small" onclick="deleteStudentCertificate('${c.id}')">Delete</button>
        </td>
      </tr>
    `).join("");
  }

  window.deleteStudentCertificate = async function(id) {
    if (confirm("Delete certificate credentials logs?")) {
      await window.placementStore.deleteCertificate(id);
      await renderCertificates();
      showToast("Certificate deleted.", "error");
    }
  };

  document.getElementById("add-certificate-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("cert-title-input").value.trim();
    const issuer = document.getElementById("cert-issuer-input").value.trim();
    const category = document.getElementById("cert-category-input").value;

    await window.placementStore.addCertificate(name, issuer, category);
    document.getElementById("add-certificate-form").reset();
    await renderCertificates();
    showToast("Certificate logged successfully!");
  });

  // --- RESUME BUILDER ---
  let selectedTemplate = "classic";
  const templateCards = document.querySelectorAll(".resume-template-card");
  
  templateCards.forEach(card => {
    card.addEventListener("click", () => {
      templateCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      selectedTemplate = card.getAttribute("data-template");
      refreshResumePreview();
      showToast(`Selected Template: ${selectedTemplate}`);
    });
  });

  async function renderStudentResumes() {
    const data = await window.placementStore.getResumeData();
    document.getElementById("res-form-name").value = data.name;
    document.getElementById("res-form-email").value = data.email;
    document.getElementById("res-form-phone").value = data.phone;
    document.getElementById("res-form-address").value = data.address;
    document.getElementById("res-form-linkedin").value = data.linkedin;
    document.getElementById("res-form-github").value = data.github;
    document.getElementById("res-form-degree").value = data.degree;
    document.getElementById("res-form-cgpa").value = data.cgpa;
    document.getElementById("res-form-skills").value = data.skills;
    document.getElementById("res-form-experience").value = data.experience;
    document.getElementById("res-form-projects").value = data.projects;

    await refreshResumePreview();
  }

  document.getElementById("save-resume-btn-field").addEventListener("click", async () => {
    const data = {
      name: document.getElementById("res-form-name").value.trim(),
      email: document.getElementById("res-form-email").value.trim(),
      phone: document.getElementById("res-form-phone").value.trim(),
      address: document.getElementById("res-form-address").value.trim(),
      linkedin: document.getElementById("res-form-linkedin").value.trim(),
      github: document.getElementById("res-form-github").value.trim(),
      degree: document.getElementById("res-form-degree").value.trim(),
      cgpa: document.getElementById("res-form-cgpa").value.trim(),
      skills: document.getElementById("res-form-skills").value.trim(),
      experience: document.getElementById("res-form-experience").value.trim(),
      projects: document.getElementById("res-form-projects").value.trim(),
    };
    await window.placementStore.saveResumeData(data);
    await refreshResumePreview();
    showToast("Resume template preview reloaded.");
  });

  async function refreshResumePreview() {
    const data = await window.placementStore.getResumeData();
    const preview = document.getElementById("resume-print-area");
    preview.className = `resume-preview-panel resume-${selectedTemplate}`;

    const contactStr = `${data.phone} | ${data.email} | ${data.address}`;
    const linkStr = `${data.linkedin ? 'LinkedIn: ' + data.linkedin : ''} ${data.github ? ' | GitHub: ' + data.github : ''}`;

    let html = "";
    if (selectedTemplate === "classic") {
      html = `
        <div class="resume-header">
          <h1 style="font-size: 1.8rem; margin-bottom: 0.25rem;">${data.name}</h1>
          <p style="font-size: 0.8rem; color: #475569 !important;">${contactStr}</p>
          <p style="font-size: 0.8rem; color: #475569 !important; font-weight: 500;">${linkStr}</p>
        </div>
        <div class="resume-section-title">Education</div>
        <div class="resume-grid">
          <div style="display:flex; justify-content:space-between; font-size:0.85rem; font-weight:600;">
            <span>${data.degree}</span>
            <span>CGPA: ${data.cgpa}</span>
          </div>
          <div style="font-size: 0.8rem; font-style:italic;">Parala Maharaja Engineering College, Berhampur</div>
        </div>
        <div class="resume-section-title">Technical Skills</div>
        <div style="font-size: 0.85rem; text-align: left; margin-top: 0.25rem;">${data.skills}</div>
        <div class="resume-section-title">Work Experience</div>
        <div style="font-size:0.85rem; text-align:left; white-space:pre-wrap; margin-top:0.25rem;">${data.experience}</div>
        <div class="resume-section-title">Projects</div>
        <div style="font-size:0.85rem; text-align:left; white-space:pre-wrap; margin-top:0.25rem;">${data.projects}</div>
      `;
    } else if (selectedTemplate === "modern") {
      html = `
        <div class="resume-sidebar">
          <h1 style="font-size: 1.6rem; color: #1e3a8a !important; line-height: 1.2;">${data.name.split(" ")[0]}<br>${data.name.split(" ")[1] || ""}</h1>
          <div style="border-bottom: 2px solid #cbd5e1; margin: 1rem 0;"></div>
          <p style="font-size: 0.75rem; margin-bottom: 0.5rem; word-break: break-all;"><strong>📞</strong> ${data.phone}</p>
          <p style="font-size: 0.75rem; margin-bottom: 0.5rem; word-break: break-all;"><strong>✉</strong> ${data.email}</p>
          <p style="font-size: 0.75rem; margin-bottom: 0.5rem; word-break: break-all;"><strong>📍</strong> ${data.address}</p>
          <p style="font-size: 0.75rem; margin-bottom: 0.5rem; word-break: break-all;"><strong>🔗</strong> ${data.linkedin || ""}</p>
          <p style="font-size: 0.75rem; margin-bottom: 0.5rem; word-break: break-all;"><strong>🖿</strong> ${data.github || ""}</p>
          
          <div class="resume-section-title">Skills</div>
          <p style="font-size: 0.75rem; line-height: 1.4;">${data.skills.split(",").join("<br>")}</p>
        </div>
        <div class="resume-main">
          <div class="resume-section-title" style="margin-top: 0;">Education</div>
          <strong style="font-size: 0.85rem;">${data.degree}</strong>
          <p style="font-size: 0.8rem; margin: 0.1rem 0 0 0;">Parala Maharaja Engineering College</p>
          <p style="font-size: 0.8rem; font-weight:600; color: #1e3a8a !important;">CGPA: ${data.cgpa}</p>
          
          <div class="resume-section-title">Professional Experience</div>
          <div style="font-size:0.8rem; white-space:pre-wrap; line-height:1.4;">${data.experience}</div>
          
          <div class="resume-section-title">Key Projects</div>
          <div style="font-size:0.8rem; white-space:pre-wrap; line-height:1.4;">${data.projects}</div>
        </div>
      `;
    } else {
      // Creative splash
      html = `
        <div style="background: #f1f5f9; padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem;">
          <h1 style="font-size: 2rem; color: #0891b2 !important; margin: 0;">${data.name}</h1>
          <p style="margin: 0.25rem 0 0 0; font-size: 0.85rem; font-weight: 500; color: #475569 !important;">${contactStr} | ${linkStr}</p>
        </div>
        <div class="resume-section-title">Education Major</div>
        <p style="font-weight: 600; font-size:0.9rem; margin-top:0.25rem;">${data.degree} -- CGPA: ${data.cgpa}</p>
        <p style="font-style: italic; font-size: 0.8rem;">Parala Maharaja Engineering College, Berhampur</p>
        
        <div class="resume-section-title">Technical Expertise</div>
        <p style="font-size: 0.85rem; font-weight: 500; color: #0f172a !important;">${data.skills}</p>
        
        <div class="resume-section-title">Work Experience</div>
        <div style="font-size: 0.85rem; white-space: pre-wrap; line-height: 1.4;">${data.experience}</div>
        
        <div class="resume-section-title">Projects Catalog</div>
        <div style="font-size: 0.85rem; white-space: pre-wrap; line-height: 1.4;">${data.projects}</div>
      `;
    }

    preview.innerHTML = html;
  }

  document.getElementById("print-resume-pdf-btn").addEventListener("click", () => {
    window.print();
  });

  // --- APPTITUDE & CODING PREP SANDBOX ---
  let activeQuizQuestions = [];
  let currentQuizIndex = 0;
  let quizAnswerState = {}; // questionIndex -> selectedOptionIndex

  async function renderStudentPrep() {
    activeQuizQuestions = await window.placementStore.getPrepMCQ();
    currentQuizIndex = 0;
    quizAnswerState = {};
    document.getElementById("quiz-score-badge").style.display = "none";

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    if (activeQuizQuestions.length === 0) return;
    const q = activeQuizQuestions[currentQuizIndex];
    const container = document.getElementById("quiz-question-container");
    
    const optionsHTML = q.options.map((opt, idx) => {
      let extraClass = "";
      if (quizAnswerState[currentQuizIndex] === idx) {
        extraClass = "selected";
      }
      return `
        <div class="quiz-option ${extraClass}" onclick="selectQuizOption(${idx})">
          <span class="quiz-index">${String.fromCharCode(65 + idx)}</span>
          <span style="font-size: 0.9rem;">${opt}</span>
        </div>
      `;
    }).join("");

    container.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span style="font-size: 0.75rem; color: var(--text-muted); font-weight:700; text-transform:uppercase;">Question ${currentQuizIndex + 1} of ${activeQuizQuestions.length}</span>
        <h3 style="color: var(--text-primary); font-size: 1rem; margin-top: 0.25rem; font-weight:600; line-height:1.5;">${q.question}</h3>
      </div>
      <div>${optionsHTML}</div>
      <div id="quiz-explanation-${currentQuizIndex}" class="quiz-explanation-box" style="display:none;"></div>
    `;
  }

  window.selectQuizOption = function(idx) {
    // If already graded, block changes
    if (document.getElementById("quiz-score-badge").style.display === "inline-flex") return;
    
    quizAnswerState[currentQuizIndex] = idx;
    renderQuizQuestion();
  };

  document.getElementById("quiz-prev-btn").addEventListener("click", () => {
    if (currentQuizIndex > 0) {
      currentQuizIndex--;
      renderQuizQuestion();
    }
  });

  document.getElementById("quiz-next-btn").addEventListener("click", () => {
    if (currentQuizIndex < activeQuizQuestions.length - 1) {
      currentQuizIndex++;
      renderQuizQuestion();
    }
  });

  document.getElementById("quiz-submit-btn").addEventListener("click", () => {
    // Check if all answered
    if (Object.keys(quizAnswerState).length < activeQuizQuestions.length) {
      alert("Please answer all questions before submitting.");
      return;
    }

    let correctCount = 0;
    activeQuizQuestions.forEach((q, idx) => {
      const selected = quizAnswerState[idx];
      if (selected === q.correct) {
        correctCount++;
      }
    });

    // Draw outcomes
    const scoreBadge = document.getElementById("quiz-score-badge");
    scoreBadge.textContent = `Score: ${correctCount} / ${activeQuizQuestions.length}`;
    scoreBadge.style.display = "inline-flex";

    // Reveal explanation and mark borders
    const q = activeQuizQuestions[currentQuizIndex];
    const explanationDiv = document.getElementById(`quiz-explanation-${currentQuizIndex}`);
    explanationDiv.innerHTML = `<strong>Explanation:</strong> ${q.explanation}`;
    explanationDiv.style.display = "block";

    // Re-draw options with colored feedback
    const options = document.querySelectorAll(".quiz-option");
    options.forEach((opt, idx) => {
      opt.classList.remove("selected");
      if (idx === q.correct) {
        opt.classList.add("correct");
      } else if (idx === quizAnswerState[currentQuizIndex]) {
        opt.classList.add("wrong");
      }
    });

    showToast(`Quiz checked: You scored ${correctCount}/${activeQuizQuestions.length}!`);
  });

  // Mock code compiler simulation
  document.getElementById("run-code-test-btn").addEventListener("click", () => {
    const consoleBox = document.getElementById("editor-console-box");
    const code = document.getElementById("mock-code-editor").value;
    
    consoleBox.style.color = "#c9d1d9";
    consoleBox.innerHTML = "Executing tests on JavaScript runtime...\n";

    setTimeout(() => {
      // Basic check
      if (code.includes("reverseString")) {
        consoleBox.style.color = "#34d399";
        consoleBox.innerHTML = `✓ Test Case 1: reverseString("hello") -> "olleh"\n✓ Test Case 2: reverseString("PMEC") -> "CEMP"\n\nAll test cases passed successfully! (Complexity: O(N) Time, O(1) Space)`;
        showToast("Code sandbox: All tests passed!");
      } else {
        consoleBox.style.color = "#f87171";
        consoleBox.innerHTML = `✕ Compilation Failure: function 'reverseString' not found in file reverseString.js. Please verify name syntax.`;
        showToast("Test script failed.", "error");
      }
    }, 1200);
  });

  // --- FORUMS MODULE ---
  async function renderStudentForum() {
    const forum = await window.placementStore.getForum();
    const list = document.getElementById("forum-threads-list");

    if (forum.length === 0) {
      list.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 3rem;">No threads posted. Be the first to start a conversation!</div>`;
      return;
    }

    list.innerHTML = forum.map(th => `
      <div class="forum-thread-card" id="thread-card-${th.id}">
        <div class="forum-meta">
          <span style="font-weight:600; color:var(--text-primary);">${th.author}</span>
          <span>•</span>
          <span>${new Date(th.date).toLocaleDateString()}</span>
        </div>
        <h3 class="forum-title" onclick="openThreadDetails('${th.id}')">${th.title}</h3>
        <p class="forum-content-preview">${th.content}</p>
        
        <div class="forum-footer-actions">
          <div class="forum-action-btn" onclick="likeForumThread('${th.id}')">
            <span>👍</span> <span id="likes-count-${th.id}">${th.likes} Likes</span>
          </div>
          <div class="forum-action-btn" onclick="openThreadDetails('${th.id}')">
            <span>💬</span> <span>${th.replies.length} Responses</span>
          </div>
        </div>

        <!-- Hidden detail responses block -->
        <div class="forum-replies-section" id="replies-section-${th.id}" style="display:none;">
          <h4 style="font-size:0.85rem; color:var(--text-secondary); margin-bottom: 0.75rem;">Responses (${th.replies.length})</h4>
          <div id="replies-list-${th.id}">
            ${th.replies.map(rep => `
              <div class="forum-reply-card">
                <div class="forum-reply-header">
                  <strong>${rep.author}</strong>
                  <span>${new Date(rep.date).toLocaleDateString()}</span>
                </div>
                <div class="forum-reply-content">${rep.content}</div>
              </div>
            `).join("")}
          </div>
          
          <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
            <input type="text" class="form-input" id="reply-input-${th.id}" placeholder="Write a response..." style="font-size:0.8rem; padding:0.5rem 0.75rem;">
            <button class="btn btn-primary btn-small" onclick="submitForumReply('${th.id}')">Reply</button>
          </div>
        </div>
      </div>
    `).join("");
  }

  window.openThreadDetails = function(id) {
    const sect = document.getElementById(`replies-section-${id}`);
    if (sect.style.display === "none") {
      sect.style.display = "block";
    } else {
      sect.style.display = "none";
    }
  };

  window.likeForumThread = async function(id) {
    const updated = await window.placementStore.likeForumThread(id);
    if (updated) {
      document.getElementById(`likes-count-${id}`).textContent = `${updated.likes} Likes`;
      showToast("Thread upvoted!");
    }
  };

  window.submitForumReply = async function(id) {
    const input = document.getElementById(`reply-input-${id}`);
    const content = input.value.trim();
    if (!content) return;

    // Retrieve active profile name
    const profile = window.placementStore.getUserProfile();
    const updated = await window.placementStore.addForumReply(id, content, `${profile.name} (Student)`);
    if (updated) {
      input.value = "";
      await renderStudentForum();
      document.getElementById(`replies-section-${id}`).style.display = "block";
      showToast("Response posted!");
    }
  };

  document.getElementById("new-thread-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("thread-title-input").value.trim();
    const content = document.getElementById("thread-content-input").value.trim();
    const profile = window.placementStore.getUserProfile();

    await window.placementStore.addForumThread(title, content, `${profile.name} (${profile.branch.split(" ")[0]})`);
    document.getElementById("new-thread-form").reset();
    await renderStudentForum();
    showToast("Ecosystem thread published!");
  });

  // --- CALENDAR RENDERER ---
  async function renderStudentCalendar() {
    const events = await window.placementStore.getEvents();
    const grid = document.getElementById("calendar-days-grid");
    const monthLabel = document.getElementById("calendar-month-label");
    
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    
    if (monthLabel) {
      monthLabel.textContent = `${monthNames[calendarMonth]} ${calendarYear}`;
    }

    const firstDayIndex = new Date(calendarYear, calendarMonth, 1).getDay();
    const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    
    grid.innerHTML = "";
    
    // Empty boxes for preceding month
    for (let i = 0; i < firstDayIndex; i++) {
      grid.innerHTML += `<div class="calendar-day-box empty"></div>`;
    }

    // Determine current system date details to highlight today's box dynamically
    const today = new Date();
    const isCurrentMonthYear = today.getFullYear() === calendarYear && today.getMonth() === calendarMonth;
    const currentDayVal = today.getDate();

    // Days 1 to daysInMonth
    for (let d = 1; d <= daysInMonth; d++) {
      const monthPart = String(calendarMonth + 1).padStart(2, '0');
      const dayPart = String(d).padStart(2, '0');
      const dateStr = `${calendarYear}-${monthPart}-${dayPart}`;
      const dayEvents = events.filter(e => e.date === dateStr);
      
      const pillsHTML = dayEvents.map(e => {
        let pillClass = "pill-blue";
        const titleLower = e.title.toLowerCase();
        if (titleLower.includes("construction") || titleLower.includes("steel") || titleLower.includes("reliance") || titleLower.includes("manufacturing")) {
          pillClass = "pill-green";
        } else if (titleLower.includes("operations") || titleLower.includes("support")) {
          pillClass = "pill-purple";
        }
        
        return `<div class="calendar-pill ${pillClass}" onclick="alert('${e.title}\\nDate: ${e.date}\\nVenue: ${e.venue}\\nEligibility: ${e.eligibility}')">${e.title.split(" ")[0]} Drive</div>`;
      }).join("");

      const isToday = isCurrentMonthYear && d === currentDayVal;

      grid.innerHTML += `
        <div class="calendar-day-box ${isToday ? 'today' : ''}">
          <span class="calendar-day-number">${d}</span>
          <div class="calendar-event-pills">${pillsHTML}</div>
        </div>
      `;
    }
  }


  // --- 3. RECRUITER VIEWS ---

  // --- 3. RECRUITER VIEWS ---

  async function renderRecruiterCandidates() {
    const apps = await window.placementStore.getApplications();
    const list = document.getElementById("recruiter-apps-list");

    // Stats
    const stats = await window.placementStore.getStats();
    document.getElementById("stat-total-jobs").textContent = stats.totalJobs;
    document.getElementById("stat-total-apps").textContent = stats.totalApplications;
    document.getElementById("stat-placed-count").textContent = stats.placedCount - 420; // Subtract seed offset
    document.getElementById("stat-pending-reviews").textContent = stats.pendingReviewCount;

    if (apps.length === 0) {
      list.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 3rem;">No submissions received.</td></tr>`;
      return;
    }

    list.innerHTML = apps.map(app => {
      let statusClass = "status-applied";
      if (app.status === "Screening") statusClass = "status-screening";
      if (app.status === "Interviewing") statusClass = "status-interviewing";
      if (app.status === "Offer Extended") statusClass = "status-placed";
      if (app.status === "Rejected") statusClass = "status-rejected";

      return `
        <tr>
          <td>
            <div style="display:flex; flex-direction:column;">
              <strong style="color:var(--text-primary); font-size:0.9rem;">${app.studentName}</strong>
              <span style="font-size:0.75rem; color:var(--text-muted);">${app.studentEmail}</span>
            </div>
          </td>
          <td>
            <div style="display:flex; flex-direction:column;">
              <strong>${app.jobTitle}</strong>
              <span style="font-size:0.75rem; color:var(--accent-primary);">${app.company}</span>
            </div>
          </td>
          <td>
            <a href="#" style="color:var(--text-primary); font-size:0.85rem; text-decoration:none;" onclick="event.preventDefault(); alert('Opening resume document: ${app.resumeName}');">
              📄 <span style="border-bottom: 1px dashed var(--text-muted);">${app.resumeName}</span>
            </a>
          </td>
          <td>${new Date(app.appliedAt).toLocaleDateString()}</td>
          <td><span class="status-badge ${statusClass}">${app.status}</span></td>
          <td style="text-align: right;">
            <button class="btn btn-primary btn-small" onclick="openRecruiterStatusModal('${app.id}')">Advance Stage</button>
          </td>
        </tr>
      `;
    }).join("");
  }

  window.openRecruiterStatusModal = async function(appId) {
    const apps = await window.placementStore.getApplications();
    const app = apps.find(a => a.id === appId);
    if (!app) return;

    document.getElementById("status-modal-app-id").value = appId;
    document.getElementById("status-modal-candidate-info").innerHTML = `Candidate: <strong>${app.studentName}</strong> applied for <strong>${app.jobTitle}</strong>`;
    document.getElementById("status-modal-select").value = app.status;
    document.getElementById("status-modal-comment").value = "";

    document.getElementById("status-update-modal").classList.add("active");
  };

  const saveStatusBtn = document.getElementById("save-status-btn");
  if (saveStatusBtn) {
    saveStatusBtn.addEventListener("click", async () => {
      const appId = document.getElementById("status-modal-app-id").value;
      const status = document.getElementById("status-modal-select").value;
      const comment = document.getElementById("status-modal-comment").value.trim();

      await window.placementStore.updateApplicationStatus(appId, status, comment);
      closeModal("status-update-modal");
      showToast("Evaluation stage advanced.");
      await renderRecruiterCandidates();
    });
  }

  // Recruiter profile edit
  document.getElementById("recruiter-profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Company profile updated successfully!");
  });


  // --- 4. TPO VIEWS ---

  async function renderTpoApprovals() {
    const list = document.getElementById("tpo-student-approvals-list");
    const profile = window.placementStore.getUserProfile();
    
    // Simulate list of students
    const students = [
      { name: profile.name, roll: profile.roll, branch: profile.branch, cgpa: profile.cgpa, backlogs: profile.backlogs, attendance: profile.attendance, eligible: profile.eligible },
      { name: "Priyanka Sahu", roll: "2301105080", branch: "Computer Science and Engineering", cgpa: "8.90", backlogs: "0", attendance: "92%", eligible: true },
      { name: "Rahul Dash", roll: "2301105202", branch: "Metallurgical and Materials Engineering", cgpa: "7.85", backlogs: "0", attendance: "88%", eligible: true },
      { name: "Amit Mishra", roll: "2301105312", branch: "Mechanical Engineering", cgpa: "6.42", backlogs: "2", attendance: "68%", eligible: false }
    ];

    list.innerHTML = students.map((s, idx) => `
      <tr>
        <td><strong>${s.name}</strong></td>
        <td>
          <div style="display:flex; flex-direction:column;">
            <span>${s.roll}</span>
            <span style="font-size:0.75rem; color:var(--text-muted);">${s.branch.split(" ")[0]} Eng.</span>
          </div>
        </td>
        <td>${s.cgpa}</td>
        <td>${s.backlogs}</td>
        <td>${s.attendance}</td>
        <td>
          <span class="status-badge ${s.eligible ? 'status-placed' : 'status-rejected'}">${s.eligible ? 'Eligible' : 'Suspended'}</span>
        </td>
        <td style="text-align: right;">
          <button class="btn btn-secondary btn-small" onclick="toggleStudentEligibility(${idx}, ${s.eligible})">Toggle Eligibility</button>
        </td>
      </tr>
    `).join("");
  }

  window.toggleStudentEligibility = async function(idx, currentStatus) {
    if (idx === 0) {
      // Target current session user
      const profile = window.placementStore.getUserProfile();
      profile.eligible = !currentStatus;
      await window.placementStore.saveUserProfile(profile);
    }
    showToast("Student verification status toggled.");
    await renderTpoApprovals();
  };

  // Schedule Drive Form Submit
  document.getElementById("tpo-drive-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("drive-title").value.trim();
    const date = document.getElementById("drive-date").value;
    const time = document.getElementById("drive-time").value.trim();
    const venue = document.getElementById("drive-venue").value.trim();
    const eligibility = document.getElementById("drive-eligibility").value.trim();
    const seats = parseInt(document.getElementById("drive-seats").value);
    const noticeText = document.getElementById("drive-notice-text").value.trim();

    // 1. Add event to calendar
    await window.placementStore.addEvent({
      title, date, time, venue, eligibility, seats, deadline: date
    });

    // 2. Broadcast notice board alert
    await window.placementStore.addNotice({
      title: `${title} Broadcast`,
      text: noticeText,
      type: "drive"
    });

    document.getElementById("tpo-drive-form").reset();
    showToast("Recruitment drive scheduled & alert broadcasted!");
    switchPanel("tpo-approvals");
  });


  // --- 5. ADMINISTRATOR VIEWS ---

  async function renderAdminUsers() {
    const jobs = await window.placementStore.getJobs();
    const list = document.getElementById("admin-jobs-list-table");

    list.innerHTML = jobs.map(j => `
      <tr>
        <td>
          <div style="display:flex; flex-direction:column;">
            <strong style="color:var(--text-primary); font-size:0.9rem;">${j.title}</strong>
            <span style="font-size:0.75rem; color:var(--text-muted);">${j.company}</span>
          </div>
        </td>
        <td>${(j.department || "General").split(" ")[0]} Eng.</td>
        <td style="text-align: right;">
          <button class="btn btn-danger btn-small" onclick="adminDeleteJob('${j.id}')">Delete</button>
        </td>
      </tr>
    `).join("");
  }

  window.adminDeleteJob = async function(id) {
    if (confirm("Delete this vacancy listing permanently from college records?")) {
      await window.placementStore.deleteJob(id);
      await renderAdminUsers();
      showToast("Job record removed.", "error");
    }
  };

  // Quick Create Student
  document.getElementById("admin-create-student-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("admin-stud-name").value.trim();
    const email = document.getElementById("admin-stud-email").value.trim();
    const roll = document.getElementById("admin-stud-roll").value.trim();
    const cgpa = document.getElementById("admin-stud-cgpa").value.trim();
    const branch = document.getElementById("admin-stud-branch").value;

    showToast(`Quick Profile created for Roll: ${roll}!`);
    document.getElementById("admin-create-student-form").reset();
  });

  // DB Backup Utilities
  document.getElementById("db-backup-download-btn").addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(window.placementStore.getBackupJSON());
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `pmec_placement_db_backup_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchor.click();
    showToast("Downloaded DB state backup JSON.");
  });

  document.getElementById("db-restore-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("db-restore-file-input");
    const file = fileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
      const text = event.target.result;
      const success = window.placementStore.restoreBackupJSON(text);
      if (success) {
        showToast("Database state restored successfully!");
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else {
        showToast("Invalid JSON schema.", "error");
      }
    };
    reader.readAsText(file);
  });


  // --- UTILS & GLOBAL HOOKS ---

  // Toast System
  function showToast(message, type = "success") {
    const toast = document.getElementById("global-toast");
    const toastMsg = document.getElementById("global-toast-message");
    const toastIcon = toast.querySelector(".toast-icon");

    toastMsg.textContent = message;
    
    if (type === "success") {
      toast.className = "toast toast-success show";
      toastIcon.textContent = "✓";
    } else {
      toast.className = "toast toast-error show";
      toastIcon.textContent = "✕";
    }

    setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  }

  // Modal Closures
  window.closeModal = function(modalId) {
    document.getElementById(modalId).classList.remove("active");
  };

  // Expose routing functions globally
  window.switchPanel = switchPanel;
  window.switchRole = function(role) {
    if (roleSelectBox) {
      roleSelectBox.value = role;
      roleSelectBox.dispatchEvent(new Event("change"));
    }
  };

  // --- ADMIN PORTAL INTEGRATION ---
  function setupAdminPortal() {
    const heroAdminPortalBtn = document.getElementById('hero-admin-portal-btn');
    const adminPortalAuthContainer = document.getElementById('adminPortalAuthContainer');
    const adminPortalLoginCard = document.getElementById('adminPortalLoginCard');
    const adminPortalRegisterCard = document.getElementById('adminPortalRegisterCard');
    const adminPortalDashboardContainer = document.getElementById('adminPortalDashboardContainer');
    const adminPortalLoginForm = document.getElementById('adminPortalLoginForm');
    const adminPortalRegisterForm = document.getElementById('adminPortalRegisterForm');
    const adminLoginErrorBanner = document.getElementById('adminLoginErrorBanner');
    const adminRegisterErrorBanner = document.getElementById('adminRegisterErrorBanner');
    const adminRegisterErrorText = document.getElementById('adminRegisterErrorText');
    const toggleToAdminRegisterBtn = document.getElementById('toggleToAdminRegisterBtn');
    const toggleToAdminLoginBtn = document.getElementById('toggleToAdminLoginBtn');
    const adminPortalLogoutBtn = document.getElementById('adminPortalLogoutBtn');
    const adminTabBtnStudents = document.getElementById('adminTabBtnStudents');
    const adminTabBtnUsers = document.getElementById('adminTabBtnUsers');
    const adminPortalTabStudents = document.getElementById('adminPortalTabStudents');
    const adminPortalTabUsers = document.getElementById('adminPortalTabUsers');
    const adminPortalStudentsSearch = document.getElementById('adminPortalStudentsSearch');
    const adminPortalUsersSearch = document.getElementById('adminPortalUsersSearch');
    const adminPortalBackToHomeBtn = document.getElementById('adminPortalBackToHomeBtn');
    const adminPortalStudentDetailModal = document.getElementById('adminPortalStudentDetailModal');
    const closeAdminPortalDetailModalBtn = document.getElementById('closeAdminPortalDetailModalBtn');
    
    if (toggleToAdminRegisterBtn) {
      toggleToAdminRegisterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        adminPortalLoginCard.classList.add('hidden');
        adminPortalRegisterCard.classList.remove('hidden');
      });
    }
    
    if (toggleToAdminLoginBtn) {
      toggleToAdminLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        adminPortalRegisterCard.classList.add('hidden');
        adminPortalLoginCard.classList.remove('hidden');
      });
    }
    
    if (heroAdminPortalBtn) {
      heroAdminPortalBtn.addEventListener('click', () => {
        switchPanel('portal-admin');
      });
    }
    
    document.querySelectorAll('.admin-portal-back-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        if (window.switchView) window.switchView('landing');
        else switchPanel('guest-home');
      });
    });

    if (adminPortalBackToHomeBtn) {
      adminPortalBackToHomeBtn.addEventListener('click', () => {
        if (window.switchView) window.switchView('landing');
      });
    }

    if (closeAdminPortalDetailModalBtn) {
      closeAdminPortalDetailModalBtn.addEventListener('click', () => {
        adminPortalStudentDetailModal.style.display = 'none';
      });
    }

    window.switchAdminPortalTab = function(tabName) {
      if (tabName === 'students') {
        adminTabBtnStudents.classList.add('active');
        adminTabBtnUsers.classList.remove('active');
        adminPortalTabStudents.classList.remove('hidden');
        adminPortalTabUsers.classList.add('hidden');
      } else {
        adminTabBtnStudents.classList.remove('active');
        adminTabBtnUsers.classList.add('active');
        adminPortalTabStudents.classList.add('hidden');
        adminPortalTabUsers.classList.remove('hidden');
      }
    };

    if (adminTabBtnStudents) {
      adminTabBtnStudents.addEventListener('click', () => switchAdminPortalTab('students'));
    }
    if (adminTabBtnUsers) {
      adminTabBtnUsers.addEventListener('click', () => switchAdminPortalTab('users'));
    }

    if (adminPortalLoginForm) {
      adminPortalLoginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('adminPortalLoginEmail').value.trim();
        const password = document.getElementById('adminPortalLoginPassword').value.trim();
        
        if (!email || !password) return;

        // Enforce password SCME@123 rule
        if (password !== 'SCME@123') {
          adminLoginErrorBanner.querySelector('span').textContent = 'Access denied. Password must be SCME@123.';
          adminLoginErrorBanner.classList.remove('hidden');
          return;
        }
        
        try {
          const res = await fetch('/api/portal/admin/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
          });
          
          if (!res.ok) {
            adminLoginErrorBanner.querySelector('span').textContent = 'Invalid admin email or password.';
            adminLoginErrorBanner.classList.remove('hidden');
            return;
          }
          
          const data = await res.json();
          sessionStorage.setItem('currentAdminUser', data.username);
          adminLoginErrorBanner.classList.add('hidden');
          adminPortalLoginForm.reset();
          
          updateAdminPortalUI();
        } catch (err) {
          console.error(err);
          adminLoginErrorBanner.classList.remove('hidden');
        }
      });
    }

    if (adminPortalRegisterForm) {
      adminPortalRegisterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('adminPortalRegUsername').value.trim();
        const email = document.getElementById('adminPortalRegEmail').value.trim();
        const password = document.getElementById('adminPortalRegPassword').value.trim();
        
        if (!username || !email || !password) return;

        // Enforce password SCME@123 rule
        if (password !== 'SCME@123') {
          adminRegisterErrorText.textContent = 'Administrator password must be SCME@123.';
          adminRegisterErrorBanner.classList.remove('hidden');
          return;
        }
        
        try {
          const res = await fetch('/api/portal/admin/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
          });
          
          if (!res.ok) {
            const errData = await res.json();
            adminRegisterErrorText.textContent = errData.error || 'Registration failed';
            adminRegisterErrorBanner.classList.remove('hidden');
            return;
          }
          
          adminRegisterErrorBanner.classList.add('hidden');
          adminPortalRegisterForm.reset();
          
          adminPortalRegisterCard.classList.add('hidden');
          adminPortalLoginCard.classList.remove('hidden');
          
          alert('Administrator registered successfully! Please login with password: SCME@123.');
        } catch (err) {
          console.error(err);
          adminRegisterErrorText.textContent = 'Server error during registration';
          adminRegisterErrorBanner.classList.remove('hidden');
        }
      });
    }

    if (adminPortalLogoutBtn) {
      adminPortalLogoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('currentAdminUser');
        updateAdminPortalUI();
      });
    }

    let cachedAdminData = { students: [], users: [] };
    
    if (adminPortalStudentsSearch) {
      adminPortalStudentsSearch.addEventListener('input', () => {
        filterAndRenderStudents(cachedAdminData.students);
      });
    }
    
    if (adminPortalUsersSearch) {
      adminPortalUsersSearch.addEventListener('input', () => {
        filterAndRenderUsers(cachedAdminData.users);
      });
    }

    async function updateAdminPortalUI() {
      const currentAdmin = sessionStorage.getItem('currentAdminUser');
      if (!currentAdmin) {
        adminPortalAuthContainer.classList.remove('hidden');
        adminPortalDashboardContainer.classList.add('hidden');
      } else {
        adminPortalAuthContainer.classList.add('hidden');
        adminPortalDashboardContainer.classList.remove('hidden');
        
        document.getElementById('adminPortalWelcomeTitle').textContent = `Welcome back, ${currentAdmin}!`;
        
        try {
          const res = await fetch(`/api/portal/admin/data?adminUser=${encodeURIComponent(currentAdmin)}`);
          if (res.ok) {
            const data = await res.json();
            cachedAdminData = data;
            
            document.getElementById('adminPortalStatStudents').textContent = data.students.length;
            document.getElementById('adminPortalStatUsers').textContent = data.users.length;
            
            const placed = data.students.filter(s => s.placement_status === 'Placed' || s.gpa >= 8.5).length;
            document.getElementById('adminPortalStatPlaced').textContent = placed;
            
            const totalAttendance = data.students.reduce((acc, s) => acc + (s.classes_attended || 0), 0);
            const avgAttendance = data.students.length ? Math.round(totalAttendance / data.students.length) : 0;
            document.getElementById('adminPortalStatAttendance').textContent = `${avgAttendance}%`;
            
            filterAndRenderStudents(data.students);
            filterAndRenderUsers(data.users);
          }
        } catch (err) {
          console.error('Failed to load admin workspace data:', err);
        }
      }
    }

    function showStudentCompleteDetails(s) {
      document.getElementById('adminDetailStudentName').textContent = s.name || 'Student Candidate';
      document.getElementById('adminDetailStudentRoll').textContent = `Roll Number: ${s.roll_number}`;
      document.getElementById('adminDetailStudentEmail').textContent = s.email || 'student@pmec.ac.in';
      document.getElementById('adminDetailStudentBranch').textContent = s.department || 'CSE';
      document.getElementById('adminDetailStudentSem').textContent = `${s.semester || '6'}th Semester`;
      document.getElementById('adminDetailStudentGPA').textContent = `${parseFloat(s.gpa).toFixed(2)} / 10.0`;
      document.getElementById('adminDetailStudentAttendance').textContent = `${s.classes_attended || 85} / ${s.classes_held || 100} lectures`;
      document.getElementById('adminDetailStudentStatus').textContent = s.status || 'Active';
      
      const gradesContainer = document.getElementById('adminDetailStudentGrades');
      gradesContainer.innerHTML = '';
      let grades = { DAA: 9, CD: 8, SE: 9, OT: 8 };
      if (s.grades) {
        try {
          grades = typeof s.grades === 'string' ? JSON.parse(s.grades) : s.grades;
        } catch (e) {}
      }
      Object.keys(grades).forEach(subject => {
        const item = document.createElement('span');
        item.style.cssText = 'padding: 6px 12px; background: rgba(255,255,255,0.03); border: var(--glass-border); border-radius: 6px; font-size: 0.8rem; font-weight: 600; color: var(--text-secondary);';
        item.innerHTML = `${subject}: <strong style="color: var(--accent-secondary);">${grades[subject]}</strong>`;
        gradesContainer.appendChild(item);
      });
      
      const feesContainer = document.getElementById('adminDetailStudentFees');
      feesContainer.innerHTML = '';
      let feeDetails = { total: 45000, paid: 45000, dues: 0 };
      if (s.fee_details) {
        try {
          feeDetails = typeof s.fee_details === 'string' ? JSON.parse(s.fee_details) : s.fee_details;
        } catch (e) {}
      }
      
      feesContainer.innerHTML = `
        <div>
          <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">Total Fees</span>
          <span style="font-weight: 600; color: var(--text-primary);">₹${feeDetails.total}</span>
        </div>
        <div>
          <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">Paid Fees</span>
          <span style="font-weight: 600; color: var(--accent-success);">₹${feeDetails.paid}</span>
        </div>
        <div>
          <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">Dues Balance</span>
          <span style="font-weight: 600; color: var(--accent-danger);">₹${feeDetails.dues}</span>
        </div>
      `;
      
      adminPortalStudentDetailModal.style.display = 'flex';
    }

    function filterAndRenderStudents(studentsList) {
      const q = adminPortalStudentsSearch ? adminPortalStudentsSearch.value.toLowerCase().trim() : '';
      const tbody = document.getElementById('adminPortalStudentsTableBody');
      if (!tbody) return;
      
      tbody.innerHTML = '';
      
      const filtered = studentsList.filter(s => {
        return (s.name || '').toLowerCase().includes(q) || 
               (s.roll_number || '').toLowerCase().includes(q) || 
               (s.department || '').toLowerCase().includes(q);
      });
      
      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">No student registrations match search criteria</td></tr>`;
        return;
      }
      
      filtered.forEach(s => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>
            <div style="font-weight: 700; color: var(--text-primary);">${s.name || 'Anonymous'}</div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">${s.roll_number}</div>
          </td>
          <td>${s.department || 'CSE'}</td>
          <td>
            <div style="font-weight: 600; color: var(--accent-primary);">${parseFloat(s.gpa).toFixed(2)} / 10.0</div>
          </td>
          <td>${s.classes_attended || 85}%</td>
          <td style="display: flex; align-items: center; gap: 0.75rem;">
            <span class="badge ${s.status === 'Active' ? 'badge-success' : 'badge-danger'}">${s.status || 'Active'}</span>
            <button class="btn btn-secondary btn-small show-student-detail-btn" style="padding: 4px 10px; font-size: 0.72rem;">View Profile</button>
          </td>
        `;
        
        tr.querySelector('.show-student-detail-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          showStudentCompleteDetails(s);
        });

        tbody.appendChild(tr);
      });
    }

    function filterAndRenderUsers(usersList) {
      const q = adminPortalUsersSearch ? adminPortalUsersSearch.value.toLowerCase().trim() : '';
      const tbody = document.getElementById('adminPortalUsersTableBody');
      if (!tbody) return;
      
      tbody.innerHTML = '';
      
      const filtered = usersList.filter(u => {
        return (u.username || '').toLowerCase().includes(q) || 
               (u.email || '').toLowerCase().includes(q) ||
               (u.roleName || '').toLowerCase().includes(q);
      });
      
      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">No users match search criteria</td></tr>`;
        return;
      }
      
      filtered.forEach(u => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${u.id}</td>
          <td><strong style="color: var(--text-primary);">${u.username}</strong></td>
          <td>${u.email}</td>
          <td>
            <span style="font-weight: 600; color: var(--accent-secondary);">${u.roleName || 'Guest'}</span>
          </td>
          <td>
            <span class="badge ${u.is_active ? 'badge-success' : 'badge-danger'}">${u.is_active ? 'Active' : 'Suspended'}</span>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    window.renderPortalAdmin = updateAdminPortalUI;
  }

  // Initial Bootup
  setupAdminPortal();
  switchPanel("guest-home");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
