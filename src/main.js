
document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. Mock Database & Seed Data Setup
  // ==========================================
  // CGPA calculation from grades helper (grade points average)
  const calculateCgpa = (student) => {
    if (!student.semestersGrades) {
      if (!student.grades) return "0.00";
      const subjects = Object.values(student.grades);
      if (subjects.length === 0) return "0.00";
      const sum = subjects.reduce((a, b) => a + Number(b), 0);
      return (sum / subjects.length).toFixed(2);
    }
    
    let totalPoints = 0;
    let totalSubjects = 0;
    Object.keys(student.semestersGrades).forEach(sem => {
      const grades = student.semestersGrades[sem];
      const vals = Object.values(grades);
      const hasGrades = vals.some(v => v > 0);
      if (hasGrades) {
        vals.forEach(v => {
          totalPoints += Number(v);
          totalSubjects++;
        });
      }
    });
    if (totalSubjects === 0) return "0.00";
    return (totalPoints / totalSubjects).toFixed(2);
  };

  const defaultStudents = [
    { name: "Priyanshu Mohapatra", roll: "2201209054", branch: "CSE", semester: "6", cgpa: "8.75", attendance: "88", status: "Active", email: "priyanshu.m@pmec.ac.in", password: "pmec123", classesAttended: 88, classesHeld: 100, grades: { DAA: 9, CD: 9, SE: 9, OT: 8 }, feeDetails: { total: 45000, paid: 45000, dues: 0, transactions: [{ date: "2026-01-10", amount: 45000, status: "Success", receiptId: "PMEC-REC-1092" }] }, uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }] },
    { name: "Shubham Patra", roll: "2201209012", branch: "CSE", semester: "6", cgpa: "9.25", attendance: "92", status: "Active", email: "shubham.p@pmec.ac.in", password: "pmec123", classesAttended: 92, classesHeld: 100, grades: { DAA: 10, CD: 9, SE: 9, OT: 9 }, feeDetails: { total: 45000, paid: 35000, dues: 10000, transactions: [{ date: "2026-01-12", amount: 35000, status: "Success", receiptId: "PMEC-REC-2309" }] }, uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }] },
    { name: "Ankita Sahu", roll: "2201209025", branch: "ETC", semester: "6", cgpa: "8.00", attendance: "84", status: "Active", email: "ankita.s@pmec.ac.in", password: "pmec123", classesAttended: 84, classesHeld: 100, grades: { DAA: 8, CD: 8, SE: 8, OT: 8 }, feeDetails: { total: 45000, paid: 45000, dues: 0, transactions: [{ date: "2026-01-10", amount: 45000, status: "Success", receiptId: "PMEC-REC-8291" }] }, uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }] },
    { name: "Rajesh Nayak", roll: "2301209214", branch: "EE", semester: "4", cgpa: "7.00", attendance: "71", status: "Active", email: "rajesh.n@pmec.ac.in", password: "pmec123", classesAttended: 71, classesHeld: 100, grades: { DAA: 7, CD: 7, SE: 7, OT: 7 }, feeDetails: { total: 45000, paid: 20000, dues: 25000, transactions: [{ date: "2026-01-15", amount: 20000, status: "Success", receiptId: "PMEC-REC-9031" }] }, uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }] },
    { name: "Soumya Ranjan", roll: "2201209105", branch: "ME", semester: "6", cgpa: "8.25", attendance: "89", status: "Active", email: "soumya.r@pmec.ac.in", password: "pmec123", classesAttended: 89, classesHeld: 100, grades: { DAA: 8, CD: 9, SE: 8, OT: 8 }, feeDetails: { total: 45000, paid: 45000, dues: 0, transactions: [{ date: "2026-01-10", amount: 45000, status: "Success", receiptId: "PMEC-REC-5401" }] }, uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }] },
    { name: "Ipsita Panda", roll: "2401209503", branch: "CE", semester: "2", cgpa: "7.75", attendance: "80", status: "Active", email: "ipsita.p@pmec.ac.in", password: "pmec123", classesAttended: 80, classesHeld: 100, grades: { DAA: 8, CD: 7, SE: 8, OT: 8 }, feeDetails: { total: 45000, paid: 45000, dues: 0, transactions: [{ date: "2026-01-11", amount: 45000, status: "Success", receiptId: "PMEC-REC-6310" }] }, uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }] },
    { name: "Deepak Behera", roll: "2201209302", branch: "AE", semester: "6", cgpa: "8.00", attendance: "76", status: "Active", email: "deepak.b@pmec.ac.in", password: "pmec123", classesAttended: 76, classesHeld: 100, grades: { DAA: 8, CD: 8, SE: 8, OT: 8 }, feeDetails: { total: 45000, paid: 15000, dues: 30000, transactions: [{ date: "2026-01-18", amount: 15000, status: "Success", receiptId: "PMEC-REC-2104" }] }, uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }] },
    { name: "Shruti Mishra", roll: "2301209411", branch: "CHE", semester: "4", cgpa: "8.50", attendance: "90", status: "Active", email: "shruti.m@pmec.ac.in", password: "pmec123", classesAttended: 90, classesHeld: 100, grades: { DAA: 9, CD: 8, SE: 9, OT: 8 }, feeDetails: { total: 45000, paid: 45000, dues: 0, transactions: [{ date: "2026-01-10", amount: 45000, status: "Success", receiptId: "PMEC-REC-1029" }] }, uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }] },
    { name: "Bikash Sethi", roll: "2101209088", branch: "MME", semester: "8", cgpa: "7.50", attendance: "65", status: "Inactive", email: "bikash.s@pmec.ac.in", password: "pmec123", classesAttended: 65, classesHeld: 100, grades: { DAA: 7, CD: 8, SE: 7, OT: 8 }, feeDetails: { total: 45000, paid: 45000, dues: 0, transactions: [{ date: "2026-01-10", amount: 45000, status: "Success", receiptId: "PMEC-REC-4903" }] }, uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }] },
    { name: "Swagatika Dash", roll: "2201209058", branch: "CSE", semester: "6", cgpa: "9.00", attendance: "85", status: "Active", email: "swagatika.d@pmec.ac.in", password: "pmec123", classesAttended: 85, classesHeld: 100, grades: { DAA: 9, CD: 9, SE: 9, OT: 9 }, feeDetails: { total: 45000, paid: 45000, dues: 0, transactions: [{ date: "2026-01-10", amount: 45000, status: "Success", receiptId: "PMEC-REC-3904" }] }, uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }] }
  ];

  // Helper to generate past weekday logs matching the student's ratio
  const generatePastWeekdayLogs = (heldCount, attendedCount) => {
    const history = {};
    let date = new Date();
    
    // Distribute present/absent states
    const statuses = [];
    for (let i = 0; i < heldCount; i++) {
      statuses.push(i < attendedCount ? "Present" : "Absent");
    }
    
    // Shuffle array for realistic logs distribution
    for (let i = statuses.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [statuses[i], statuses[j]] = [statuses[j], statuses[i]];
    }

    let logsAdded = 0;
    while (logsAdded < heldCount) {
      date.setDate(date.getDate() - 1); // Go back one day
      const day = date.getDay();
      if (day !== 0 && day !== 6) { // Weekdays only
        const dateStr = date.toISOString().split('T')[0];
        history[dateStr] = statuses[logsAdded];
        logsAdded++;
      }
    }
    return history;
  };

  // Helper to ensure each student has subject-specific attendance, history and logs
  const getSemesterFromRoll = (roll) => {
    const rollYearDigits = roll.match(/^\d{2}/);
    const joiningYear = rollYearDigits ? Number(`20${rollYearDigits[0]}`) : 2026;
    
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;
    
    const yearsDiff = currentYear - joiningYear;
    let sem = yearsDiff * 2;
    if (currentMonth >= 7 && currentMonth <= 12) {
      sem += 1;
    }
    return Math.max(1, Math.min(8, sem));
  };

  const getSemesterLabel = (sem) => {
    const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
    return roman[sem - 1] || sem;
  };
  const sanitizeSemester = (sem) => {
    return Math.max(1, Math.min(8, sem));
  };

  const getSubjectsForBranchAndSemester = (branch, semester) => {
    const sem = Number(semester) || 6;
    const br = (branch || 'CSE').toUpperCase();
    
    if (br.includes('COMP') || br.includes('CSE') || br.includes('IT')) {
      if (sem === 1 || sem === 2) {
        return [
          { code: "BEE", name: "Basic Electrical Engineering" },
          { code: "MATH1", name: "Engineering Mathematics-I" },
          { code: "PHY", name: "Engineering Physics" },
          { code: "CP", name: "Programming in C" }
        ];
      } else if (sem === 3 || sem === 4) {
        return [
          { code: "DS", name: "Data Structures" },
          { code: "COA", name: "Computer Organization & Architecture" },
          { code: "DBMS", name: "Database Management Systems" },
          { code: "OOP", name: "Object Oriented Programming" }
        ];
      } else if (sem === 5 || sem === 6) {
        return [
          { code: "DAA", name: "Design and Analysis of Algorithms" },
          { code: "CD", name: "Compiler Design" },
          { code: "SE", name: "Software Engineering" },
          { code: "OT", name: "Optimization Techniques" }
        ];
      } else {
        return [
          { code: "CN", name: "Computer Networks" },
          { code: "OS", name: "Operating Systems" },
          { code: "AI", name: "Artificial Intelligence" },
          { code: "CC", name: "Cloud Computing" }
        ];
      }
    } else if (br.includes('ELECT') || br.includes('EE') || br.includes('EEE')) {
      if (sem === 1 || sem === 2) {
        return [
          { code: "BME", name: "Basic Mechanical Engineering" },
          { code: "MATH1", name: "Engineering Mathematics-I" },
          { code: "CHEM", name: "Engineering Chemistry" },
          { code: "BCE", name: "Basic Civil Engineering" }
        ];
      } else if (sem === 3 || sem === 4) {
        return [
          { code: "NT", name: "Network Theory" },
          { code: "EM1", name: "Electrical Machines-I" },
          { code: "AEC", name: "Analog Electronics Circuits" },
          { code: "DEC", name: "Digital Electronics" }
        ];
      } else if (sem === 5 || sem === 6) {
        return [
          { code: "CS", name: "Control Systems" },
          { code: "PE", name: "Power Electronics" },
          { code: "EM2", name: "Electrical Machines-II" },
          { code: "TEM", name: "Transmission & Distribution" }
        ];
      } else {
        return [
          { code: "PSP", name: "Power System Protection" },
          { code: "EDD", name: "Electrical Drives" },
          { code: "SG", name: "Smart Grid Technologies" },
          { code: "RES", name: "Renewable Energy Sources" }
        ];
      }
    } else if (br.includes('TEL') || br.includes('ETC') || br.includes('ECE')) {
      if (sem === 1 || sem === 2) {
        return [
          { code: "BEE", name: "Basic Electrical Engineering" },
          { code: "MATH1", name: "Engineering Mathematics-I" },
          { code: "PHY", name: "Engineering Physics" },
          { code: "CP", name: "Programming in C" }
        ];
      } else if (sem === 3 || sem === 4) {
        return [
          { code: "SS", name: "Signals and Systems" },
          { code: "EDC", name: "Electronic Devices & Circuits" },
          { code: "NT", name: "Network Theory" },
          { code: "DEC", name: "Digital Electronics" }
        ];
      } else if (sem === 5 || sem === 6) {
        return [
          { code: "AC", name: "Analog Communication" },
          { code: "DSP", name: "Digital Signal Processing" },
          { code: "CS", name: "Control Systems" },
          { code: "EMFT", name: "Electromagnetic Fields & Waves" }
        ];
      } else {
        return [
          { code: "DC", name: "Digital Communication" },
          { code: "WC", name: "Wireless Communication" },
          { code: "ES", name: "Embedded Systems" },
          { code: "MWE", name: "Microwave Engineering" }
        ];
      }
    } else if (br.includes('MECH') || br.includes('ME') || br.includes('AUTO') || br.includes('AE')) {
      if (sem === 1 || sem === 2) {
        return [
          { code: "BEE", name: "Basic Electrical Engineering" },
          { code: "MATH1", name: "Engineering Mathematics-I" },
          { code: "PHY", name: "Engineering Physics" },
          { code: "CP", name: "Programming in C" }
        ];
      } else if (sem === 3 || sem === 4) {
        return [
          { code: "MOS", name: "Mechanics of Solids" },
          { code: "TD", name: "Thermodynamics" },
          { code: "FM", name: "Fluid Mechanics" },
          { code: "MS", name: "Material Science" }
        ];
      } else if (sem === 5 || sem === 6) {
        return [
          { code: "DME1", name: "Design of Machine Elements-I" },
          { code: "HMT", name: "Heat & Mass Transfer" },
          { code: "DOM", name: "Dynamics of Machines" },
          { code: "MT", name: "Machining Technology" }
        ];
      } else {
        return [
          { code: "ICE", name: "Internal Combustion Engines" },
          { code: "CAD", name: "CAD/CAM Systems" },
          { code: "AUTO", name: "Automobile Technology" },
          { code: "RES", name: "Refrigeration & Air Conditioning" }
        ];
      }
    } else {
      if (sem === 1 || sem === 2) {
        return [
          { code: "BME", name: "Basic Mechanical Engineering" },
          { code: "MATH1", name: "Engineering Mathematics-I" },
          { code: "CHEM", name: "Engineering Chemistry" },
          { code: "BCE", name: "Basic Civil Engineering" }
        ];
      } else if (sem === 3 || sem === 4) {
        return [
          { code: "SM", name: "Strength of Materials" },
          { code: "SURV", name: "Surveying" },
          { code: "EG", name: "Engineering Geology" },
          { code: "FM", name: "Fluid Mechanics" }
        ];
      } else if (sem === 5 || sem === 6) {
        return [
          { code: "SA1", name: "Structural Analysis-I" },
          { code: "DCS1", name: "Design of Concrete Structures-I" },
          { code: "GTE", name: "Geotechnical Engineering" },
          { code: "EE1", name: "Environmental Engineering-I" }
        ];
      } else {
        return [
          { code: "DSS", name: "Design of Steel Structures" },
          { code: "HE", name: "Highway Engineering" },
          { code: "WRE", name: "Water Resources Engineering" },
          { code: "CPM", name: "Construction Project Management" }
        ];
      }
    }
  };

  const getSubjectCode = (title) => {
    const mapping = {
      "Design & Analysis of Algorithms": "DAA",
      "Design and Analysis of Algorithms": "DAA",
      "Compiler Design": "CD",
      "Software Engineering": "SE",
      "Software Engg.": "SE",
      "Optimization Tech.": "OT",
      "Optimization Techniques": "OT",
      "Theory of Computation": "TOC",
      "Formal Languages": "FL",
      "Computer Networks": "CN",
      "Operating Systems": "OS",
      "Database Management": "DBMS",
      "Discrete Math": "DM",
      "Digital Electronics": "DE",
      "Data Structures": "DS"
    };
    if (mapping[title]) return mapping[title];
    return title
      .split(/[\s-]+/)
      .map(w => w.charAt(0).toUpperCase())
      .join('');
  };

  const getInitialGradesForSem = (student, sem) => {
    const subjects = getTimetableSubjects(student.branch, sem);
    const semGrades = {};
    
    const isCurrentSem = (Number(sem) === Number(student.semester));
    const targetCgpa = Number(student.cgpa) || 8.0;
    
    subjects.forEach((sub, idx) => {
      if (isCurrentSem && student.grades) {
        const oldKeys = ["DAA", "CD", "SE", "OT"];
        if (idx < oldKeys.length) {
          semGrades[sub] = student.grades[oldKeys[idx]] || 0;
        } else {
          const nonZeroGrades = Object.values(student.grades).filter(g => g > 0);
          const avg = nonZeroGrades.length > 0 
            ? Math.round(nonZeroGrades.reduce((a,b)=>a+b, 0) / nonZeroGrades.length)
            : 0;
          semGrades[sub] = avg;
        }
      } else {
        const base = Math.max(5, Math.min(9, Math.round(targetCgpa)));
        semGrades[sub] = Math.min(10, Math.max(4, base + Math.floor(Math.random() * 3) - 1));
      }
    });
    return semGrades;
  };

  // Helper to ensure each student has subject-specific attendance, history and logs
  const migrateStudentAttendance = (student) => {
    // 1. Calculate semester number dynamically based on joining year
    student.semester = getSemesterFromRoll(student.roll).toString();

    // 2. Subject Attendance migration
    if (!student.subjectAttendance) {
      const held = student.classesHeld || 100;
      const attended = student.classesAttended || 0;
      
      const subHeld = Math.max(0, Math.round(held / 4));
      const subAttended = Math.max(0, Math.round(attended / 4));
      
      const subjects = getSubjectsForBranchAndSemester(student.branch || student.department, student.semester);
      
      student.subjectAttendance = {};
      const multipliers = [1.05, 0.90, 1.02, 0.85];
      subjects.forEach((sub, idx) => {
        const mult = multipliers[idx] || 1.0;
        student.subjectAttendance[sub.code] = {
          attended: Math.min(subHeld, Math.round(subAttended * mult)),
          held: subHeld
        };
      });
    }
    
    if (!student.attendanceHistory) {
      student.attendanceHistory = {};
      Object.keys(student.subjectAttendance).forEach(subCode => {
        const subData = student.subjectAttendance[subCode];
        student.attendanceHistory[subCode] = generatePastWeekdayLogs(subData.held, subData.attended);
      });
    }

    if (!student.joiningYear) {
      const rollYearDigits = student.roll.match(/^\d{2}/);
      student.joiningYear = rollYearDigits ? `20${rollYearDigits[0]}` : "2026";
    }

    // Always ensure semestersGrades is set up for all semesters
    if (!student.semestersGrades) {
      student.semestersGrades = {};
    }
    const currentSem = Number(student.semester) || 1;
    const targetCgpa = Number(student.cgpa) || 8.0;
    
    for (let sem = 1; sem <= currentSem; sem++) {
      if (!student.semestersGrades[sem]) {
        student.semestersGrades[sem] = getInitialGradesForSem(student, sem);
      } else {
        // Migration: check if the semestersGrades[sem] has the old keys (DAA, CD, SE, OT)
        // instead of the actual subject names of that semester.
        const keys = Object.keys(student.semestersGrades[sem]);
        const hasLegacyKeys = keys.includes("DAA") && keys.includes("CD");
        const subjects = getTimetableSubjects(student.branch, sem);
        const keysMatch = subjects.every(sub => keys.includes(sub));
        
        if (hasLegacyKeys && !keysMatch) {
          const oldGrades = student.semestersGrades[sem];
          const newGrades = {};
          const oldKeys = ["DAA", "CD", "SE", "OT"];
          
          subjects.forEach((sub, idx) => {
            if (idx < oldKeys.length) {
              newGrades[sub] = oldGrades[oldKeys[idx]] || 6 + Math.floor(Math.random() * 4);
            } else {
              newGrades[sub] = 6 + Math.floor(Math.random() * 4);
            }
          });
          student.semestersGrades[sem] = newGrades;
        }
      }
    }
    
    // Sync current grades mapping
    if (student.semestersGrades[currentSem]) {
      student.grades = { ...student.semestersGrades[currentSem] };
    }
    
    student.cgpa = calculateCgpa(student);
  };

  let students = JSON.parse(localStorage.getItem('students'));
  if (!students || !students[0] || !students[0].hasOwnProperty('grades')) {
    students = defaultStudents;
  }
  
  // Apply migration to all loaded records
  students.forEach(s => migrateStudentAttendance(s));
  localStorage.setItem('students', JSON.stringify(students));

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
          backlogs: studentPayload.backlogs || 0,
          attendance: parseInt(studentPayload.attendance) || 85,
          status: studentPayload.status || 'Active'
        })
      });
    } catch (err) {
      console.error("Failed to persist student to MySQL database: ", err);
    }
  };

  const fetchStudentsFromDatabase = async () => {
    try {
      const res = await fetch('/api/portal/students');
      const dbStudents = await res.json();
      
      const mapped = dbStudents.map(s => {
        let grades = { DAA: 9, CD: 8, SE: 9, OT: 8 };
        if (s.grades) {
          try { grades = typeof s.grades === 'string' ? JSON.parse(s.grades) : s.grades; } catch (e) {}
        }
        let feeDetails = { total: 45000, paid: 45000, dues: 0, transactions: [{ date: "2026-01-10", amount: 45000, status: "Success", receiptId: "PMEC-REC-1092" }] };
        if (s.fee_details) {
          try { feeDetails = typeof s.fee_details === 'string' ? JSON.parse(s.fee_details) : s.fee_details; } catch (e) {}
        }
        let uploadedDocs = [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }];
        if (s.uploaded_docs) {
          try { uploadedDocs = typeof s.uploaded_docs === 'string' ? JSON.parse(s.uploaded_docs) : s.uploaded_docs; } catch (e) {}
        }
        
        return {
          name: s.name,
          roll: s.roll_number,
          email: s.email,
          branch: s.department === "Computer Science" ? "CSE" : (s.department === "Information Technology" ? "IT" : (s.department === "Electronics" ? "ETC" : (s.department === "Mechanical" ? "ME" : (s.department === "Civil" ? "CE" : s.department)))),
          semester: s.semester || "6",
          cgpa: parseFloat(s.gpa).toFixed(2),
          attendance: s.classes_attended.toString(),
          classesAttended: s.classes_attended,
          classesHeld: s.classes_held || 100,
          status: s.status || "Active",
          password: s.password || "pmec123",
          grades,
          feeDetails,
          uploadedDocs
        };
      });

      students.length = 0;
      mapped.forEach(st => {
        migrateStudentAttendance(st);
        students.push(st);
      });
      
      localStorage.setItem('students', JSON.stringify(students));
      if (typeof renderStudents === 'function') {
        renderStudents();
      }
    } catch (err) {
      console.error("Failed to load students from central MySQL backend: ", err);
    }
  };

  // Run async load from database on startup
  fetchStudentsFromDatabase();

  // ==========================================
  // 2. SPA View Switching Logic
  // ==========================================
  const landingView = document.getElementById('landing-view');
  const dashboardView = document.getElementById('dashboard-view');
  const navDashboardBtn = document.getElementById('navDashboardBtn');
  const navStudentPortalBtn = document.getElementById('navStudentPortalBtn');
  const sidebarBackHomeBtn = document.getElementById('sidebarBackHomeBtn');
  const portalBackHomeBtn = document.getElementById('portalBackHomeBtn');
  
  const switchView = (viewName) => {
    if (viewName === 'dashboard') {
      landingView.classList.remove('active');
      dashboardView.classList.add('active');
      document.body.classList.add('dashboard-active');
      document.body.classList.remove('student-portal-active');
      document.body.classList.remove('admin-portal-active');
      
      // Reset sidebar collapsed on entering dashboard
      sidebar.classList.remove('active');
      if (window.innerWidth <= 768) {
        sidebar.classList.remove('collapsed');
      }

      // Default back to Dashboard Home hub when entering
      const hubBtn = document.querySelector('.menu-item[data-module="dashboard-hub"]');
      if (hubBtn) hubBtn.click();

      window.scrollTo(0, 0);
      renderStudents(); // Redraw student DB on load
      logEvent('Dashboard Portal loaded.', 'info');
    } else if (viewName === 'student-portal') {
      landingView.classList.remove('active');
      dashboardView.classList.add('active'); // Dashboard view container must be active
      document.body.classList.remove('dashboard-active');
      document.body.classList.remove('admin-portal-active');
      document.body.classList.add('student-portal-active'); // Applies student-only styles
      
      // Activate student-management module in sidebar
      const studentMgmtBtn = document.querySelector('.menu-item[data-module="student-management"]');
      if (studentMgmtBtn) {
        studentMgmtBtn.click();
      }

      // Activate student-portal-view sub-tab panel
      const studentPortalTabBtn = document.querySelector('.sub-tab-btn[data-sub-tab="student-portal-view"]');
      if (studentPortalTabBtn) {
        studentPortalTabBtn.click();
      }

      window.scrollTo(0, 0);
      updateStudentPortalUI(); // Trigger portal state updates
      logEvent('Student Portal loaded.', 'info');
    } else if (viewName === 'admin-portal') {
      landingView.classList.remove('active');
      dashboardView.classList.add('active');
      document.body.classList.remove('dashboard-active');
      document.body.classList.remove('student-portal-active');
      document.body.classList.add('admin-portal-active');

      // Activate placement-portal module in sidebar
      const placementPortalBtn = document.querySelector('.menu-item[data-module="placement-portal"]');
      if (placementPortalBtn) {
        placementPortalBtn.click();
      }

      if (window.switchPanel) {
        window.switchPanel('portal-admin');
      }

      window.scrollTo(0, 0);
      logEvent('Admin Portal loaded.', 'info');
    } else {
      dashboardView.classList.remove('active');
      landingView.classList.add('active');
      document.body.classList.remove('dashboard-active');
      document.body.classList.remove('student-portal-active');
      document.body.classList.remove('admin-portal-active');
      window.scrollTo(0, 0);
    }
  };

  window.switchView = switchView;

  // Nav dashboard button click
  navDashboardBtn.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('dashboard');
  });

  // Nav student portal button click
  if (navStudentPortalBtn) {
    navStudentPortalBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('student-portal');
    });
  }

  // Nav admin portal button click
  const navAdminPortalBtn = document.getElementById('navAdminPortalBtn');
  if (navAdminPortalBtn) {
    navAdminPortalBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('admin-portal');
    });
  }

  // Sidebar back home button click
  sidebarBackHomeBtn.addEventListener('click', () => {
    switchView('landing');
  });

  // Portal Back to Home button click
  if (portalBackHomeBtn) {
    portalBackHomeBtn.addEventListener('click', () => {
      switchView('landing');
    });
  }

  // Portal Back to Landing links click (e.g. from login/registration forms)
  const bindPortalBackLinks = () => {
    const portalBackLinks = document.querySelectorAll('.portal-back-link');
    portalBackLinks.forEach(link => {
      // Avoid duplicate listeners by replacing element or clone if needed, 
      // but standard addEventListener on load is sufficient.
      link.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('landing');
      });
    });
  };
  bindPortalBackLinks();

  // ==========================================
  // 3. Global Theme Management (Synced Toggles)
  // ==========================================
  const landingThemeToggle = document.getElementById('theme-toggle');
  const dashThemeToggle = document.getElementById('dash-theme-toggle');

  const applyTheme = (theme) => {
    const landingIcon = landingThemeToggle.querySelector('i');
    const dashIcon = dashThemeToggle.querySelector('i');
    const isDark = theme === 'dark';
    
    if (isDark) {
      document.body.classList.add('dark-mode');
      landingIcon.className = 'fa-solid fa-sun';
      dashIcon.className = 'fa-solid fa-sun';
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      landingIcon.className = 'fa-solid fa-moon';
      dashIcon.className = 'fa-solid fa-moon';
      localStorage.setItem('theme', 'light');
    }

    const host = document.getElementById('placement-portal-section');
    if (host) {
      if (isDark) {
        host.classList.remove('light-theme');
      } else {
        host.classList.add('light-theme');
      }
    }

    // Dynamic iframe theme synchronization
    const syncIframeTheme = (iframe) => {
      try {
        const doc = iframe.contentDocument || iframe.contentWindow.document;
        if (doc && doc.body) {
          if (isDark) {
            doc.body.classList.remove('light-mode');
          } else {
            doc.body.classList.add('light-mode');
          }
        }
      } catch (err) {
        // Safe ignore on console warning
      }
    };

    const aFrame = document.getElementById('analytics-iframe');
    const rFrame = document.getElementById('reports-iframe');
    if (aFrame) syncIframeTheme(aFrame);
    if (rFrame) syncIframeTheme(rFrame);
  };

  // Sync theme on initial load (default to light mode unless explicitly toggled to dark by user)
  const savedTheme = localStorage.getItem('theme');
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

  // Add click listeners to both buttons
  landingThemeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    applyTheme(nextTheme);
  });

  dashThemeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    applyTheme(nextTheme);
  });

  // ==========================================
  // 4. Landing Page Components & Scroll Triggers
  // ==========================================
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  
  // Navbar shadows on scroll
  window.addEventListener('scroll', () => {
    if (landingView.classList.contains('active')) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      
      // Auto-highlight active links on scroll
      const sections = document.querySelectorAll('#landing-view section');
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      const navItems = document.querySelectorAll('.nav-links a');
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-section') === current) {
          item.classList.add('active');
        }
      });
    }
  });

  // Mobile menu navbar drawer toggle
  mobileToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
    const isMenuOpen = navbar.classList.contains('active');
    mobileToggle.querySelector('i').className = isMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  });

  // Smooth scroll anchors clicks
  const anchors = document.querySelectorAll('.nav-links a, #heroApplyBtn, #heroDiscoverBtn');
  anchors.forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        
        // Ensure landing view is active
        switchView('landing');

        const targetEl = document.querySelector(href);
        if (targetEl) {
          // Close mobile menu
          navbar.classList.remove('active');
          mobileToggle.querySelector('i').className = 'fa-solid fa-bars';

          const offsetTop = targetEl.offsetTop - 90;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Scroll Stats numbers observers
  const statsSection = document.getElementById('about');
  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;

  const animateCounters = () => {
    statNumbers.forEach(stat => {
      const target = +stat.getAttribute('data-target');
      const duration = 1500;
      const stepTime = Math.abs(Math.floor(duration / target));
      let currentNum = 0;
      
      const timer = setInterval(() => {
        if (target > 100) {
          currentNum += Math.ceil(target / 50);
        } else {
          currentNum++;
        }
        
        if (currentNum >= target) {
          stat.textContent = target.toLocaleString() + '+';
          clearInterval(timer);
        } else {
          stat.textContent = currentNum.toLocaleString() + '+';
        }
      }, stepTime || 20);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated && landingView.classList.contains('active')) {
        animateCounters();
        animated = true;
      }
    });
  }, { threshold: 0.2 });

  if (statsSection) {
    observer.observe(statsSection);
  }

  // Course Tab Switchers
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabId = button.getAttribute('data-tab');
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      button.classList.add('active');
      const activeContent = document.getElementById(tabId);
      if (activeContent) {
        activeContent.classList.add('active');
      }
    });
  });

  // ==========================================
  // 5. Landing Admissions Form Logic
  // ==========================================
  const admissionForm = document.getElementById('admissionForm');
  const formSteps = document.querySelectorAll('.form-step');
  const progressSteps = document.querySelectorAll('.progress-step');
  const progressLines = document.querySelectorAll('.progress-line');
  const programTypeSelect = document.getElementById('programType');
  const branchSelect = document.getElementById('courseBranch');
  let currentFormStep = 1;

  programTypeSelect.addEventListener('change', (e) => {
    const selectedProgram = e.target.value;
    const branchOptions = branchSelect.querySelectorAll('option.branch-opt');
    branchSelect.value = "";
    
    branchOptions.forEach(option => {
      if (option.classList.contains(`${selectedProgram}-opt`)) {
        option.classList.remove('hidden');
      } else {
        option.classList.add('hidden');
      }
    });
  });

  const validateField = (input) => {
    const group = input.closest('.form-group');
    if (!group) return true;
    let isValid = true;

    if (input.required) {
      if (input.type === 'checkbox') isValid = input.checked;
      else if (input.type === 'file') isValid = input.files.length > 0;
      else isValid = input.value.trim() !== '';
    }

    if (isValid && input.value.trim() !== '') {
      if (input.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(input.value);
      } else if (input.type === 'tel') {
        const phoneRegex = /^[0-9]{10}$/;
        isValid = phoneRegex.test(input.value);
      } else if (input.id === 'tenthPercent' || input.id === 'twelfthPercent') {
        const val = parseFloat(input.value);
        isValid = !isNaN(val) && val >= 0 && val <= 100;
      } else if (input.id === 'examRank') {
        const val = parseInt(input.value, 10);
        isValid = !isNaN(val) && val > 0;
      }
    }

    if (!isValid) group.classList.add('invalid');
    else group.classList.remove('invalid');
    return isValid;
  };

  const validateStep = (stepNum) => {
    const stepContainer = document.querySelector(`.form-step[data-step="${stepNum}"]`);
    const inputs = stepContainer.querySelectorAll('input, select');
    let stepValid = true;

    inputs.forEach(input => {
      const isFieldValid = validateField(input);
      if (!isFieldValid) stepValid = false;
    });

    return stepValid;
  };

  const updateFormUI = () => {
    formSteps.forEach(step => {
      step.classList.remove('active');
      if (+step.getAttribute('data-step') === currentFormStep) {
        step.classList.add('active');
      }
    });

    progressSteps.forEach((step, idx) => {
      const stepIdx = idx + 1;
      step.classList.remove('active', 'completed');
      
      if (stepIdx === currentFormStep) {
        step.classList.add('active');
      } else if (stepIdx < currentFormStep) {
        step.classList.add('completed');
        step.querySelector('.step-num').innerHTML = '<i class="fa-solid fa-check"></i>';
      } else {
        step.querySelector('.step-num').textContent = stepIdx;
      }
    });

    progressLines.forEach((line, idx) => {
      const lineIdx = idx + 1;
      line.classList.remove('completed');
      if (lineIdx < currentFormStep) {
        line.classList.add('completed');
      }
    });
  };

  document.querySelectorAll('.btn-next').forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentFormStep)) {
        currentFormStep++;
        updateFormUI();
        const formTop = document.getElementById('admission').offsetTop - 90;
        window.scrollTo({ top: formTop, behavior: 'smooth' });
      }
    });
  });

  document.querySelectorAll('.btn-prev').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentFormStep > 1) {
        currentFormStep--;
        updateFormUI();
      }
    });
  });

  admissionForm.querySelectorAll('input, select').forEach(input => {
    input.addEventListener('input', () => {
      if (input.closest('.form-group').classList.contains('invalid')) {
        validateField(input);
      }
    });
    input.addEventListener('change', () => {
      validateField(input);
    });
  });

  // Dropzone helper triggers
  const setupDropzone = (dropzoneId, fileInputId) => {
    const dropzone = document.getElementById(dropzoneId);
    const input = document.getElementById(fileInputId);
    if (!dropzone || !input) return;

    const preview = dropzone.querySelector('.file-preview');
    const infoText = dropzone.querySelector('p');
    const icon = dropzone.querySelector('i.fa-cloud-arrow-up');
    const removeBtn = dropzone.querySelector('.remove-file-btn');

    const handleFile = (file) => {
      if (!file) return;
      const maxSize = 2 * 1024 * 1024;
      if (file.size > maxSize) {
        alert(`File ${file.name} is too large. Max size is 2MB.`);
        return;
      }

      preview.querySelector('.file-name').textContent = file.name;
      preview.classList.remove('hidden');
      infoText.classList.add('hidden');
      icon.classList.add('hidden');
      
      const parentFormGroup = dropzone.closest('.form-group');
      if (parentFormGroup) {
        parentFormGroup.classList.remove('invalid');
      }
    };

    dropzone.addEventListener('click', (e) => {
      if (e.target.closest('.remove-file-btn') || e.target.closest('.file-preview')) return;
      input.click();
    });

    input.addEventListener('change', () => {
      if (input.files.length > 0) handleFile(input.files[0]);
    });

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('dragover');
    });

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files.length > 0) {
        input.files = e.dataTransfer.files;
        handleFile(e.dataTransfer.files[0]);
        input.dispatchEvent(new Event('change'));
      }
    });

    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      input.value = '';
      preview.classList.add('hidden');
      infoText.classList.remove('hidden');
      icon.classList.remove('hidden');
      
      const parentFormGroup = dropzone.closest('.form-group');
      if (parentFormGroup) {
        validateField(input);
      }
    });
  };

  setupDropzone('dropzonePhoto', 'photoFile');
  setupDropzone('dropzoneRankCard', 'rankCardFile');
  setupDropzone('dropzonePortalDoc', 'portalDocFile');

  // Success Modal submission
  const successModal = document.getElementById('successModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalAppId = document.getElementById('modalAppId');
  const modalName = document.getElementById('modalName');
  const modalBranch = document.getElementById('modalBranch');

  admissionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateStep(currentFormStep)) {
      const nameVal = document.getElementById('fullName').value;
      const branchOption = branchSelect.options[branchSelect.selectedIndex];
      const branchText = branchOption ? branchOption.text : '';
      const randomAppId = `PMEC-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      modalName.textContent = nameVal;
      modalBranch.textContent = branchText;
      modalAppId.textContent = randomAppId;
      successModal.classList.add('active');
    }
  });

  modalCloseBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
    admissionForm.reset();
    document.querySelectorAll('.file-preview').forEach(preview => preview.classList.add('hidden'));
    document.querySelectorAll('.file-dropzone p, .file-dropzone i.fa-cloud-arrow-up').forEach(el => el.classList.remove('hidden'));
    currentFormStep = 1;
    updateFormUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==========================================
  // 6. Dashboard Components (Sidebar Menu collapse)
  // ==========================================
  const sidebar = document.getElementById('sidebar');
  const menuCollapseBtn = document.getElementById('menuCollapseBtn');

  menuCollapseBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    const icon = menuCollapseBtn.querySelector('i');
    icon.className = sidebar.classList.contains('collapsed') ? 'fa-solid fa-bars' : 'fa-solid fa-bars-staggered';
  });

  // Sidebar dynamic navigation switcher
  const menuItems = document.querySelectorAll('.menu-item[data-module]');
  const moduleViews = document.querySelectorAll('.module-view');
  const moduleTitle = document.getElementById('moduleTitle');

  const moduleTitlesMapping = {
    'dashboard-hub': 'Campus Control Hub',
    'student-management': 'Student Directory',
    'placement-portal': 'Campus Placements',
    'ai-assistant': 'PMEC AI Assistant',
    'analytics': 'System Analytics',
    'admin-reports': 'Reports & Export'
  };

  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      const selectedModule = item.getAttribute('data-module');
      
      // If module is disabled/locked, show coming soon warning
      if (item.classList.contains('disabled-module')) {
        alert("This module is currently coming soon. For now, only the Student Management module is active!");
        return;
      }

      menuItems.forEach(m => m.classList.remove('active'));
      item.classList.add('active');
      moduleTitle.textContent = moduleTitlesMapping[selectedModule] || 'Dashboard';

      moduleViews.forEach(view => {
        view.classList.remove('active');
        if (view.id === `${selectedModule}-section`) {
          view.classList.add('active');
        }
      });
      
      // Collapses mobile drawers
      if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
      }
    });
  });

  // Admin Workspace Scratchpad initialization
  const adminScratchpad = document.getElementById('adminScratchpad');
  if (adminScratchpad) {
    adminScratchpad.value = localStorage.getItem('adminNotes') || '';
    adminScratchpad.addEventListener('input', (e) => {
      localStorage.setItem('adminNotes', e.target.value);
    });
  }

  // Mobile menu button hook inside dashboard
  const headerMenuBtn = document.querySelector('.menu-collapse-btn');
  headerMenuBtn.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.stopPropagation();
      sidebar.classList.toggle('active');
    }
  });

  // ==========================================
  // 7. Student Management CRUD logic
  // ==========================================
  const studentTableBody = document.getElementById('studentTableBody');
  const tableEmptyState = document.getElementById('tableEmptyState');
  const studentsTable = document.getElementById('studentsTable');
  const searchInput = document.getElementById('studentSearch');
  const branchFilter = document.getElementById('branchFilter');
  const semesterFilter = document.getElementById('semesterFilter');

  const totalStudentsText = document.getElementById('statTotalStudents');
  const avgCgpaText = document.getElementById('statAvgCgpa');
  const avgAttendanceText = document.getElementById('statAvgAttendance');
  const activeStudentsText = document.getElementById('statActiveStudents');

  const calculateStatistics = () => {
    if (students.length === 0) {
      totalStudentsText.textContent = '0';
      avgCgpaText.textContent = '0.0';
      avgAttendanceText.textContent = '0%';
      activeStudentsText.textContent = '0';
      return;
    }

    const totalCount = students.length;
    let totalCgpa = 0;
    let totalAttend = 0;
    let activeCount = 0;

    students.forEach(s => {
      totalCgpa += parseFloat(s.cgpa) || 0;
      totalAttend += parseFloat(s.attendance) || 0;
      if (s.status === 'Active') activeCount++;
    });

    totalStudentsText.textContent = totalCount;
    avgCgpaText.textContent = (totalCgpa / totalCount).toFixed(2);
    avgAttendanceText.textContent = `${(totalAttend / totalCount).toFixed(1)}%`;
    activeStudentsText.textContent = activeCount;

    const hubTotalStudents = document.getElementById('hubTotalStudents');
    if (hubTotalStudents) hubTotalStudents.textContent = totalCount;
  };

  const syncRegisteredStudentToDatabase = () => {
    if (!window.placementStore || !window.placementStore.getUserProfile) return;
    const profile = window.placementStore.getUserProfile();
    if (!profile || !profile.roll) return;

    // Load active students from localStorage
    let localStudents = JSON.parse(localStorage.getItem('students')) || [];
    if (localStudents.length === 0) {
      localStudents = [...defaultStudents];
    }

    const attendanceVal = parseInt(profile.attendance) || 85;

    const updatedStudentData = {
      name: profile.name || "Axit Kumar",
      roll: profile.roll,
      branch: profile.branch ? (profile.branch.includes("Computer") ? "CSE" : (profile.branch.includes("Electronics") ? "ETC" : (profile.branch.includes("Electrical") ? "EE" : (profile.branch.includes("Mech") ? "ME" : "CSE")))) : "CSE",
      semester: "6", // default semester
      cgpa: parseFloat(profile.cgpa) ? parseFloat(profile.cgpa).toFixed(2) : "8.85",
      attendance: attendanceVal.toString(),
      status: "Active",
      email: profile.email || "student@pmec.ac.in",
      password: "pmec123",
      classesAttended: attendanceVal,
      classesHeld: 100,
      grades: { DAA: 9, CD: 9, SE: 9, OT: 8 },
      feeDetails: { total: 45000, paid: 45000, dues: 0, transactions: [{ date: "2026-01-10", amount: 45000, status: "Success", receiptId: "PMEC-REC-1092" }] },
      uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }]
    };

    // Check if student already exists in the roster by roll number
    const existingStudentIndex = localStudents.findIndex(s => s.roll === profile.roll);
    
    if (existingStudentIndex !== -1) {
      localStudents[existingStudentIndex] = {
        ...localStudents[existingStudentIndex],
        ...updatedStudentData
      };
    } else {
      localStudents.unshift(updatedStudentData);
    }

    // Save back to localStorage and local students reference
    localStorage.setItem('students', JSON.stringify(localStudents));
    
    // Mutate parent closure students array
    students.length = 0;
    localStudents.forEach(s => students.push(s));
    
    // Trigger render
    if (typeof renderStudents === 'function') {
      renderStudents();
    }
  };

  // Expose globally
  window.syncRegisteredStudentToDatabase = syncRegisteredStudentToDatabase;

  const renderStudents = () => {
    studentTableBody.innerHTML = '';
    const query = searchInput.value.toLowerCase().trim();
    const selectedBranch = branchFilter.value;
    const selectedSemester = semesterFilter.value;

    const filteredStudents = students.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(query) || student.roll.includes(query);
      const matchesBranch = selectedBranch === '' || student.branch === selectedBranch;
      const matchesSemester = selectedSemester === '' || student.semester === selectedSemester;
      return matchesSearch && matchesBranch && matchesSemester;
    });

    calculateStatistics();

    if (filteredStudents.length === 0) {
      studentsTable.classList.add('hidden');
      tableEmptyState.classList.remove('hidden');
      return;
    }

    studentsTable.classList.remove('hidden');
    tableEmptyState.classList.add('hidden');

    filteredStudents.forEach(student => {
      const tr = document.createElement('tr');
      const pct = parseFloat(student.attendance) || 0;
      let attendClass = 'attendance-high';
      if (pct < 75) attendClass = 'attendance-low';
      else if (pct < 85) attendClass = 'attendance-warn';

      let statusClass = 'status-active';
      if (student.status === 'Inactive') statusClass = 'status-inactive';
      else if (student.status === 'Suspended') statusClass = 'status-suspended';

      tr.innerHTML = `
        <td class="student-roll-cell">${student.roll}</td>
        <td class="student-name-cell">${student.name}</td>
        <td>${student.branch}</td>
        <td>${student.semester}th Sem</td>
        <td class="student-cgpa-cell">${parseFloat(student.cgpa).toFixed(2)}</td>
        <td>
          <div class="attendance-progress-wrapper">
            <span class="attendance-pct">${pct}%</span>
            <div class="attendance-bar">
              <div class="attendance-bar-fill ${attendClass}" style="width: ${pct}%"></div>
            </div>
          </div>
        </td>
        <td><span class="status-badge ${statusClass}">${student.status}</span></td>
        <td>
          <div class="action-buttons">
            <button class="icon-btn view" data-roll="${student.roll}" title="View Profile"><i class="fa-solid fa-eye"></i></button>
            <button class="icon-btn edit" data-roll="${student.roll}" title="Edit Student"><i class="fa-solid fa-pen"></i></button>
            <button class="icon-btn delete" data-roll="${student.roll}" title="Delete Record"><i class="fa-solid fa-trash-can"></i></button>
          </div>
        </td>
      `;
      studentTableBody.appendChild(tr);
    });

    attachActionListeners();
  };

  searchInput.addEventListener('input', renderStudents);
  branchFilter.addEventListener('change', renderStudents);
  semesterFilter.addEventListener('change', renderStudents);

  // Student operations Modal bindings
  const studentModal = document.getElementById('studentModal');
  const studentForm = document.getElementById('studentForm');
  const modalTitleText = document.getElementById('modalTitleText');
  const closeStudentModalBtn = document.getElementById('closeStudentModalBtn');
  const cancelStudentBtn = document.getElementById('cancelStudentBtn');
  
  const studentRollInput = document.getElementById('studentRoll');
  const studentNameInput = document.getElementById('studentName');
  const studentEmailInput = document.getElementById('studentEmail');
  const studentBranchSelect = document.getElementById('studentBranch');
  const studentSemesterSelect = document.getElementById('studentSemester');
  const studentCgpaInput = document.getElementById('studentCgpa');
  const studentAttendanceInput = document.getElementById('studentAttendance');
  const studentStatusSelect = document.getElementById('studentStatus');
  const editOriginalRoll = document.getElementById('editOriginalRoll');

  document.getElementById('addStudentBtn').addEventListener('click', () => {
    studentForm.reset();
    editOriginalRoll.value = '';
    studentForm.querySelectorAll('.form-group').forEach(group => group.classList.remove('invalid'));
    studentRollInput.removeAttribute('disabled');
    modalTitleText.textContent = "Add New Student";
    studentModal.classList.add('active');
  });

  const closeStudentModal = () => studentModal.classList.remove('active');
  closeStudentModalBtn.addEventListener('click', closeStudentModal);
  cancelStudentBtn.addEventListener('click', closeStudentModal);

  const validateStudentFormInput = (input) => {
    const group = input.closest('.form-group');
    if (!group) return true;
    let valid = true;

    if (input.required) valid = input.value.trim() !== '';

    if (valid && input.value.trim() !== '') {
      if (input.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        valid = emailRegex.test(input.value);
      } else if (input.id === 'studentCgpa') {
        const val = parseFloat(input.value);
        valid = !isNaN(val) && val >= 0 && val <= 10;
      } else if (input.id === 'studentAttendance') {
        const val = parseFloat(input.value);
        valid = !isNaN(val) && val >= 0 && val <= 100;
      }
    }

    if (!valid) group.classList.add('invalid');
    else group.classList.remove('invalid');
    return valid;
  };

  studentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const inputs = studentForm.querySelectorAll('input, select');
    let formValid = true;

    inputs.forEach(input => {
      if (input.id !== 'editOriginalRoll') {
        const isFieldValid = validateStudentFormInput(input);
        if (!isFieldValid) formValid = false;
      }
    });

    if (!formValid) return;

    const rollVal = studentRollInput.value.trim();
    const nameVal = studentNameInput.value.trim();
    const emailVal = studentEmailInput.value.trim();
    const branchVal = studentBranchSelect.value;
    const semesterVal = studentSemesterSelect.value;
    const cgpaVal = studentCgpaInput.value.trim();
    const attendanceVal = studentAttendanceInput.value.trim();
    const statusVal = studentStatusSelect.value;
    const originalRollVal = editOriginalRoll.value;

    if (originalRollVal !== rollVal) {
      const rollExists = students.some(s => s.roll === rollVal);
      if (rollExists) {
        studentRollInput.closest('.form-group').classList.add('invalid');
        return;
      }
    }

    let studentToSave = null;

    if (originalRollVal) {
      const idx = students.findIndex(s => s.roll === originalRollVal);
      if (idx !== -1) {
        students[idx] = {
          ...students[idx],
          name: nameVal,
          roll: rollVal,
          email: emailVal,
          branch: branchVal,
          semester: semesterVal,
          cgpa: cgpaVal,
          attendance: attendanceVal,
          status: statusVal
        };
        migrateStudentAttendance(students[idx]);
        studentToSave = students[idx];
        logEvent(`Student record updated. Roll: ${rollVal}`, 'info');
      }
    } else {
      const parsedCgpa = parseFloat(cgpaVal) || 8.0;
      const parsedAttendance = parseFloat(attendanceVal) || 85;
      const payload = {
        name: nameVal,
        roll: rollVal,
        email: emailVal,
        branch: branchVal,
        semester: semesterVal,
        cgpa: cgpaVal,
        attendance: attendanceVal,
        status: statusVal,
        password: "pmec123",
        classesAttended: Math.round(parsedAttendance),
        classesHeld: 100,
        grades: { 
          DAA: Math.min(10, Math.max(0, Math.round(parsedCgpa))), 
          CD: Math.min(10, Math.max(0, Math.round(parsedCgpa))), 
          SE: Math.min(10, Math.max(0, Math.round(parsedCgpa))), 
          OT: Math.min(10, Math.max(0, Math.round(parsedCgpa))) 
        },
        feeDetails: { 
          total: 45000, 
          paid: 45000, 
          dues: 0, 
          transactions: [{ 
            date: new Date().toISOString().split('T')[0], 
            amount: 45000, 
            status: "Success", 
            receiptId: `PMEC-REC-${Math.floor(1000 + Math.random() * 9000)}` 
          }] 
        },
        uploadedDocs: [{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }]
      };
      migrateStudentAttendance(payload);
      students.push(payload);
      studentToSave = payload;
      logEvent(`Added new student record. Roll: ${rollVal}`, 'success');
    }

    if (studentToSave) {
      await saveStudentToDatabase(studentToSave);
      await fetchStudentsFromDatabase();
    }
    closeStudentModal();
  });

  studentForm.querySelectorAll('input, select').forEach(input => {
    input.addEventListener('input', () => {
      if (input.closest('.form-group').classList.contains('invalid')) {
        validateStudentFormInput(input);
      }
    });
    input.addEventListener('change', () => {
      validateStudentFormInput(input);
    });
  });

  // Delete modal buttons bindings
  const confirmModal = document.getElementById('confirmModal');
  const deleteRollHolder = document.getElementById('deleteRollHolder');
  const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
  const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

  cancelDeleteBtn.addEventListener('click', () => confirmModal.classList.remove('active'));
  confirmDeleteBtn.addEventListener('click', async () => {
    const rollToDelete = deleteRollHolder.value;
    try {
      await fetch(`/api/portal/students/${rollToDelete}`, {
        method: 'DELETE'
      });
    } catch (err) {
      console.error("Failed to delete student from database: ", err);
    }
    await fetchStudentsFromDatabase();
    logEvent(`Deleted student record. Roll: ${rollToDelete}`, 'warn');
    confirmModal.classList.remove('active');
  });

  // Profile Card displays bindings
  const profileModal = document.getElementById('profileModal');
  const closeProfileModalBtn = document.getElementById('closeProfileModalBtn');
  const closeProfCardBtn = document.getElementById('closeProfCardBtn');
  const profName = document.getElementById('profName');
  const profRoll = document.getElementById('profRoll');
  const profStatus = document.getElementById('profStatus');
  const profBranch = document.getElementById('profBranch');
  const profSemester = document.getElementById('profSemester');
  const profEmail = document.getElementById('profEmail');
  const profCgpa = document.getElementById('profCgpa');
  const profAttendance = document.getElementById('profAttendance');
  const profAvatar = document.getElementById('profAvatar');
  const profAttendContainer = document.getElementById('profAttendContainer');

  const modalTabButtons = document.querySelectorAll('.modal-tab-btn');
  const modalTabPanels = document.querySelectorAll('.modal-card .modal-tab-panel');

  modalTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetPanelId = btn.getAttribute('data-modal-tab');

      modalTabButtons.forEach(b => b.classList.remove('active'));
      modalTabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(targetPanelId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  const getLetterGrade = (point) => {
    const pt = Number(point);
    if (pt >= 10) return "O";
    if (pt >= 9) return "E";
    if (pt >= 8) return "A";
    if (pt >= 7) return "B";
    if (pt >= 6) return "C";
    if (pt >= 5) return "D";
    return "F";
  };

  const renderAdminDocsList = (student) => {
    const adminDocsTableBody = document.getElementById('adminDocsTableBody');
    if (!adminDocsTableBody) return;
    adminDocsTableBody.innerHTML = '';

    const docs = student.uploadedDocs || [];
    if (docs.length === 0) {
      adminDocsTableBody.innerHTML = `<tr><td colspan="3" class="text-center text-muted">No files submitted.</td></tr>`;
    } else {
      docs.forEach((doc, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><strong>${doc.name}</strong></td>
          <td>${doc.date}</td>
          <td>
            <button type="button" class="btn btn-sm btn-danger delete-doc-btn" data-roll="${student.roll}" data-idx="${idx}">
              <i class="fa-solid fa-trash-can"></i> Remove
            </button>
          </td>
        `;
        adminDocsTableBody.appendChild(tr);
      });

      adminDocsTableBody.querySelectorAll('.delete-doc-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const roll = btn.getAttribute('data-roll');
          const idx = parseInt(btn.getAttribute('data-idx'));
          const sObj = students.find(x => x.roll === roll);
          if (sObj && sObj.uploadedDocs) {
            const removed = sObj.uploadedDocs.splice(idx, 1);
            localStorage.setItem('students', JSON.stringify(students));
            logEvent(`Removed student document: ${removed[0].name}`, 'warn');
            renderAdminDocsList(sObj);
          }
        });
      });
    }
  };

  const adminGradesForm = document.getElementById('adminGradesForm');
  if (adminGradesForm) {
    adminGradesForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const roll = document.getElementById('gradesOriginalRoll').value;
      const s = students.find(x => x.roll === roll);
      if (!s) return;

      const subjects = getTimetableSubjects(s.branch, s.semester);
      const newGrades = {};
      let formIsValid = true;

      subjects.forEach((sub, idx) => {
        const inputEl = document.getElementById(`gradeSub_${idx}`);
        if (inputEl) {
          const val = Number(inputEl.value);
          if (isNaN(val) || val < 0 || val > 10) {
            inputEl.closest('.form-group').classList.add('invalid');
            formIsValid = false;
          } else {
            inputEl.closest('.form-group').classList.remove('invalid');
            newGrades[sub] = val;
          }
        }
      });

      if (!formIsValid) return;

      s.grades = newGrades;

      if (!s.semestersGrades) {
        s.semestersGrades = {};
      }
      s.semestersGrades[s.semester] = { ...s.grades };

      s.cgpa = calculateCgpa(s);

      localStorage.setItem('students', JSON.stringify(students));
      logEvent(`Updated grades and CGPA (${s.cgpa}) for Roll ${s.roll}`, 'success');
      alert(`Grades saved! Overall CGPA recalculated to ${s.cgpa}`);

      const profCgpa = document.getElementById('profCgpa');
      if (profCgpa) profCgpa.textContent = parseFloat(s.cgpa).toFixed(2);

      renderStudents();
    });
  }

  const closeProfileModal = () => profileModal.classList.remove('active');
  closeProfileModalBtn.addEventListener('click', closeProfileModal);
  closeProfCardBtn.addEventListener('click', closeProfileModal);

  function attachActionListeners() {
    document.querySelectorAll('.icon-btn.view').forEach(btn => {
      btn.addEventListener('click', () => {
        const roll = btn.getAttribute('data-roll');
        const s = students.find(x => x.roll === roll);
        if (!s) return;

        profName.textContent = s.name;
        profRoll.textContent = `Roll: ${s.roll}`;
        profEmail.textContent = s.email;
        profBranch.textContent = `${s.branch} Department`;
        profSemester.textContent = `${s.semester}th Semester`;
        profCgpa.textContent = parseFloat(s.cgpa).toFixed(2);
        profAttendance.textContent = `${s.attendance}%`;
        profAvatar.textContent = s.name.charAt(0);

        profStatus.className = 'status-badge';
        if (s.status === 'Active') {
          profStatus.classList.add('status-active');
          profStatus.textContent = 'Active';
        } else if (s.status === 'Inactive') {
          profStatus.classList.add('status-inactive');
          profStatus.textContent = 'Inactive';
        } else {
          profStatus.classList.add('status-suspended');
          profStatus.textContent = 'Suspended';
        }

        const pctVal = parseFloat(s.attendance) || 0;
        profAttendContainer.style.borderColor = pctVal < 75 ? 'var(--danger-color)' : (pctVal < 85 ? '#f59e0b' : 'var(--success-color)');

        // Reset tabs to first tab on open
        modalTabButtons.forEach(b => b.classList.remove('active'));
        modalTabPanels.forEach(p => p.classList.remove('active'));
        const firstTab = document.querySelector('.modal-tab-btn[data-modal-tab="prof-personal-tab"]');
        if (firstTab) firstTab.classList.add('active');
        const firstPanel = document.getElementById('prof-personal-tab');
        if (firstPanel) firstPanel.classList.add('active');

        // Load grades dynamically
        const gradesOriginalRoll = document.getElementById('gradesOriginalRoll');
        if (gradesOriginalRoll) gradesOriginalRoll.value = s.roll;
        
        const adminGradesFormFields = document.getElementById('adminGradesFormFields');
        if (adminGradesFormFields) {
          adminGradesFormFields.innerHTML = '';
          const subjects = getTimetableSubjects(s.branch, s.semester);
          const studentGrades = s.semestersGrades && s.semestersGrades[s.semester]
            ? s.semestersGrades[s.semester]
            : {};
          
          let html = '';
          for (let i = 0; i < subjects.length; i += 2) {
            const sub1 = subjects[i];
            const sub2 = subjects[i+1];
            
            html += `<div class="form-group-row">`;
            html += `
              <div class="form-group">
                <label for="gradeSub_${i}">${sub1}</label>
                <input type="number" id="gradeSub_${i}" min="0" max="10" step="1" required value="${studentGrades[sub1] || 0}">
                <span class="error-msg">Enter point 0-10</span>
              </div>
            `;
            if (sub2) {
              html += `
                <div class="form-group">
                  <label for="gradeSub_${i+1}">${sub2}</label>
                  <input type="number" id="gradeSub_${i+1}" min="0" max="10" step="1" required value="${studentGrades[sub2] || 0}">
                  <span class="error-msg">Enter point 0-10</span>
                </div>
              `;
            }
            html += `</div>`;
          }
          adminGradesFormFields.innerHTML = html;
        }

        // Load fees summary
        const adminFeePaid = document.getElementById('adminFeePaid');
        const adminFeeDues = document.getElementById('adminFeeDues');
        const adminFeeTransactionsTableBody = document.getElementById('adminFeeTransactionsTableBody');

        if (!s.feeDetails) {
          s.feeDetails = { total: 45000, paid: 0, dues: 45000, transactions: [] };
        }
        s.feeDetails.dues = s.feeDetails.total - s.feeDetails.paid;

        if (adminFeePaid) adminFeePaid.textContent = `₹${Number(s.feeDetails.paid).toLocaleString()}`;
        if (adminFeeDues) adminFeeDues.textContent = `₹${Number(s.feeDetails.dues).toLocaleString()}`;

        if (adminFeeTransactionsTableBody) {
          adminFeeTransactionsTableBody.innerHTML = '';
          const txs = s.feeDetails.transactions || [];
          if (txs.length === 0) {
            adminFeeTransactionsTableBody.innerHTML = `<tr><td colspan="3" class="text-center text-muted">No payments recorded.</td></tr>`;
          } else {
            txs.forEach(tx => {
              const tr = document.createElement('tr');
              tr.innerHTML = `
                <td>${tx.date}</td>
                <td><strong>${tx.receiptId}</strong></td>
                <td>₹${Number(tx.amount).toLocaleString()}</td>
              `;
              adminFeeTransactionsTableBody.appendChild(tr);
            });
          }
        }

        // Load documents
        renderAdminDocsList(s);

        profileModal.classList.add('active');
      });
    });

    document.querySelectorAll('.icon-btn.edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const roll = btn.getAttribute('data-roll');
        const s = students.find(x => x.roll === roll);
        if (!s) return;

        studentRollInput.value = s.roll;
        studentNameInput.value = s.name;
        studentEmailInput.value = s.email;
        studentBranchSelect.value = s.branch;
        studentSemesterSelect.value = s.semester;
        studentCgpaInput.value = s.cgpa;
        studentAttendanceInput.value = s.attendance;
        studentStatusSelect.value = s.status;
        editOriginalRoll.value = s.roll;

        studentRollInput.setAttribute('disabled', 'true');
        modalTitleText.textContent = "Edit Student Details";
        studentForm.querySelectorAll('.form-group').forEach(group => group.classList.remove('invalid'));
        studentModal.classList.add('active');
      });
    });

    document.querySelectorAll('.icon-btn.delete').forEach(btn => {
      btn.addEventListener('click', () => {
        const roll = btn.getAttribute('data-roll');
        deleteRollHolder.value = roll;
        confirmModal.classList.add('active');
      });
    });
  }

  // ==========================================
  // Student Portal & Attendance Management Logic
  // ==========================================
  
  // Set default today's date in attendance selector
  const attendDateEl = document.getElementById('attendDate');
  if (attendDateEl) {
    const today = new Date().toISOString().split('T')[0];
    attendDateEl.value = today;
  }

  // Sub-Tab Switching Logic
  const subTabButtons = document.querySelectorAll('#student-management-section > .sub-tabs-nav > .sub-tab-btn');
  const subTabPanels = document.querySelectorAll('#student-management-section > .sub-tab-panel');

  subTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetPanelId = btn.getAttribute('data-sub-tab');

      subTabButtons.forEach(b => b.classList.remove('active'));
      subTabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(targetPanelId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }

      if (targetPanelId === 'student-db-view') {
        renderStudents();
      } else if (targetPanelId === 'attendance-mgmt-view') {
        renderAttendanceRoster();
      } else if (targetPanelId === 'student-portal-view') {
        updateStudentPortalUI();
      }
    });
  });

  // Student Portal Sub-Tab Switching Logic
  const portalTabButtons = document.querySelectorAll('#portalDashboardContainer > .sub-tabs-nav > .sub-tab-btn');
  const portalTabPanels = document.querySelectorAll('#portalDashboardContainer > .sub-tab-panel');

  portalTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetPanelId = btn.getAttribute('data-sub-tab');

      portalTabButtons.forEach(b => b.classList.remove('active'));
      portalTabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(targetPanelId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }

      // Trigger specific panel updates if needed
      if (targetPanelId === 'portal-home-panel') {
        const currentRoll = sessionStorage.getItem('currentStudentRoll');
        if (currentRoll) renderStudentDashboard(currentRoll);
      } else if (targetPanelId === 'portal-grades-panel') {
        const currentRoll = sessionStorage.getItem('currentStudentRoll');
        if (currentRoll) renderPortalGrades(currentRoll);
      } else if (targetPanelId === 'portal-fees-panel') {
        const currentRoll = sessionStorage.getItem('currentStudentRoll');
        if (currentRoll) renderPortalFees(currentRoll);
      } else if (targetPanelId === 'portal-idcard-panel') {
        const currentRoll = sessionStorage.getItem('currentStudentRoll');
        if (currentRoll) renderPortalIdCard(currentRoll);
      } else if (targetPanelId === 'portal-docs-panel') {
        const currentRoll = sessionStorage.getItem('currentStudentRoll');
        if (currentRoll) renderPortalDocs(currentRoll);
      } else if (targetPanelId === 'portal-timetable-panel') {
        const currentRoll = sessionStorage.getItem('currentStudentRoll');
        if (currentRoll) renderPortalTimetable(currentRoll);
      }
    });
  });

  const renderPortalGrades = (roll, selectedSem) => {
    const student = students.find(s => s.roll === roll);
    if (!student) return;

    const gradesTableBody = document.getElementById('portalGradesTableBody');
    if (!gradesTableBody) return;
    gradesTableBody.innerHTML = '';

    // Initialize semestersGrades if not present
    if (!student.semestersGrades) {
      migrateStudentAttendance(student);
    }

    const currentSem = Number(student.semester) || 1;
    
    // Set up dropdown options dynamically
    const semSelect = document.getElementById('portalReportCardSemSelect');
    if (semSelect) {
      // Rebuild the dropdown options if the roll number changed or options count doesn't match currentSem
      if (semSelect.dataset.roll !== roll || semSelect.options.length !== currentSem) {
        semSelect.innerHTML = '';
        // Loop in descending order so the current semester is listed first
        for (let i = currentSem; i >= 1; i--) {
          const opt = document.createElement('option');
          opt.value = i;
          opt.textContent = `Semester ${i}${i === currentSem ? ' (Current)' : ''}`;
          semSelect.appendChild(opt);
        }
        semSelect.dataset.roll = roll;
      }
      semSelect.value = selectedSem || currentSem;
      
      // Add event listener once
      if (!semSelect.dataset.listenerAttached) {
        semSelect.addEventListener('change', () => {
          renderPortalGrades(roll, Number(semSelect.value));
        });
        semSelect.dataset.listenerAttached = 'true';
      }
    }

    const displaySem = selectedSem || (semSelect ? Number(semSelect.value) : currentSem);

    // Fetch dynamic subjects list for selected branch and semester
    const subjects = getTimetableSubjects(student.branch, displaySem);
    const studentGrades = (student.semestersGrades && student.semestersGrades[displaySem]) 
      ? student.semestersGrades[displaySem] 
      : {};

    subjects.forEach(subTitle => {
      const point = studentGrades[subTitle] || 0;
      const subCode = getSubjectCode(subTitle);
      
      let pointText = `${point} / 10`;
      let letter = getLetterGrade(point);
      let isPass = point >= 5;
      let statusText = isPass ? "Pass" : "Fail";
      let statusClass = isPass ? "text-green" : "text-red";

      // If it is the current semester
      if (Number(displaySem) === Number(currentSem)) {
        statusText = " - ";
        statusClass = "text-muted";
        if (point === 0) {
          pointText = "-";
          letter = "-";
        }
      }

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${subCode}</strong></td>
        <td>${subTitle}</td>
        <td>${pointText}</td>
        <td><strong>${letter}</strong></td>
        <td><span class="${statusClass}" style="font-weight: 700;">${statusText}</span></td>
      `;
      gradesTableBody.appendChild(tr);
    });
  };

  const renderPortalFees = (roll) => {
    const student = students.find(s => s.roll === roll);
    if (!student) return;

    const feePaidAmount = document.getElementById('feePaidAmount');
    const feeDuesAmount = document.getElementById('feeDuesAmount');
    const feePayActionRow = document.getElementById('feePayActionRow');
    const feeTransactionsTableBody = document.getElementById('feeTransactionsTableBody');

    if (!student.feeDetails) {
      student.feeDetails = { total: 45000, paid: 0, dues: 45000, transactions: [] };
    }
    student.feeDetails.dues = student.feeDetails.total - student.feeDetails.paid;

    if (feePaidAmount) feePaidAmount.textContent = `₹${Number(student.feeDetails.paid).toLocaleString()}`;
    if (feeDuesAmount) feeDuesAmount.textContent = `₹${Number(student.feeDetails.dues).toLocaleString()}`;

    if (feePayActionRow) {
      if (student.feeDetails.dues > 0) {
        feePayActionRow.classList.remove('hidden');
      } else {
        feePayActionRow.classList.add('hidden');
      }
    }

    if (feeTransactionsTableBody) {
      feeTransactionsTableBody.innerHTML = '';
      const txs = student.feeDetails.transactions || [];
      if (txs.length === 0) {
        feeTransactionsTableBody.innerHTML = `<tr><td colspan="4" class="text-center text-muted" style="padding: 20px;">No transaction records found.</td></tr>`;
      } else {
        txs.forEach(tx => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>${tx.date}</td>
            <td><strong>${tx.receiptId}</strong></td>
            <td class="text-green" style="font-weight: 700;">₹${Number(tx.amount).toLocaleString()}</td>
            <td><span class="status-badge status-active"><i class="fa-solid fa-circle-check"></i> ${tx.status}</span></td>
          `;
          feeTransactionsTableBody.appendChild(tr);
        });
      }
    }
  };

  const renderPortalIdCard = (roll) => {
    const student = students.find(s => s.roll === roll);
    if (!student) return;

    const idCardAvatar = document.getElementById('idCardAvatar');
    const idCardName = document.getElementById('idCardName');
    const idCardRoll = document.getElementById('idCardRoll');
    const idCardBranch = document.getElementById('idCardBranch');
    const idCardSemester = document.getElementById('idCardSemester');
    const idCardBarcode = document.getElementById('idCardBarcode');

    if (idCardAvatar) idCardAvatar.textContent = student.name.charAt(0);
    if (idCardName) idCardName.textContent = student.name;
    if (idCardRoll) idCardRoll.textContent = `Roll No: ${student.roll}`;
    if (idCardBranch) idCardBranch.textContent = student.branch;
    if (idCardSemester) idCardSemester.textContent = `${student.semester}th Sem`;
    if (idCardBarcode) idCardBarcode.textContent = student.roll;
  };

  const renderPortalDocs = (roll) => {
    const student = students.find(s => s.roll === roll);
    if (!student) return;

    const portalDocsTableBody = document.getElementById('portalDocsTableBody');
    if (!portalDocsTableBody) return;
    portalDocsTableBody.innerHTML = '';

    const docs = student.uploadedDocs || [];
    if (docs.length === 0) {
      portalDocsTableBody.innerHTML = `<tr><td colspan="3" class="text-center text-muted" style="padding: 20px;">No documents uploaded yet.</td></tr>`;
    } else {
      docs.forEach(doc => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><strong>${doc.name}</strong></td>
          <td>${doc.date}</td>
          <td><span class="status-badge status-active"><i class="fa-solid fa-circle-check"></i> Verified</span></td>
        `;
        portalDocsTableBody.appendChild(tr);
      });
    }
  };

  const openPayModalBtn = document.getElementById('openPayModalBtn');
  const payModal = document.getElementById('payModal');
  const closePayModalBtn = document.getElementById('closePayModalBtn');
  const cancelPayBtn = document.getElementById('cancelPayBtn');
  const payModalDues = document.getElementById('payModalDues');

  if (openPayModalBtn && payModal) {
    openPayModalBtn.addEventListener('click', () => {
      const roll = sessionStorage.getItem('currentStudentRoll');
      const student = students.find(s => s.roll === roll);
      if (!student) return;

      if (!student.feeDetails) {
        student.feeDetails = { total: 45000, paid: 0, dues: 45000, transactions: [] };
      }
      student.feeDetails.dues = student.feeDetails.total - student.feeDetails.paid;

      if (payModalDues) {
        payModalDues.textContent = `₹${Number(student.feeDetails.dues).toLocaleString()}`;
      }

      payModal.classList.add('active');
    });
  }

  const closePayModal = () => {
    if (payModal) payModal.classList.remove('active');
    const payForm = document.getElementById('payForm');
    if (payForm) payForm.reset();
  };

  if (closePayModalBtn) closePayModalBtn.addEventListener('click', closePayModal);
  if (cancelPayBtn) cancelPayBtn.addEventListener('click', closePayModal);

  const payForm = document.getElementById('payForm');
  if (payForm) {
    payForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const cardNum = document.getElementById('cardNum');
      const cardExpiry = document.getElementById('cardExpiry');
      const cardCvv = document.getElementById('cardCvv');

      let valid = true;
      if (!/^[0-9\s]{16,19}$/.test(cardNum.value.trim().replace(/\s/g, ''))) {
        cardNum.closest('.form-group').classList.add('invalid');
        valid = false;
      } else {
        cardNum.closest('.form-group').classList.remove('invalid');
      }

      if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(cardExpiry.value.trim())) {
        cardExpiry.closest('.form-group').classList.add('invalid');
        valid = false;
      } else {
        cardExpiry.closest('.form-group').classList.remove('invalid');
      }

      if (!/^[0-9]{3}$/.test(cardCvv.value.trim())) {
        cardCvv.closest('.form-group').classList.add('invalid');
        valid = false;
      } else {
        cardCvv.closest('.form-group').classList.remove('invalid');
      }

      if (!valid) return;

      const roll = sessionStorage.getItem('currentStudentRoll');
      const student = students.find(s => s.roll === roll);
      if (!student) return;

      const dueAmount = student.feeDetails.dues;
      if (dueAmount <= 0) {
        alert("Outstanding balance is already zero.");
        closePayModal();
        return;
      }

      const receiptId = `PMEC-REC-${Math.floor(1000 + Math.random() * 9000)}`;
      const today = new Date().toISOString().split('T')[0];

      student.feeDetails.transactions.push({
        date: today,
        amount: dueAmount,
        status: "Success",
        receiptId: receiptId
      });

      student.feeDetails.paid += dueAmount;
      student.feeDetails.dues = 0;

      localStorage.setItem('students', JSON.stringify(students));
      logEvent(`Student paid fee of ₹${dueAmount.toLocaleString()}. Receipt: ${receiptId}`, 'success');

      alert(`Payment of ₹${dueAmount.toLocaleString()} processed successfully!\nTransaction ID: ${receiptId}`);

      closePayModal();
      renderPortalFees(roll);
    });
  }

  const digitalIdCard = document.getElementById('digitalIdCard');
  if (digitalIdCard) {
    digitalIdCard.addEventListener('click', () => {
      digitalIdCard.classList.toggle('flipped');
    });
  }

  const downloadIdCardBtn = document.getElementById('downloadIdCardBtn');
  if (downloadIdCardBtn) {
    downloadIdCardBtn.addEventListener('click', () => {
      const roll = sessionStorage.getItem('currentStudentRoll');
      const student = students.find(s => s.roll === roll);
      if (!student) return;

      const cardText = `
==================================================
        PARALA MAHARAJA ENGINEERING COLLEGE
         Berhampur, Sitalapalli, Odisha
          STUDENT DIGITAL ID CARD RECEIPT
==================================================

  STUDENT DETAILS:
  ------------------------------------------------
  Full Name   : ${student.name}
  Roll Number : ${student.roll}
  Department  : ${student.branch} Engineering
  Semester    : ${student.semester}th Semester
  Email ID    : ${student.email}
  Status      : ${student.status}

  CARD VALIDITY & METRICS:
  ------------------------------------------------
  Academic Yr : 2026-2027
  CGPA Avg    : ${parseFloat(student.cgpa).toFixed(2)}
  Attendance  : ${student.attendance}%
  Expiry Date : JUNE 2028
  Security ID : PMEC-SYS-DIG-${student.roll}

  REGISTRAR OFFICE SEAL:
  ------------------------------------------------
  Authorized Digital Signature & Campus Stamp
  PMEC Autonomous Registry Board [CONFIRMED]

==================================================
`;
      const blob = new Blob([cardText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `PMEC_ID_Card_${student.roll}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      logEvent(`Downloaded Digital ID card receipt for Roll ${student.roll}`, 'success');
    });
  }

  const submitPortalDocBtn = document.getElementById('submitPortalDocBtn');
  const portalDocFileInput = document.getElementById('portalDocFile');
  if (submitPortalDocBtn && portalDocFileInput) {
    submitPortalDocBtn.addEventListener('click', () => {
      const roll = sessionStorage.getItem('currentStudentRoll');
      if (!roll) return;

      const student = students.find(s => s.roll === roll);
      if (!student) return;

      if (portalDocFileInput.files.length === 0) {
        alert("Please select a file first.");
        return;
      }

      const file = portalDocFileInput.files[0];
      const today = new Date().toISOString().split('T')[0];
      if (!student.uploadedDocs) {
        student.uploadedDocs = [];
      }

      student.uploadedDocs.push({
        name: file.name,
        date: today
      });

      localStorage.setItem('students', JSON.stringify(students));
      logEvent(`Student uploaded file: ${file.name}`, 'success');
      alert(`Document "${file.name}" uploaded successfully!`);

      const dropzone = document.getElementById('dropzonePortalDoc');
      if (dropzone) {
        const preview = dropzone.querySelector('.file-preview');
        const infoText = dropzone.querySelector('p');
        const icon = dropzone.querySelector('i.fa-cloud-arrow-up');
        
        portalDocFileInput.value = '';
        if (preview) preview.classList.add('hidden');
        if (infoText) infoText.classList.remove('hidden');
        if (icon) icon.classList.remove('hidden');
      }

      renderPortalDocs(roll);
    });
  }

  // Attendance Manager Logic
  const attendBranchSelect = document.getElementById('attendBranch');
  const attendSemesterSelect = document.getElementById('attendSemester');
  const attendanceTableBody = document.getElementById('attendanceTableBody');
  const attendanceEmptyState = document.getElementById('attendanceEmptyState');

  const renderAttendanceRoster = () => {
    if (!attendanceTableBody) return;
    attendanceTableBody.innerHTML = '';

    const selectedBranch = attendBranchSelect.value;
    const selectedSemester = attendSemesterSelect.value;

    const filteredStudents = students.filter(student => {
      return student.branch === selectedBranch && 
             student.semester === selectedSemester && 
             student.status === 'Active';
    });

    if (filteredStudents.length === 0) {
      attendanceEmptyState.classList.remove('hidden');
      return;
    }

    attendanceEmptyState.classList.add('hidden');

    filteredStudents.forEach(student => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="student-roll-cell">${student.roll}</td>
        <td class="student-name-cell">${student.name}</td>
        <td>${student.attendance}% (${student.classesAttended || 0}/${student.classesHeld || 100} classes)</td>
        <td>
          <label class="switch-label">
            <input type="checkbox" class="switch-input attendance-checkbox" data-roll="${student.roll}" checked>
            <span class="switch-slider"></span>
            <span class="status-text present">Present</span>
            <span class="status-text absent">Absent</span>
          </label>
        </td>
      `;
      attendanceTableBody.appendChild(tr);
    });
  };

  if (attendBranchSelect && attendSemesterSelect) {
    attendBranchSelect.addEventListener('change', renderAttendanceRoster);
    attendSemesterSelect.addEventListener('change', renderAttendanceRoster);
  }

  const saveAttendanceBtn = document.getElementById('saveAttendanceBtn');
  if (saveAttendanceBtn) {
    saveAttendanceBtn.addEventListener('click', () => {
      const checkboxes = document.querySelectorAll('.attendance-checkbox');
      if (checkboxes.length === 0) {
        alert("No students available to mark attendance for.");
        return;
      }

      checkboxes.forEach(cb => {
        const roll = cb.getAttribute('data-roll');
        const isPresent = cb.checked;
        const studentIdx = students.findIndex(s => s.roll === roll);
        if (studentIdx !== -1) {
          const s = students[studentIdx];
          s.classesHeld = (s.classesHeld || 0) + 1;
          if (isPresent) {
            s.classesAttended = (s.classesAttended || 0) + 1;
          }
          s.attendance = Math.round((s.classesAttended / s.classesHeld) * 100).toString();
        }
      });

      localStorage.setItem('students', JSON.stringify(students));
      logEvent(`Recorded attendance roster.`, 'success');
      alert(`Attendance recorded successfully for ${checkboxes.length} students! Database records updated.`);
      renderAttendanceRoster();
      renderStudents();
    });
  }

  // Student Portal Auth Form Toggling
  const toggleToRegisterBtn = document.getElementById('toggleToRegisterBtn');
  const toggleToLoginBtn = document.getElementById('toggleToLoginBtn');
  const portalLoginCard = document.getElementById('portalLoginCard');
  const portalRegisterCard = document.getElementById('portalRegisterCard');

  if (toggleToRegisterBtn && toggleToLoginBtn) {
    toggleToRegisterBtn.addEventListener('click', (e) => {
      e.preventDefault();
      portalLoginCard.classList.add('hidden');
      portalRegisterCard.classList.remove('hidden');
    });

    toggleToLoginBtn.addEventListener('click', (e) => {
      e.preventDefault();
      portalRegisterCard.classList.add('hidden');
      portalLoginCard.classList.remove('hidden');
    });
  }

  // Auth States Checks
  const portalAuthContainer = document.getElementById('portalAuthContainer');
  const portalDashboardContainer = document.getElementById('portalDashboardContainer');

  const updateStudentPortalUI = () => {
    const currentStudentRoll = sessionStorage.getItem('currentStudentRoll');
    if (!currentStudentRoll) {
      portalAuthContainer.classList.remove('hidden');
      portalDashboardContainer.classList.add('hidden');
    } else {
      portalAuthContainer.classList.add('hidden');
      portalDashboardContainer.classList.remove('hidden');
      renderStudentDashboard(currentStudentRoll);
    }
  };

  // Login Form Submission
  const portalLoginForm = document.getElementById('portalLoginForm');
  const portalLoginRollInput = document.getElementById('portalLoginRoll');
  const portalLoginPasswordInput = document.getElementById('portalLoginPassword');
  const loginErrorBanner = document.getElementById('loginErrorBanner');

  if (portalLoginRollInput) portalLoginRollInput.value = '';
  if (portalLoginPasswordInput) portalLoginPasswordInput.value = '';

  if (portalLoginForm) {
    portalLoginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      loginErrorBanner.classList.add('hidden');

      const roll = portalLoginRollInput.value.trim();
      const password = portalLoginPasswordInput.value;

      const student = students.find(s => s.roll === roll && s.password === password);
      if (student) {
        sessionStorage.setItem('currentStudentRoll', roll);
        portalLoginForm.reset();
        updateStudentPortalUI();
        logEvent(`Student logged in: Roll ${roll}`, 'info');
      } else {
        loginErrorBanner.classList.remove('hidden');
      }
    });
  }

  // Registration Form Submission
  const portalRegisterForm = document.getElementById('portalRegisterForm');
  const portalRegNameInput = document.getElementById('portalRegName');
  const portalRegRollInput = document.getElementById('portalRegRoll');
  const portalRegEmailInput = document.getElementById('portalRegEmail');
  const portalRegPasswordInput = document.getElementById('portalRegPassword');
  const portalRegBranchSelect = document.getElementById('portalRegBranch');
  const portalRegSemesterSelect = document.getElementById('portalRegSemester');
  const registerErrorBanner = document.getElementById('registerErrorBanner');
  const registerErrorText = document.getElementById('registerErrorText');

  if (portalRegisterForm) {
    portalRegisterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      registerErrorBanner.classList.add('hidden');

      const name = portalRegNameInput.value.trim();
      const roll = portalRegRollInput.value.trim();
      const email = portalRegEmailInput.value.trim();
      const password = portalRegPasswordInput.value;
      const branch = portalRegBranchSelect.value;
      const semester = portalRegSemesterSelect.value;

      if (!name || !roll || !email || !password || !branch || !semester) {
        registerErrorText.textContent = "Please fill in all required fields.";
        registerErrorBanner.classList.remove('hidden');
        return;
      }

      if (password.length < 6) {
        registerErrorText.textContent = "Password must be at least 6 characters.";
        registerErrorBanner.classList.remove('hidden');
        return;
      }

      const rollExists = students.some(s => s.roll === roll);
      if (rollExists) {
        registerErrorText.textContent = "Roll Number is already registered.";
        registerErrorBanner.classList.remove('hidden');
        return;
      }

      const rollYearDigits = roll.match(/^\d{2}/);
      const joiningYear = rollYearDigits ? `20${rollYearDigits[0]}` : "2026";
      
      const semestersGrades = {};
      const semNum = Number(semester) || 1;
      for (let sem = 1; sem <= semNum; sem++) {
        if (sem === semNum) {
          semestersGrades[sem] = { DAA: 0, CD: 0, SE: 0, OT: 0 };
        } else {
          // Seed passing grades for previous semesters (between 6 and 9 out of 10)
          semestersGrades[sem] = {
            DAA: 6 + Math.floor(Math.random() * 4),
            CD: 6 + Math.floor(Math.random() * 4),
            SE: 6 + Math.floor(Math.random() * 4),
            OT: 6 + Math.floor(Math.random() * 4)
          };
        }
      }

      const tempStudent = { semestersGrades };
      const computedCgpa = calculateCgpa(tempStudent);

      const newStudentObj = {
        name: name,
        roll: roll,
        email: email,
        password: password,
        branch: branch,
        semester: semester,
        joiningYear: joiningYear,
        semestersGrades: semestersGrades,
        cgpa: computedCgpa,
        attendance: "0",
        classesAttended: 0,
        classesHeld: 0,
        status: "Active",
        grades: { DAA: 0, CD: 0, SE: 0, OT: 0 },
        feeDetails: { total: 45000, paid: 0, dues: 45000, transactions: [] },
        uploadedDocs: [],
        subjectAttendance: {
          DAA: { attended: 0, held: 0 },
          CD: { attended: 0, held: 0 },
          SE: { attended: 0, held: 0 },
          OT: { attended: 0, held: 0 }
        },
        lastLoggedDate: {},
        online_registered: true
      };

      migrateStudentAttendance(newStudentObj);
      students.push(newStudentObj);
      localStorage.setItem('students', JSON.stringify(students));
      saveStudentToDatabase(newStudentObj);
      sessionStorage.setItem('currentStudentRoll', roll);

      portalRegisterForm.reset();
      updateStudentPortalUI();
      renderStudents();

      logEvent(`Student self-registered: Roll ${roll}`, 'success');
    });
  }

  // Logout Button
  const portalLogoutBtn = document.getElementById('portalLogoutBtn');
  if (portalLogoutBtn) {
    portalLogoutBtn.addEventListener('click', () => {
      const roll = sessionStorage.getItem('currentStudentRoll');
      sessionStorage.removeItem('currentStudentRoll');
      updateStudentPortalUI();
      logEvent(`Student logged out: Roll ${roll}`, 'info');
    });
  }

  // Student Portal Dashboard Rendering
  const studentPortalName = document.getElementById('studentPortalName');
  const studentPortalSem = document.getElementById('studentPortalSem');
  const studentPortalBranch = document.getElementById('studentPortalBranch');
  const studentPortalAvatar = document.getElementById('studentPortalAvatar');
  const profileCardName = document.getElementById('profileCardName');
  const profileCardRoll = document.getElementById('profileCardRoll');
  const profileCardEmail = document.getElementById('profileCardEmail');
  const profileCardStatus = document.getElementById('profileCardStatus');
  const studentPortalCgpa = document.getElementById('studentPortalCgpa');
  const studentPortalAttendance = document.getElementById('studentPortalAttendance');
  const studentPortalAttendContainer = document.getElementById('studentPortalAttendContainer');
  const portalAttendanceNotice = document.getElementById('portalAttendanceNotice');
  const subjectAttendanceList = document.getElementById('subjectAttendanceList');

  const renderStudentDashboard = (roll) => {
    const student = students.find(s => s.roll === roll);
    if (!student) return;

    if (studentPortalName) studentPortalName.textContent = student.name.split(' ')[0];
    if (studentPortalSem) studentPortalSem.textContent = student.semester;
    if (studentPortalBranch) studentPortalBranch.textContent = student.branch;

    const studentPortalYear = document.getElementById('studentPortalYear');
    if (studentPortalYear) {
      if (!student.joiningYear) {
        const rollYearDigits = student.roll.match(/^\d{2}/);
        student.joiningYear = rollYearDigits ? `20${rollYearDigits[0]}` : "2026";
      }
      
      const getAcademicYearForSem = (joiningYear, sem) => {
        const yearOffset = Math.floor((Number(sem) - 1) / 2);
        const startYear = Number(joiningYear) + yearOffset;
        const endYear = (startYear + 1) % 100;
        return `${startYear}-${endYear.toString().padStart(2, '0')}`;
      };
      
      studentPortalYear.textContent = getAcademicYearForSem(student.joiningYear, student.semester);
    }

    if (studentPortalAvatar) studentPortalAvatar.textContent = student.name.charAt(0);
    if (profileCardName) profileCardName.textContent = student.name;
    if (profileCardRoll) profileCardRoll.textContent = `Roll: ${student.roll}`;
    if (profileCardEmail) profileCardEmail.textContent = student.email;
    if (profileCardStatus) {
      profileCardStatus.textContent = student.status;
      profileCardStatus.className = `status-badge ${student.status === 'Active' ? 'status-active' : (student.status === 'Inactive' ? 'status-inactive' : 'status-suspended')}`;
    }

    if (studentPortalCgpa) studentPortalCgpa.textContent = parseFloat(student.cgpa).toFixed(2);
    
    const pctVal = parseFloat(student.attendance) || 0;
    if (studentPortalAttendance) studentPortalAttendance.textContent = `${pctVal}%`;

    if (studentPortalAttendContainer) {
      studentPortalAttendContainer.style.borderColor = pctVal < 75 ? 'var(--danger-color)' : (pctVal < 85 ? '#f59e0b' : 'var(--success-color)');
    }

    if (portalAttendanceNotice) {
      portalAttendanceNotice.innerHTML = '';
      if (pctVal < 75) {
        portalAttendanceNotice.className = 'attendance-notice-box alert-danger';
        portalAttendanceNotice.innerHTML = `
          <i class="fa-solid fa-triangle-exclamation"></i>
          <div>
            <strong>Critical Attendance Shortage!</strong> You have logged only <strong>${student.classesAttended || 0}</strong> present marks out of <strong>${student.classesHeld || 0}</strong> classes (${pctVal}%). As this is below the autonomous 75% limit, you are ineligible to sit for final semester examinations.
          </div>
        `;
      } else if (pctVal < 85) {
        portalAttendanceNotice.className = 'attendance-notice-box alert-warning';
        portalAttendanceNotice.innerHTML = `
          <i class="fa-solid fa-circle-info"></i>
          <div>
            <strong>Attendance Warning</strong> Your current attendance is at <strong>${pctVal}%</strong>. You are above the threshold, but must maintain attendance in upcoming lectures to avoid exam disqualification.
          </div>
        `;
      } else {
        portalAttendanceNotice.className = 'attendance-notice-box alert-success';
        portalAttendanceNotice.innerHTML = `
          <i class="fa-solid fa-circle-check"></i>
          <div>
            <strong>Status Eligible</strong> Excellent work! Your attendance is currently at <strong>${pctVal}%</strong>, exceeding the college requirement. Keep up the regular academic participation.
          </div>
        `;
      }
    }

    if (subjectAttendanceList) {
      subjectAttendanceList.innerHTML = '';
      const subjects = getSubjectsForBranchAndSemester(student.branch || student.department, student.semester);

      // Render core subjects sidebar list dynamically
      const coreSubList = document.getElementById('portalRegisteredCoreSubjectsList');
      if (coreSubList) {
        coreSubList.innerHTML = subjects.map(sub => `
          <li><i class="fa-solid fa-book" style="color: var(--primary-color); margin-right: 8px;"></i> ${sub.name}</li>
        `).join('');
      }

      subjects.forEach(sub => {
        const subData = student.subjectAttendance && student.subjectAttendance[sub.code] 
          ? student.subjectAttendance[sub.code] 
          : { attended: 0, held: 0 };
        
        const subAttended = subData.attended;
        const subHeld = subData.held;
        const subPct = subHeld > 0 ? Math.round((subAttended / subHeld) * 100) : 0;

        let fillClass = 'attendance-high';
        if (subPct < 75) fillClass = 'attendance-low';
        else if (subPct < 85) fillClass = 'attendance-warn';

        const li = document.createElement('li');
        li.className = 'subject-attendance-item';
        li.innerHTML = `
          <div class="subject-info-row">
            <span class="subject-name">${sub.name} (${sub.code})</span>
            <span>${subPct}% (${subAttended}/${subHeld} Lectures)</span>
          </div>
          <div class="subject-bar-track">
            <div class="subject-bar-fill ${fillClass}" style="width: ${subPct}%"></div>
          </div>
        `;
        subjectAttendanceList.appendChild(li);
      });
    }

    // Render Daily Attendance Check-In List
    const dailyCheckinList = document.getElementById('portalDailyCheckinList');
    if (dailyCheckinList) {
      dailyCheckinList.innerHTML = '';
      
      const dateInput = document.getElementById('portalAttendanceDate');
      if (dateInput) {
        const todayStr = new Date().toISOString().split('T')[0];
        dateInput.max = todayStr;
        if (!dateInput.value) {
          dateInput.value = todayStr;
        }
        
        // Bind change listener once
        if (!dateInput.dataset.initialized) {
          dateInput.addEventListener('change', () => {
            renderStudentDashboard(roll);
          });
          dateInput.dataset.initialized = "true";
        }
      }

      const selectedDate = dateInput ? dateInput.value : new Date().toISOString().split('T')[0];

      const subjects = getSubjectsForBranchAndSemester(student.branch || student.department, student.semester);

      subjects.forEach(sub => {
        const history = student.attendanceHistory && student.attendanceHistory[sub.code]
          ? student.attendanceHistory[sub.code]
          : {};
        
        const loggedStatus = history[selectedDate] || null; // 'Present', 'Absent', or null

        const li = document.createElement('li');
        li.className = 'daily-checkin-item animate-fade';
        
        let presentClass = 'present';
        let absentClass = 'absent';
        
        if (loggedStatus === 'Present') {
          presentClass += ' active';
        } else if (loggedStatus === 'Absent') {
          absentClass += ' active';
        }

        const statusLabel = loggedStatus 
          ? `<span class="checkin-subject-code" style="color: ${loggedStatus === 'Present' ? 'var(--success-color)' : 'var(--danger-color)'}; font-weight: 700;">Status: ${loggedStatus}</span>`
          : `<span class="checkin-subject-code">No record logged for this date</span>`;

        li.innerHTML = `
          <div class="checkin-subject-info">
            <span class="checkin-subject-name">${sub.name}</span>
            ${statusLabel}
          </div>
          <div class="checkin-actions-row">
            <button class="checkin-btn ${presentClass}" data-sub="${sub.code}" data-status="Present" data-date="${selectedDate}">
              <i class="fa-solid fa-check"></i> Present
            </button>
            <button class="checkin-btn ${absentClass}" data-sub="${sub.code}" data-status="Absent" data-date="${selectedDate}">
              <i class="fa-solid fa-xmark"></i> Absent
            </button>
          </div>
        `;
        
        dailyCheckinList.appendChild(li);
      });

      // Bind click handlers to check-in buttons
      dailyCheckinList.querySelectorAll('.checkin-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const subCode = btn.getAttribute('data-sub');
          const status = btn.getAttribute('data-status');
          const dateVal = btn.getAttribute('data-date');
          
          logAttendanceForSubject(student.roll, subCode, status, dateVal);
        });
      });
    }
  };

  // ==========================================
  // Placement Portal Drives Apply
  // ==========================================
  const applyDriveButtons = document.querySelectorAll('.apply-drive-btn');
  applyDriveButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const company = btn.getAttribute('data-company');
      btn.setAttribute('disabled', 'true');
      btn.classList.replace('btn-primary', 'btn-success');
      btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Applied';
      alert(`Application sent! Your profile details have been submitted to ${company} HR database.`);
      logEvent(`Sent placement application to ${company} Portal.`, 'info');
    });
  });

  // ==========================================
  // 9. AI Assistant Enhanced Module Logic
  // ==========================================
  
  // 9.1 AI Module Sub-Tab Switching
  const aiAssistantSection = document.getElementById('ai-assistant-section');
  if (aiAssistantSection) {
    const aiSubTabBtns = aiAssistantSection.querySelectorAll('.sub-tab-btn');
    const aiSubTabPanels = aiAssistantSection.querySelectorAll('.sub-tab-panel');

    aiSubTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-sub-tab');

        aiSubTabBtns.forEach(b => b.classList.remove('active'));
        aiSubTabPanels.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        document.getElementById(target).classList.add('active');
        
        logEvent(`Switched AI Module sub-tab to: ${target.replace('-view', '')}`, 'info');
      });
    });
  }

  // 9.2 Smart Chatbot Logic
  const chatbotMessages = document.getElementById('chatbotMessages');
  const chatbotInput = document.getElementById('chatbotInput');
  const chatbotSendBtn = document.getElementById('chatbotSendBtn');
  const chatbotSuggestions = document.querySelectorAll('#ai-chatbot-view .suggest-btn');

  const appendBotMessage = (container, text, sender) => {
    if (!container) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}`;
    msgDiv.innerHTML = `<div class="msg-bubble">${text}</div>`;
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
    return msgDiv;
  };

  const handleChatbotResponse = (userText) => {
    const cleaned = userText.toLowerCase();
    
    // Simulate typing
    const loader = appendBotMessage(chatbotMessages, '<div class="typing-dots"><span></span><span></span><span></span></div>', 'ai');
    
    setTimeout(() => {
      chatbotMessages.removeChild(loader);
      let response = "";
      
      if (cleaned.includes('admission')) {
        response = "The 2026-27 admission cycle is active. Students can apply via JEE Main or OJEE ranks. Please visit the 'Enrollment' section on our home page for the full form.";
      } else if (cleaned.includes('cse') || cleaned.includes('computer science')) {
        response = "Our CSE department is the most sought-after branch at PMEC. It offers 60 seats and focuses on AI, Cloud Computing, and Software Engineering. Average package for CSE is 8.5 LPA.";
      } else if (cleaned.includes('package') || cleaned.includes('placement')) {
        response = "PMEC has a stellar placement record. Highest package this year: 24 LPA (Oracle). Average: 6.8 LPA. Top recruiters include Microsoft, AWS, and Tata Motors.";
      } else if (cleaned.includes('hostel')) {
        response = "We have 4 dedicated hostels (3 for boys, 1 for girls) within the campus. They offer high-speed internet, 24/7 security, and mess facilities.";
      } else {
        response = "That's an interesting question! As your PMEC guide, I can tell you that we prioritize academic excellence and innovation. For specific queries, you can also check our FAQ Bot tab.";
      }
      
      appendBotMessage(chatbotMessages, response, 'ai');
    }, 1500);
  };

  if (chatbotSendBtn && chatbotInput) {
    const sendChat = () => {
      const text = chatbotInput.value.trim();
      if (!text) return;
      appendBotMessage(chatbotMessages, text, 'user');
      chatbotInput.value = '';
      handleChatbotResponse(text);
    };
    chatbotSendBtn.addEventListener('click', sendChat);
    chatbotInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendChat(); });
  }

  chatbotSuggestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.textContent;
      appendBotMessage(chatbotMessages, text, 'user');
      handleChatbotResponse(text);
    });
  });

  // 9.3 PDF Q&A Logic (Simulated)
  const dropzonePdfQA = document.getElementById('dropzonePdfQA');
  const pdfQaInput = document.getElementById('pdfQaInput');
  const pdfChatInput = document.getElementById('pdfChatInput');

  if (dropzonePdfQA && pdfQaInput) {
    dropzonePdfQA.addEventListener('click', () => {
      pdfQaInput.click();
    });

    dropzonePdfQA.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzonePdfQA.style.borderColor = 'var(--primary-color)';
      dropzonePdfQA.style.background = 'var(--bg-tertiary)';
    });

    dropzonePdfQA.addEventListener('dragleave', () => {
      dropzonePdfQA.style.borderColor = 'var(--border-color)';
      dropzonePdfQA.style.background = 'transparent';
    });

    dropzonePdfQA.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzonePdfQA.style.borderColor = 'var(--border-color)';
      dropzonePdfQA.style.background = 'transparent';
      if (e.dataTransfer.files.length > 0) {
        pdfQaInput.files = e.dataTransfer.files;
        const event = new Event('change', { bubbles: true });
        pdfQaInput.dispatchEvent(event);
      }
    });
  }
  const pdfChatSendBtn = document.getElementById('pdfChatSendBtn');
  const pdfChatMessages = document.getElementById('pdfChatMessages');
  const pdfAnalysisStatus = document.getElementById('pdfAnalysisStatus');

  if (pdfQaInput) {
    pdfQaInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        const file = e.target.files[0];
        pdfAnalysisStatus.classList.remove('hidden');
        
        setTimeout(() => {
          pdfAnalysisStatus.classList.add('hidden');
          appendBotMessage(pdfChatMessages, `Successfully analyzed <strong>${file.name}</strong>. You can now ask questions about this document!`, 'ai');
          pdfChatInput.disabled = false;
          pdfChatSendBtn.disabled = false;
          logEvent(`PDF Analyzed: ${file.name}`, 'success');
        }, 3000);
      }
    });
  }

  if (pdfChatSendBtn && pdfChatInput) {
    pdfChatSendBtn.addEventListener('click', () => {
      const text = pdfChatInput.value.trim();
      if (!text) return;
      appendBotMessage(pdfChatMessages, text, 'user');
      pdfChatInput.value = '';
      
      const loader = appendBotMessage(pdfChatMessages, '<div class="typing-dots"><span></span><span></span><span></span></div>', 'ai');
      setTimeout(() => {
        pdfChatMessages.removeChild(loader);
        appendBotMessage(pdfChatMessages, "Based on the uploaded document, I found details regarding that. The context suggests that this follows the standard academic regulations of PMEC for 2026.", 'ai');
      }, 1200);
    });
  }

  // 9.4 Notes Summarizer Logic
  const notesInput = document.getElementById('notesInput');
  const summarizeBtn = document.getElementById('summarizeBtn');
  const summaryResult = document.getElementById('summaryResult');
  const charCount = document.getElementById('charCount');
  const summaryActions = document.getElementById('summaryActions');

  if (notesInput) {
    notesInput.addEventListener('input', () => {
      charCount.textContent = `${notesInput.value.length} characters`;
    });
  }

  if (summarizeBtn) {
    summarizeBtn.addEventListener('click', () => {
      const text = notesInput.value.trim();
      if (text.length < 50) {
        alert("Please enter at least 50 characters for a meaningful summary.");
        return;
      }
      
      summarizeBtn.disabled = true;
      summarizeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
      summaryResult.innerHTML = '<div class="empty-state"><div class="spinner"></div><p>AI is reading and distilling your notes...</p></div>';
      
      setTimeout(() => {
        summarizeBtn.disabled = false;
        summarizeBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Generate Summary';
        
        const summaryType = document.getElementById('summaryLength').value;
        let finalSummary = "";
        
        if (summaryType === 'bullets') {
          finalSummary = "<ul><li>Main focus: Technical innovation at PMEC</li><li>Core Goal: Automating campus management</li><li>Impact: Improved efficiency for 3500+ students</li><li>Methodology: Cloud-native AI architecture</li></ul>";
        } else if (summaryType === 'short') {
          finalSummary = "PMEC is pioneering a smart campus management system. This system integrates academic records, placement portals, and AI assistants into a unified dashboard, aimed at fostering an autonomous learning environment.";
        } else {
          finalSummary = "<p>The provided notes outline the strategic vision for the PMEC Berhampur Digital Ecosystem. It emphasizes the transition to an autonomous status and the deployment of AI-driven tools to assist students. Key highlights include the real-time student monitoring database, the placement gateway connecting to elite tech firms like Oracle and Google, and the implementation of advanced LLM-based assistants for academic support.</p>";
        }
        
        summaryResult.innerHTML = finalSummary;
        summaryActions.classList.remove('hidden');
        logEvent('Notes Summarized successfully', 'success');
      }, 2500);
    });
  }

  // 9.5 FAQ Bot Logic
  const faqList = document.getElementById('faqList');
  const faqSearch = document.getElementById('faqSearch');
  const faqCatBtns = document.querySelectorAll('.faq-cat-btn');

  const faqs = [
    { cat: 'admission', q: "What is the qualifying exam for B.Tech?", a: "Admissions to B.Tech are strictly through JEE Main and OJEE ranks via centralized counseling." },
    { cat: 'academic', q: "What is the minimum attendance requirement?", a: "As an autonomous institution, PMEC requires a minimum of 75% attendance to appear for semester examinations." },
    { cat: 'campus', q: "Is there Wi-Fi on campus?", a: "Yes, the entire 85-acre campus, including hostels and libraries, is covered by high-speed Wi-Fi." },
    { cat: 'admission', q: "Are there any reserved seats for OBC/SC/ST?", a: "Yes, seat reservation follows the Government of Odisha guidelines for autonomous colleges." },
    { cat: 'academic', q: "How are internal marks calculated?", a: "Internal marks (30%) are based on class tests, assignments, and attendance. End-sem exams carry 70% weightage." },
    { cat: 'campus', q: "What are the timings for the central library?", a: "The library is open from 8:00 AM to 8:00 PM on working days, and 10:00 AM to 5:00 PM on holidays." }
  ];

  const renderFaqs = (filter = '', category = 'all') => {
    if (!faqList) return;
    faqList.innerHTML = '';
    
    const filtered = faqs.filter(f => {
      const matchSearch = f.q.toLowerCase().includes(filter.toLowerCase()) || f.a.toLowerCase().includes(filter.toLowerCase());
      const matchCat = category === 'all' || f.cat === category;
      return matchSearch && matchCat;
    });

    if (filtered.length === 0) {
      faqList.innerHTML = '<div class="empty-state"><p>No matching FAQs found. Try different keywords.</p></div>';
      return;
    }

    filtered.forEach(f => {
      const item = document.createElement('div');
      item.className = 'faq-item';
      item.innerHTML = `
        <div class="faq-question">${f.q} <i class="fa-solid fa-chevron-down"></i></div>
        <div class="faq-answer">${f.a}</div>
      `;
      item.querySelector('.faq-question').addEventListener('click', () => {
        item.classList.toggle('active');
      });
      faqList.appendChild(item);
    });
  };

  if (faqSearch) {
    faqSearch.addEventListener('input', (e) => {
      const activeCat = document.querySelector('.faq-cat-btn.active').getAttribute('data-cat');
      renderFaqs(e.target.value, activeCat);
    });
  }

  faqCatBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      faqCatBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderFaqs(faqSearch.value, btn.getAttribute('data-cat'));
    });
  });

  // Initial render
  renderFaqs();

  // ==========================================
  // 10. Reports Simulated Exports Downloader
  // ==========================================
  const downloadReportButtons = document.querySelectorAll('.download-report-btn');
  downloadReportButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const reportName = btn.getAttribute('data-report');
      const type = btn.getAttribute('data-type');
      const originalText = btn.innerHTML;

      btn.setAttribute('disabled', 'true');
      btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Packaging...`;

      setTimeout(() => {
        btn.innerHTML = `<i class="fa-solid fa-file-arrow-down"></i> Downloaded!`;
        btn.classList.replace('btn-secondary', 'btn-success');
        
        logEvent(`Exported report: "${reportName}" as file format: ${type}`, 'success');
        alert(`Success: The "${reportName}.${type.toLowerCase()}" file download has started.`);

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.classList.replace('btn-success', 'btn-secondary');
          btn.removeAttribute('disabled');
        }, 2500);
      }, 1500);
    });
  });

  // ==========================================
  // 11. Custom Audit Trail Console Logs
  // ==========================================
  function logEvent(message, type = 'info') {
    const auditConsole = document.getElementById('auditConsole');
    const hubAuditConsole = document.getElementById('hubAuditConsole');
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    
    const createRow = () => {
      const row = document.createElement('div');
      row.className = 'console-row';
      row.innerHTML = `
        <span class="time">[${timeStr}]</span>
        <span class="msg ${type}">${message}</span>
      `;
      return row;
    };

    if (auditConsole) {
      auditConsole.appendChild(createRow());
      auditConsole.scrollTop = auditConsole.scrollHeight;
    }

    if (hubAuditConsole) {
      hubAuditConsole.appendChild(createRow());
      hubAuditConsole.scrollTop = hubAuditConsole.scrollHeight;
    }
  }

  // ==========================================
  // 12. Student Daily Attendance & Timetable Logic
  // ==========================================
  
  // Helper to log attendance for a student's specific subject
  const logAttendanceForSubject = (roll, subCode, status, dateVal) => {
    const student = students.find(s => s.roll === roll);
    if (!student) return;

    if (!student.subjectAttendance) {
      migrateStudentAttendance(student);
    }
    if (!student.attendanceHistory) {
      student.attendanceHistory = {};
    }
    if (!student.attendanceHistory[subCode]) {
      student.attendanceHistory[subCode] = {};
    }
    if (!student.lastLoggedDate) {
      student.lastLoggedDate = {};
    }

    const targetDate = dateVal || new Date().toISOString().split('T')[0];
    
    // Toggle behavior: if they click the already active state, clear it
    const currentStatus = student.attendanceHistory[subCode][targetDate];
    if (currentStatus === status) {
      delete student.attendanceHistory[subCode][targetDate];
      logEvent(`Removed attendance record for class ${subCode} on ${targetDate} (Student Roll: ${roll})`, 'info');
    } else {
      student.attendanceHistory[subCode][targetDate] = status;
      logEvent(`Logged ${status} for class ${subCode} on ${targetDate} (Student Roll: ${roll})`, status === 'Present' ? 'success' : 'warn');
    }

    // Recalculate subject stats from history logs
    const history = student.attendanceHistory[subCode];
    const held = Object.keys(history).length;
    const attended = Object.values(history).filter(v => v === 'Present').length;
    
    student.subjectAttendance[subCode] = { attended, held };

    // Update lastLoggedDate for legacy compatibility
    student.lastLoggedDate[subCode] = {
      date: targetDate,
      status: student.attendanceHistory[subCode][targetDate] || null
    };

    // Recalculate student overall stats
    let totalHeld = 0;
    let totalAttended = 0;
    
    Object.values(student.subjectAttendance).forEach(sub => {
      totalHeld += sub.held;
      totalAttended += sub.attended;
    });

    student.classesHeld = totalHeld;
    student.classesAttended = totalAttended;
    student.attendance = totalHeld > 0 ? Math.round((totalAttended / totalHeld) * 100).toString() : "0";

    // Update database
    localStorage.setItem('students', JSON.stringify(students));
    
    // Refresh student dashboard and admin table
    renderStudentDashboard(roll);
    renderStudents();
  };

  // Timetable Generator Data
  function getTimetableSubjects(branch, semester) {
    const coreSubjects = {
      CSE: {
        1: ["Mathematics-I", "Engg. Physics", "Basic Electrical", "Engg. Mechanics", "Computer Prog."],
        2: ["Mathematics-II", "Engg. Chemistry", "Basic Electronics", "Data Structures", "OOPs in C++"],
        3: ["Discrete Math", "COA", "OOPs using Java", "Digital Electronics", "Data Comm."],
        4: ["Operating Systems", "Database Management", "Theory of Computation", "Algorithms", "Microprocessors"],
        5: ["Computer Networks", "Software Engg.", "Compiler Design", "Formal Languages", "Web Tech"],
        6: ["Design & Analysis of Algorithms", "Compiler Design", "Software Engineering", "Optimization Tech.", "Advanced OS"],
        7: ["Machine Learning", "Cryptography & Sec.", "Cloud Computing", "Big Data Analytics", "Distributed Systems"]
      },
      EE: {
        1: ["Mathematics-I", "Engg. Chemistry", "Basic Electrical", "Engg. Mechanics", "Prog. Lab"],
        2: ["Mathematics-II", "Engg. Physics", "Basic Electronics", "Electrical Circuits", "OOPs Java"],
        3: ["Analog Electronics", "Network Theory", "Electrical Machines-I", "Digital Circuits", "Mathematics-III"],
        4: ["Power Systems-I", "Control Systems", "Electrical Machines-II", "Electromagnetic Fields", "Microcontrollers"],
        5: ["Power Electronics", "Signals & Systems", "Power Systems-II", "Instrumentation", "Renewable Energy"],
        6: ["Electrical Drives", "Switchgear & Protection", "Power System Operation", "HVDC Transmission", "Industrial Automation"],
        7: ["Power Quality", "Smart Grid Tech", "EHV AC Transmission", "Energy Auditing", "Electric Vehicles"]
      }
    };

    if (coreSubjects[branch] && coreSubjects[branch][semester]) {
      return coreSubjects[branch][semester];
    }

    // Default template generator for all other branches (ETC, ME, CE, AE, CHE, MME) and semesters
    return [
      `${branch}-${semester}01 (Core)`,
      `${branch}-${semester}02 (Lab)`,
      `${branch}-${semester}03 (Theory)`,
      `${branch}-${semester}04 (Elective)`,
      `${branch}-${semester}05 (Seminar)`
    ];
  }

  // Render weekly class timetable
  const renderPortalTimetable = (roll) => {
    const student = students.find(s => s.roll === roll);
    if (!student) return;

    const branchSelect = document.getElementById('timetableBranchSelect');
    const semesterSelect = document.getElementById('timetableSemesterSelect');
    const timetableBody = document.getElementById('timetableBody');

    if (!branchSelect || !semesterSelect || !timetableBody) return;

    // Set default values on first load
    if (!branchSelect.dataset.initialized) {
      branchSelect.value = student.branch;
      semesterSelect.value = student.semester;
      branchSelect.dataset.initialized = "true";

      // Bind change listeners once
      branchSelect.addEventListener('change', () => renderPortalTimetable(roll));
      semesterSelect.addEventListener('change', () => renderPortalTimetable(roll));
    }

    const selectedBranch = branchSelect.value;
    const selectedSemester = parseInt(semesterSelect.value);

    // Fetch subjects list (5 items)
    const subjects = getTimetableSubjects(selectedBranch, selectedSemester);

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    
    // Preset mock room numbers & teachers
    const roomPrefix = selectedBranch === 'CSE' ? 'LH-10' : (selectedBranch === 'EE' ? 'LH-20' : 'LH-30');
    const faculty = [
      { name: "Dr. S. Mohanty", init: "SM" },
      { name: "Prof. P. K. Tripathy", init: "PT" },
      { name: "Dr. A. K. Panda", init: "AP" },
      { name: "Prof. B. B. Bhuyan", init: "BB" },
      { name: "Dr. R. C. Sahu", init: "RS" }
    ];

    timetableBody.innerHTML = '';

    days.forEach((day, dayIdx) => {
      const tr = document.createElement('tr');
      
      // Day column
      const tdDay = document.createElement('td');
      tdDay.innerHTML = `<strong>${day}</strong>`;
      tdDay.style.backgroundColor = "rgba(var(--primary-rgb), 0.02)";
      tr.appendChild(tdDay);

      // Period 1, 2, 3
      for (let p = 0; p < 3; p++) {
        const subIdx = (dayIdx + p) % subjects.length;
        const subName = subjects[subIdx];
        const teacher = faculty[(subIdx + p) % faculty.length];
        const roomNum = `${roomPrefix}${selectedSemester + p}`;

        const td = document.createElement('td');
        td.innerHTML = `
          <div class="timetable-slot-card animate-fade">
            <span class="timetable-slot-subject">${subName}</span>
            <span class="timetable-slot-room">Room: ${roomNum}</span>
            <span class="timetable-slot-teacher" title="${teacher.name}">${teacher.name}</span>
          </div>
        `;
        tr.appendChild(td);
      }

      // Lunch break column
      const tdLunch = document.createElement('td');
      tdLunch.style.backgroundColor = "rgba(var(--primary-rgb), 0.01)";
      tdLunch.innerHTML = `<span style="font-size: 0.76rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px;">LUNCH</span>`;
      tr.appendChild(tdLunch);

      // Period 4, 5
      for (let p = 3; p < 5; p++) {
        const subIdx = (dayIdx + p) % subjects.length;
        const subName = subjects[subIdx];
        const teacher = faculty[(subIdx + p) % faculty.length];
        const roomNum = `${roomPrefix}${selectedSemester + p}`;

        const td = document.createElement('td');
        td.innerHTML = `
          <div class="timetable-slot-card animate-fade">
            <span class="timetable-slot-subject">${subName}</span>
            <span class="timetable-slot-room">Room: ${roomNum}</span>
            <span class="timetable-slot-teacher" title="${teacher.name}">${teacher.name}</span>
          </div>
        `;
        tr.appendChild(td);
      }

      timetableBody.appendChild(tr);
    });
  };

  // ==========================================
  // 13. CENTRALIZED WORKSPACE INTEGRATION & ROLE ORCHESTRATOR
  // ==========================================
  function setupCentralWorkspaceIntegration() {
    const placementRoleMap = {
      guest: [
        { id: "guest-home", label: "Home Page", icon: "fa-home" },
        { id: "shared-jobs", label: "Jobs Board", icon: "fa-briefcase" },
        { id: "shared-companies", label: "Companies Catalog", icon: "fa-building" }
      ],
      student: [
        { id: "student-dashboard", label: "Dashboard", icon: "fa-table-cells" },
        { id: "student-profile", label: "My Profile", icon: "fa-user" },
        { id: "student-resumes", label: "Resume Builder", icon: "fa-file-pdf" },
        { id: "student-prep", label: "Interview Prep", icon: "fa-circle-question" },
        { id: "student-forum", label: "Student Forum", icon: "fa-comments" },
        { id: "student-calendar", label: "Calendar", icon: "fa-calendar-days" }
      ],
      recruiter: [
        { id: "recruiter-profile", label: "Company Profile", icon: "fa-user-tie" },
        { id: "recruiter-candidates", label: "Candidates List", icon: "fa-users" },
        { id: "recruiter-post", label: "Post New Job", icon: "fa-circle-plus" }
      ],
      tpo: [
        { id: "tpo-approvals", label: "Approvals Feed", icon: "fa-circle-check" },
        { id: "tpo-drives", label: "Drives Registry", icon: "fa-list" },
        { id: "tpo-reports", label: "TPO Reports", icon: "fa-file-invoice" }
      ],
      admin: [
        { id: "admin-users", label: "User Registry", icon: "fa-users" },
        { id: "admin-db", label: "DB Seeding Tools", icon: "fa-database" }
      ]
    };

    const reactRoleMap = {
      admin: { username: "admin", role: "Admin", permissions: { dashboard: ["all"], reports: ["all"], users: ["all"] } },
      tpo: { username: "teacher", role: "Teacher", permissions: { dashboard: ["all"], reports: ["all"] } },
      recruiter: { username: "recruiter", role: "Recruiter", permissions: { dashboard: ["all"] } },
      student: { username: "student", role: "Student", permissions: {} },
      guest: null
    };

    const globalSelect = document.getElementById("globalWorkspaceModeSelect");
    const innerPlacementSelect = document.getElementById("role-select-box");
    const placementTabsContainer = document.getElementById("placementSubTabsContainer");

    const analyticsIframe = document.getElementById("analytics-iframe");
    const reportsIframe = document.getElementById("reports-iframe");
    const analyticsTabsContainer = document.getElementById("analyticsSubTabsContainer");
    const reportsTabsContainer = document.getElementById("reportsSubTabsContainer");

    if (!globalSelect) return;

    // Helper to dynamically inject CSS styles into sub-module iframes to hide local sidebars and headers
    const injectIframeStyles = (iframe) => {
      try {
        const doc = iframe.contentDocument || iframe.contentWindow.document;
        if (doc) {
          let styleEl = doc.getElementById("parent-injected-overrides");
          if (!styleEl) {
            styleEl = doc.createElement("style");
            styleEl.id = "parent-injected-overrides";
            styleEl.textContent = `
              aside.sidebar { display: none !important; }
              header { display: none !important; }
              main.main-content { padding: 15px 5px !important; margin: 0 !important; width: 100% !important; min-height: auto !important; }
              body { padding: 0 !important; margin: 0 !important; background: transparent !important; }
              .glass-panel { background: rgba(30, 41, 59, 0.4) !important; border: 1px solid rgba(255, 255, 255, 0.06) !important; box-shadow: none !important; }
            `;
            doc.head.appendChild(styleEl);
          }
          // Sync current theme class
          const isDark = document.body.classList.contains('dark-mode');
          if (isDark) {
            doc.body.classList.remove('light-mode');
          } else {
            doc.body.classList.add('light-mode');
          }
        }
      } catch (err) {
        console.warn("Unable to inject styles due to iframe initialization latency or sandbox constraints:", err);
      }
    };

    // Listen to iframe loads to hide sidebars
    if (analyticsIframe) {
      analyticsIframe.addEventListener("load", () => injectIframeStyles(analyticsIframe));
    }
    if (reportsIframe) {
      reportsIframe.addEventListener("load", () => injectIframeStyles(reportsIframe));
    }

    // Render tab buttons for placement based on active role
    function renderPlacementTabs(role) {
      if (!placementTabsContainer) return;
      const tabs = placementRoleMap[role] || [];
      placementTabsContainer.innerHTML = tabs.map((tab, idx) => `
        <button class="sub-tab-btn ${idx === 0 ? 'active' : ''}" data-panel-id="${tab.id}" style="display: flex; align-items: center; gap: 6px; padding: 6px 12px; font-size: 0.85rem; font-weight: 600; border-radius: 8px;">
          <i class="fa-solid ${tab.icon}"></i> ${tab.label}
        </button>
      `).join("");

      placementTabsContainer.querySelectorAll(".sub-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const panelId = btn.getAttribute("data-panel-id");
          if (window.switchPanel) {
            window.switchPanel(panelId);
          }
        });
      });
    }

    // Intercept placement switchPanel to sync active tab
    const originalSwitchPanel = window.switchPanel;
    window.switchPanel = (panelId) => {
      if (originalSwitchPanel) originalSwitchPanel(panelId);
      if (placementTabsContainer) {
        const matchBtn = placementTabsContainer.querySelector(`button[data-panel-id="${panelId}"]`);
        if (matchBtn) {
          placementTabsContainer.querySelectorAll(".sub-tab-btn").forEach(b => b.classList.remove("active"));
          matchBtn.classList.add("active");
        }
      }
    };

    // Wire up Analytics module sub-tabs navigation
    if (analyticsTabsContainer && analyticsIframe) {
      analyticsTabsContainer.querySelectorAll(".sub-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          analyticsTabsContainer.querySelectorAll(".sub-tab-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          const tabId = btn.getAttribute("data-tab-id");
          analyticsIframe.src = `/analytics/index.html?tab=${tabId}&t=${Date.now()}`;
        });
      });
    }

    // Wire up Reports module sub-tabs navigation
    if (reportsTabsContainer && reportsIframe) {
      reportsTabsContainer.querySelectorAll(".sub-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          reportsTabsContainer.querySelectorAll(".sub-tab-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          const tabId = btn.getAttribute("data-tab-id");
          reportsIframe.src = `/analytics/index.html?tab=${tabId}&t=${Date.now()}`;
        });
      });
    }

    // Unified selector synchronizer
    function syncRoleStates(selectedRole) {
      if (typeof syncRegisteredStudentToDatabase === 'function') {
        syncRegisteredStudentToDatabase();
      }

      // 1. Sync Placement Portal role switcher
      if (innerPlacementSelect) {
        innerPlacementSelect.value = selectedRole;
        innerPlacementSelect.dispatchEvent(new Event("change"));
      }
      renderPlacementTabs(selectedRole);

      // Determine display credentials based on role
      let displayName = "Admin AXIT";
      let displayRole = "Super Administrator";
      
      if (selectedRole === "student") {
        let studentName = "Student";
        if (window.placementStore && window.placementStore.getUserProfile) {
          const profile = window.placementStore.getUserProfile();
          if (profile && profile.name) {
            studentName = profile.name;
          }
        }
        displayName = studentName;
        displayRole = "Student Workspace";
      } else if (selectedRole === "tpo") {
        displayName = "Placement Officer";
        displayRole = "TPO/Faculty Workspace";
      } else if (selectedRole === "recruiter") {
        displayName = "Recruiter";
        displayRole = "Recruiter Workspace";
      } else if (selectedRole === "admin") {
        displayName = "Admin AXIT";
        displayRole = "Super Administrator";
      } else {
        displayName = "Guest User";
        displayRole = "Visitor";
      }

      // Update global header details
      const globalNameEl = document.getElementById("global-user-name");
      const globalRoleEl = document.getElementById("global-user-role");
      if (globalNameEl) globalNameEl.textContent = displayName;
      if (globalRoleEl) globalRoleEl.textContent = displayRole;

      // 2. Sync React App credentials in localStorage
      const mappedUserObj = reactRoleMap[selectedRole];
      if (mappedUserObj) {
        if (selectedRole === "student") {
          mappedUserObj.username = displayName;
        }
        localStorage.setItem("user", JSON.stringify(mappedUserObj));
      } else {
        localStorage.removeItem("user");
      }

      // 3. Reload iframes to apply new session roles and hide local chrome
      if (analyticsIframe) {
        const activeTabBtn = analyticsTabsContainer ? analyticsTabsContainer.querySelector(".sub-tab-btn.active") : null;
        const currentTab = activeTabBtn ? activeTabBtn.getAttribute("data-tab-id") : "dashboard";
        analyticsIframe.src = `/analytics/index.html?tab=${currentTab}&t=${Date.now()}`;
      }
      if (reportsIframe) {
        const activeTabBtn = reportsTabsContainer ? reportsTabsContainer.querySelector(".sub-tab-btn.active") : null;
        const currentTab = activeTabBtn ? activeTabBtn.getAttribute("data-tab-id") : "reports";
        reportsIframe.src = `/analytics/index.html?tab=${currentTab}&t=${Date.now()}`;
      }
    }

    // Expose sync globally so child files can trigger updates on edit
    window.syncRoleStates = syncRoleStates;

    globalSelect.addEventListener("change", (e) => {
      syncRoleStates(e.target.value);
    });

    // Run initial sync on DOM load
    syncRoleStates(globalSelect.value);
  }

  // Run on load
  setTimeout(setupCentralWorkspaceIntegration, 200);
});
