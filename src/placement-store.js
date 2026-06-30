/**
 * Placement Portal - Live Database REST API State Management (v8)
 */

class Store {
  constructor() {
    this.init();
  }

  init() {
    // Session profile placeholder bootstrap if empty
    if (!localStorage.getItem("pm_v7_user_profile")) {
      localStorage.setItem("pm_v7_user_profile", JSON.stringify({
        roll: "2301105080",
        name: "Axit Kumar",
        email: "axit.kumar.cse23@pmec.ac.in",
        branch: "Computer Science and Engineering",
        cgpa: "8.85",
        backlogs: "0",
        attendance: "92%",
        profileComplete: 90,
        eligible: true
      }));
    }
  }

  getActiveRoll() {
    const profile = this.getUserProfile();
    return profile ? (profile.roll || profile.roll_number || "2301105080") : "2301105080";
  }

  // --- DATABASE UTILITIES ---
  getBackupJSON() {
    return JSON.stringify({ message: "Backup is now managed directly inside the central MySQL database schema." });
  }

  restoreBackupJSON(jsonString) {
    return true;
  }

  // --- COMPANY REVIEWS ---
  async getCompanyReviews(companyName) {
    const url = companyName ? `/api/portal/reviews?company=${encodeURIComponent(companyName)}` : '/api/portal/reviews';
    const res = await fetch(url);
    return res.json();
  }

  async addCompanyReview(companyName, rating, text, author = "Alex Mercer") {
    const res = await fetch('/api/portal/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ company: companyName, rating, text, author })
    });
    return res.json();
  }

  // --- JOBS ---
  async getJobs() {
    const res = await fetch('/api/portal/jobs');
    return res.json();
  }

  async addJob(jobData) {
    const res = await fetch('/api/portal/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jobData)
    });
    return res.json();
  }

  async deleteJob(id) {
    await fetch(`/api/portal/jobs/${id}`, { method: 'DELETE' });
  }

  // --- RESUMES ---
  async getResumes() {
    const roll = this.getActiveRoll();
    const res = await fetch(`/api/portal/resumes/${roll}`);
    return res.json();
  }

  async addResume(name, size) {
    const roll = this.getActiveRoll();
    const res = await fetch('/api/portal/resumes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_roll: roll, name, size })
    });
    return res.json();
  }

  async deleteResume(id) {
    await fetch(`/api/portal/resumes/${id}`, { method: 'DELETE' });
  }

  // --- APPLICATIONS ---
  async getApplications() {
    const res = await fetch('/api/portal/applications');
    return res.json();
  }

  async addApplication(jobId, resumeId) {
    const roll = this.getActiveRoll();
    const res = await fetch('/api/portal/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobId, student_roll: roll, resumeId })
    });
    return res.json();
  }

  async updateApplicationStatus(appId, newStatus, comment = "") {
    const res = await fetch('/api/portal/applications/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ appId, status: newStatus, comment })
    });
    return res.json();
  }

  // --- NOTICES ---
  async getNotices() {
    const res = await fetch('/api/portal/notices');
    return res.json();
  }

  async addNotice(noticeData) {
    const res = await fetch('/api/portal/notices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(noticeData)
    });
    return res.json();
  }

  // --- FORUM ---
  async getForum() {
    const res = await fetch('/api/portal/forum');
    return res.json();
  }

  async addForumThread(title, content, author = "Alex Mercer") {
    const res = await fetch('/api/portal/forum', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content, author })
    });
    return res.json();
  }

  async addForumReply(threadId, content, author = "Alex Mercer") {
    const res = await fetch('/api/portal/forum/reply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ threadId, content, author })
    });
    return res.json();
  }

  async likeForumThread(threadId) {
    const res = await fetch(`/api/portal/forum/like/${threadId}`, { method: 'POST' });
    return res.json();
  }

  // --- PREP MCQ ---
  async getPrepMCQ() {
    const res = await fetch('/api/portal/prep-mcq');
    return res.json();
  }

  // --- CALENDAR EVENTS ---
  async getEvents() {
    const res = await fetch('/api/portal/events');
    return res.json();
  }

  async addEvent(eventData) {
    const res = await fetch('/api/portal/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(eventData)
    });
    return res.json();
  }

  // --- CERTIFICATES ---
  async getCertificates() {
    const roll = this.getActiveRoll();
    const res = await fetch(`/api/portal/certificates/${roll}`);
    return res.json();
  }

  async addCertificate(name, issuer, category) {
    const roll = this.getActiveRoll();
    const res = await fetch('/api/portal/certificates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_roll: roll, name, issuer, category })
    });
    return res.json();
  }

  async deleteCertificate(id) {
    await fetch(`/api/portal/certificates/${id}`, { method: 'DELETE' });
  }

  // --- RESUME DATA ---
  async getResumeData() {
    const roll = this.getActiveRoll();
    const res = await fetch(`/api/portal/resume-data/${roll}`);
    return res.json();
  }

  async saveResumeData(data) {
    const roll = this.getActiveRoll();
    await fetch('/api/portal/resume-data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_roll: roll, ...data })
    });
  }

  // --- USER PROFILE ---
  getUserProfile() {
    const raw = localStorage.getItem("pm_v7_user_profile");
    if (!raw) return {
      roll: "2301105080",
      name: "Axit Kumar",
      email: "axit.kumar.cse23@pmec.ac.in",
      branch: "Computer Science and Engineering",
      cgpa: "8.85",
      backlogs: "0",
      attendance: "92%",
      profileComplete: 90,
      eligible: true
    };
    return JSON.parse(raw);
  }

  async fetchUserProfileFromServer() {
    const roll = this.getActiveRoll();
    const res = await fetch(`/api/portal/profile/${roll}`);
    const data = await res.json();
    localStorage.setItem("pm_v7_user_profile", JSON.stringify(data));
    return data;
  }

  async saveUserProfile(profile) {
    localStorage.setItem("pm_v7_user_profile", JSON.stringify(profile));
    await fetch('/api/portal/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile)
    });
  }

  // --- METRICS / STATS ---
  async getStats() {
    const roll = this.getActiveRoll();
    const res = await fetch(`/api/portal/stats/${roll}`);
    return res.json();
  }
}

window.placementStore = new Store();
