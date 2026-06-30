/**
 * Placement Portal - Local Storage State Management & Seed Data (v6/v7)
 */

const SEED_TEMPLATES = [
  {
    dept: "Computer Science and Engineering",
    jobs: [
      { title: "Frontend Developer", company: "TCS", salary: "₹6,50,000 / Year", type: "Full-time", location: "Bhubaneswar, Odisha", desc: "Build responsive user interfaces for modern web applications.", reqs: ["Knowledge of HTML, CSS, JavaScript", "Familiarity with React or Angular", "Good communication skills"] },
      { title: "Systems Analyst", company: "Wipro", salary: "₹7,20,000 / Year", type: "Full-time", location: "Bengaluru, India", desc: "Analyze and design information systems to solve business requirements.", reqs: ["Systems design knowledge", "SQL and Database concepts", "Analytical mindset"] },
      { title: "Backend Engineer Intern", company: "Stripe", salary: "₹30,000 / Month", type: "Internship", location: "Remote", desc: "Scale financial infrastructure and payment transaction APIs.", reqs: ["Algorithms & Data Structures", "Python/Go/Ruby knowledge", "Rest APIs"] },
      { title: "Cloud Support Associate", company: "AWS", salary: "₹12,00,000 / Year", type: "Full-time", location: "Hyderabad, India", desc: "Support cloud deployments and assist in infrastructure scaling.", reqs: ["AWS Certified Associate", "Linux Shell scripting", "Networking basics"] },
      { title: "Data Engineer", company: "Infosys", salary: "₹8,00,000 / Year", type: "Full-time", location: "Pune, India", desc: "Manage large-scale data warehouses, ELT pipelines, and database reports.", reqs: ["Hadoop & Spark", "SQL scripting", "Python ETL tooling"] },
      { title: "UI/UX Developer", company: "Tech Mahindra", salary: "₹6,80,000 / Year", type: "Full-time", location: "Mumbai, India", desc: "Craft user flows, wireframes, and translate mockups to active codebases.", reqs: ["Figma proficiency", "Responsive CSS animations", "Vanilla JavaScript"] }
    ]
  },
  {
    dept: "Electronics and Telecommunication Engineering",
    jobs: [
      { title: "Telecom Network Engineer", company: "Reliance Jio", salary: "₹8,50,000 / Year", type: "Full-time", location: "Mumbai, India", desc: "Scale cellular tower bandwidth, configure routers, and optimize fiber networks.", reqs: ["Networking protocols (TCP/IP)", "Fiber optics systems", "Routing & Switching cert"] },
      { title: "Embedded Systems Intern", company: "Bosch", salary: "₹22,000 / Month", type: "Internship", location: "Bengaluru, India", desc: "Develop firmware for automotive microcontrollers and sensors.", reqs: ["Embedded C programming", "Microcontroller architectures", "Debugging oscilloscopes"] },
      { title: "VLSI Design Engineer", company: "Intel", salary: "₹15,00,000 / Year", type: "Full-time", location: "Bengaluru, India", desc: "Design and verify chip layouts, standard cells, and logic gates.", reqs: ["Verilog/VHDL", "Digital Logic Design", "EDA tools (Cadence/Synopsys)"] },
      { title: "RF Engineer", company: "Bharti Airtel", salary: "₹7,80,000 / Year", type: "Full-time", location: "New Delhi, India", desc: "Maintain RF channels, signal ratios, and execute site signal drives.", reqs: ["Electromagnetics knowledge", "Spectrum analyzers", "Antenna parameters"] },
      { title: "IoT Solutions Architect", company: "Wipro", salary: "₹9,60,000 / Year", type: "Full-time", location: "Hyderabad, India", desc: "Integrate sensor networks, gateway relays, and cloud dashboard streams.", reqs: ["MQTT / CoAP protocols", "Raspberry Pi / Arduino", "C++ & Python scripting"] },
      { title: "Automation Engineer", company: "Siemens", salary: "₹11,0,000 / Year", type: "Full-time", location: "Kolkata, India", desc: "Configure PLC/SCADA systems for industrial manufacturing systems.", reqs: ["PLC programming (Ladder Logic)", "SCADA configuration", "Industrial electrical loops"] }
    ]
  },
  {
    dept: "Electrical Engineering",
    jobs: [
      { title: "Power Grid Engineer", company: "PGCIL", salary: "₹10,50,000 / Year", type: "Full-time", location: "Bhubaneswar, Odisha", desc: "Monitor high-voltage transmission lines and distribution substations.", reqs: ["Power Systems analysis", "Switchgear & Protection", "Grid stability metrics"] },
      { title: "Electrical Design Intern", company: "General Electric", salary: "₹20,000 / Month", type: "Internship", location: "Chennai, India", desc: "Draft circuit layouts and component load charts for turbine designs.", reqs: ["AutoCAD Electrical", "Circuit simulation (PSpice)", "Power transformer basics"] },
      { title: "Control Systems Engineer", company: "ABB", salary: "₹8,80,000 / Year", type: "Full-time", location: "Bengaluru, India", desc: "Design closed-loop control boards and feedback loops for motors.", reqs: ["Control Systems design", "MATLAB & Simulink", "Motor drive configurations"] },
      { title: "Project Engineer", company: "L&T Heavy Eng", salary: "₹7,50,000 / Year", type: "Full-time", location: "Mumbai, India", desc: "Coordinate site wiring setups, generator panels, and load trials.", reqs: ["Industrial wiring layout", "Safety audits (NEC/IS)", "Project tracking timelines"] },
      { title: "Maintenance Engineer", company: "NTPC", salary: "₹9,20,000 / Year", type: "Full-time", location: "Kaniha, Odisha", desc: "Inspect steam turbine alternators, high-tension lines, and backup systems.", reqs: ["AC/DC Generator repair", "Thermal plant operation", "Preventive maintenance checklists"] },
      { title: "Renewable Energy Consultant", company: "Tata Power", salary: "₹8,00,000 / Year", type: "Full-time", location: "Pune, India", desc: "Evaluate solar power farm outputs, grid sync, and storage banks.", reqs: ["Solar PV design layouts", "Battery storage networks", "Feasibility analysis modeling"] }
    ]
  },
  {
    dept: "Mechanical Engineering",
    jobs: [
      { title: "GET (Graduate Engineer Trainee)", company: "Tata Motors", salary: "₹8,50,000 / Year", type: "Full-time", location: "Pune, India", desc: "Gain training across automotive production lines, quality, and tooling.", reqs: ["Manufacturing Technology", "Engineering Drawing", "Thermodynamics basics"] },
      { title: "CAD Designer Intern", company: "Ashok Leyland", salary: "₹18,000 / Month", type: "Internship", location: "Chennai, India", desc: "Create 3D solid models, assemblies, and detailed mechanical drawings.", reqs: ["SolidWorks / CATIA", "GD&T tolerances", "Drafting standards"] },
      { title: "HVAC Engineer", company: "Voltas", salary: "₹6,00,000 / Year", type: "Full-time", location: "Kolkata, India", desc: "Design and install heating, ventilation, and central cooling setups.", reqs: ["Refrigeration cycles", "Duct sizing calculations", "Psychrometrics"] },
      { title: "Operations Engineer", company: "Larsen & Toubro", salary: "₹7,80,000 / Year", type: "Full-time", location: "Surat, India", desc: "Manage machine shop logistics, CNC schedules, and heavy tooling rigs.", reqs: ["Machining processes (CNC)", "Production planning control", "Lean manufacturing principles"] },
      { title: "Thermal Power Engineer", company: "BHEL", salary: "₹9,50,000 / Year", type: "Full-time", location: "Jhansi, India", desc: "Evaluate boiler heating, pressure vessel loads, and turbine steam.", reqs: ["Fluid Mechanics", "Boiler safety rules", "Thermodynamic cycles"] },
      { title: "Quality Assurance Engineer", company: "Maruti Suzuki", salary: "₹8,20,000 / Year", type: "Full-time", location: "Gurugram, India", desc: "Inspect automotive component compliance, metal tensile tests, and fits.", reqs: ["Statistical Quality Control", "Metrology instrumentation", "ISO 9001 checklists"] }
    ]
  },
  {
    dept: "Civil Engineering",
    jobs: [
      { title: "Site Engineer", company: "L&T Construction", salary: "₹7,20,000 / Year", type: "Full-time", location: "Bhubaneswar, Odisha", desc: "Supervise concrete pours, reinforcement spacing, and daily logs.", reqs: ["Reinforced Concrete (RCC)", "Surveying (Total Station)", "Site crew leadership"] },
      { title: "Structural Design Intern", company: "Shapoorji Pallonji", salary: "₹15,000 / Month", type: "Internship", location: "Mumbai, India", desc: "Perform load analysis and slab thickness checks for projects.", reqs: ["STAAD Pro / ETABS", "Structural Mechanics", "IS Codes (IS 456/800)"] },
      { title: "Quantity Surveyor", company: "DLF", salary: "₹6,50,000 / Year", type: "Full-time", location: "Gurugram, India", desc: "Calculate bill of quantities (BOQ), material weights, and vendor bills.", reqs: ["Estimation & Costing", "Excel data logs", "Contract structures"] },
      { title: "Geotechnical Analyst", company: "AFCONS", salary: "₹80,000 / Year", type: "Full-time", location: "Kochi, India", desc: "Conduct soil bearing core tests, pile capacity, and slope stabilization.", reqs: ["Soil Mechanics", "Core testing kits", "Retaining wall design"] },
      { title: "Transportation Planner", company: "IRCON", salary: "₹9,20,000 / Year", type: "Full-time", location: "New Delhi, India", desc: "Design highway alignments, asphalt grades, and drainage curves.", reqs: ["Highway Engineering", "MX Road / Civil 3D", "Traffic flow studies"] },
      { title: "Project Coordinator", company: "Tata Projects", salary: "₹7,80,000 / Year", type: "Full-time", location: "Bengaluru, India", desc: "Track structural milestones, site logs, and safety approvals.", reqs: ["Primavera / MS Project", "Construction Management", "Communication skills"] }
    ]
  },
  {
    dept: "Automobile Engineering",
    jobs: [
      { title: "Vehicle Dynamics Engineer", company: "Mahindra", salary: "₹9,00,000 / Year", type: "Full-time", location: "Chennai, India", desc: "Optimize vehicle suspension dampening, body roll, and tires.", reqs: ["Vehicle Dynamics modeling", "Suspension kinematics", "Matlab simulation"] },
      { title: "Automotive Testing Intern", company: "Hero MotoCorp", salary: "₹20,000 / Month", type: "Internship", location: "Jaipur, India", desc: "Conduct dynamometer runs, emission tests, and speed runs.", reqs: ["Engine parameters", "Data logging systems", "2-wheeler basics"] },
      { title: "Powertrain Developer", company: "Maruti Suzuki", salary: "₹10,20,000 / Year", type: "Full-time", location: "Gurugram, India", desc: "Design gear ratios, clutch plates, and transmission shaft systems.", reqs: ["Powertrain kinematics", "Gear train engineering", "FEA analysis"] },
      { title: "EV Battery Pack Designer", company: "Ola Electric", salary: "₹11,50,000 / Year", type: "Full-time", location: "Bengaluru, India", desc: "Structure battery cell configurations, thermal management fluid flow.", reqs: ["Li-ion cell chemistry", "Thermal Management (CFD)", "EV powertrain basics"] },
      { title: "Aerodynamics Analyst", company: "Bajaj Auto", salary: "₹8,80,000 / Year", type: "Full-time", location: "Pune, India", desc: "Run wind tunnel drag tests and shape fairing aerodynamics.", reqs: ["Fluid Dynamics (CFD)", "ANSYS Fluent", "Wind tunnel testing"] },
      { title: "Fleet Maintenance Manager", company: "Tata Motors", salary: "₹7,50,000 / Year", type: "Full-time", location: "Jamshedpur, India", desc: "Manage heavy commercial vehicle maintenance, engine rebuilds.", reqs: ["Diesel Engine operation", "Fleet operations planning", "Spare inventory control"] }
    ]
  },
  {
    dept: "Chemical Engineering",
    jobs: [
      { title: "Process Engineer", company: "Reliance Industries", salary: "₹11,0,000 / Year", type: "Full-time", location: "Jamnagar, Gujarat", desc: "Scale chemical reactor flows, piping flow pressure, and safety.", reqs: ["Process Heat Transfer", "P&ID diagram reading", "Aspen Plus simulation"] },
      { title: "Chemical Lab Intern", company: "Asian Paints", salary: "₹18,000 / Month", type: "Internship", location: "Mumbai, India", desc: "Test paint pigment binder solutions, viscosity, and shelf life.", reqs: ["Industrial Chemistry", "Viscosity instrumentation", "Polymer properties"] },
      { title: "Refinery Operations Lead", company: "Indian Oil (IOCL)", salary: "₹12,50,000 / Year", type: "Full-time", location: "Paradip, Odisha", desc: "Supervise fractional distillation columns, cracking grids.", reqs: ["Mass Transfer operations", "Petroleum refining processes", "Safety standards"] },
      { title: "Plant Design Analyst", company: "Haldia Petrochem", salary: "₹8,50,000 / Year", type: "Full-time", location: "Haldia, West Bengal", desc: "Formulate heat exchanger sizes and process flow layouts.", reqs: ["Chemical Plant Design", "Fluid Flow systems", "Thermodynamics calculations"] },
      { title: "ETP Operations Executive", company: "Dr. Reddy's", salary: "₹7,20,000 / Year", type: "Full-time", location: "Hyderabad, India", desc: "Manage effluent treatment plant water purification bio-filters.", reqs: ["Environmental Engineering", "Chemical dosing math", "Water safety testing"] },
      { title: "Safety Inspector", company: "GAIL", salary: "₹9,80,000 / Year", type: "Full-time", location: "Kochi, India", desc: "Audit high-pressure gas pipelines, valve closures, emergency drills.", reqs: ["HAZOP methodology", "Gas pipeline standards", "Emergency response logs"] }
    ]
  },
  {
    dept: "Metallurgical and Materials Engineering",
    jobs: [
      { title: "Metallurgist Trainee", company: "Tata Steel", salary: "₹9,50,000 / Year", type: "Full-time", location: "Jamshedpur, India", desc: "Optimize blast furnace runs, steel carbon content, and cooling.", reqs: ["Physical Metallurgy", "Iron & Steelmaking", "Mechanical testing methods"] },
      { title: "Corrosion Testing Intern", company: "JSW Steel", salary: "₹16,000 / Month", type: "Internship", location: "Bellary, India", desc: "Run salt spray corrosion tests and evaluate plating treatments.", reqs: ["Corrosion Engineering", "Metal plating parameters", "Microscopy testing"] },
      { title: "Materials Inspector", company: "SAIL", salary: "₹8,80,000 / Year", type: "Full-time", location: "Rourkela, Odisha", desc: "Conduct non-destructive testing (NDT) on rolled steel bars.", reqs: ["Non-destructive testing", "Ultrasonic & Dye testing", "Failure analysis basics"] },
      { title: "Foundry Design Engineer", company: "NALCO", salary: "₹10,20,000 / Year", type: "Full-time", location: "Angul, Odisha", desc: "Design casting mold gates and evaluate aluminum alloys.", reqs: ["Foundry Technology", "Alloy solidification", "CAD mold drafting"] },
      { title: "Heat Treatment Consultant", company: "Hindalco", salary: "₹8,50,000 / Year", type: "Full-time", location: "Renukoot, India", desc: "Coordinate annealing and quenching times for sheet coils.", reqs: ["Heat Treatment cycles", "Phase Diagrams knowledge", "Hardness test tools"] },
      { title: "Welding QA Specialist", company: "L&T Heavy Eng", salary: "₹7,80,000 / Year", type: "Full-time", location: "Hazira, India", desc: "Audit pressure vessel weld microstructures and radiographic test logs.", reqs: ["Welding Metallurgy", "Radiography interpretation", "ASME code guidelines"] }
    ]
  }
];

const SEED_JOBS = [];
let jobCounter = 1;

SEED_TEMPLATES.forEach(t => {
  t.jobs.forEach(j => {
    const colors = [
      "linear-gradient(135deg, #1d4ed8 0%, #06b6d4 100%)",
      "linear-gradient(135deg, #0d9488 0%, #14b8a6 100%)",
      "linear-gradient(135deg, #b45309 0%, #f59e0b 100%)",
      "linear-gradient(135deg, #b91c1c 0%, #ef4444 100%)",
      "linear-gradient(135deg, #4d7c0f 0%, #84cc16 100%)",
      "linear-gradient(135deg, #6d28d9 0%, #a855f7 100%)"
    ];
    const hash = j.company.charCodeAt(0) % colors.length;
    const logoColor = colors[hash];
    const logoText = j.company.charAt(0).toUpperCase();

    SEED_JOBS.push({
      id: "job-" + jobCounter++,
      title: j.title,
      company: j.company,
      logoColor: logoColor,
      logoText: logoText,
      location: j.location,
      type: j.type,
      salary: j.salary,
      department: t.dept,
      eligibility: "CGPA >= 7.0, No Active Backlogs",
      deadline: "2026-07-15",
      postedAt: "3 days ago",
      description: j.desc,
      requirements: j.reqs
    });
  });
});

const SEED_RESUMES = [
  { id: "res-1", name: "Alex_Mercer_Resume_CSE.pdf", size: "248 KB", uploadedAt: "2026-06-25T14:30:00Z" }
];

const SEED_APPLICATIONS = [
  {
    id: "app-1",
    jobId: "job-3",
    jobTitle: "Backend Engineer Intern",
    company: "Stripe",
    studentName: "Alex Mercer",
    studentEmail: "alex.mercer.cse23@pmec.ac.in",
    resumeId: "res-1",
    resumeName: "Alex_Mercer_Resume_CSE.pdf",
    appliedAt: "2026-06-26T10:00:00Z",
    status: "Interviewing",
    timeline: [
      { status: "Applied", date: "2026-06-26T10:00:00Z", comment: "Application submitted successfully." },
      { status: "Screening", date: "2026-06-27T11:30:00Z", comment: "Resume cleared initial screening." },
      { status: "Interviewing", date: "2026-06-28T09:00:00Z", comment: "Technical Phone Interview scheduled." }
    ]
  }
];

const SEED_NOTICES = [
  { id: "not-1", title: "Reliance Industries Recruitment Drive", text: "Reliance Jamnagar operations drive scheduled for Chemical, Mechanical and Automobile branches. Last date to register is 5th July.", date: "2026-06-28T10:30:00Z", type: "drive" },
  { id: "not-2", title: "Aptitude training on Sunday", text: "Mandatory aptitude prep sessions for 2027 batch will be held on Sunday 9:00 AM at main seminar hall.", date: "2026-06-27T08:00:00Z", type: "training" },
  { id: "not-3", title: "Tata Steel Shortlisted Candidates", text: "List of candidates shortlisted for interviews in MME has been published in TPO center.", date: "2026-06-26T14:00:00Z", type: "results" }
];

const SEED_FORUM = [
  {
    id: "th-1",
    title: "How to prepare for VLSI interviews at Intel?",
    author: "Rohan Das (ETC)",
    content: "Hi seniors, Intel is arriving next month for ETC candidates. What are the key topics under digital design and VLSI to focus on? Any advice helps!",
    date: "2026-06-27T15:30:00Z",
    likes: 12,
    replies: [
      { author: "Siddharth Dash (Alumni)", content: "Hey Rohan, focus heavily on static timing analysis (STA), setup/hold time violations, and basic CMOS layout. Verilog stubs are also asked.", date: "2026-06-28T08:15:00Z" },
      { author: "Alex Mercer", content: "Also brush up on flip-flops, multiplexer gates logic, and state machine designs. Best of luck!", date: "2026-06-28T10:45:00Z" }
    ]
  },
  {
    id: "th-2",
    title: "Tata Motors GET Interview Experience",
    author: "Sumit Kumar (Mechanical)",
    content: "Shared my GET mechanical interview logs. There were 3 rounds: Written MCQ (Aptitude/Tech), Technical Panel (GD, SolidWorks design, Fluid mechanics Qs), and HR round.",
    date: "2026-06-26T18:00:00Z",
    likes: 24,
    replies: []
  }
];

const SEED_PREP_MCQ = [
  { id: "q-1", question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?", options: ["120 metres", "180 metres", "150 metres", "160 metres"], correct: 2, explanation: "Speed = 60 * (5/18) m/sec = 50/3 m/sec. Length = Speed * Time = (50/3) * 9 = 150 metres." },
  { id: "q-2", question: "Which of the following data structures operates in Last-In-First-Out (LIFO) order?", options: ["Queue", "Stack", "Linked List", "Binary Tree"], correct: 1, explanation: "A Stack adds and removes items from the top (LIFO order)." },
  { id: "q-3", question: "What is the time complexity of searching in a balanced Binary Search Tree (BST)?", options: ["O(N)", "O(N log N)", "O(log N)", "O(1)"], correct: 2, explanation: "In a balanced BST, search space is halved at each step, yielding logarithmic time O(log N)." },
  { id: "q-4", question: "Which process state is active when a process is waiting to be assigned to a processor?", options: ["New", "Running", "Waiting", "Ready"], correct: 3, explanation: "Processes in the Ready state are loaded in main memory and waiting for CPU allocation." }
];

const SEED_EVENTS = [
  { id: "ev-1", title: "L&T Construction Site Drive", date: "2026-07-04", time: "09:30 AM", venue: "Civil Block Seminar Hall", eligibility: "CE/EE/ME, CGPA >= 6.5", seats: 80, deadline: "2026-07-02" },
  { id: "ev-2", title: "Jio Network Operations Drive", date: "2026-07-10", time: "10:00 AM", venue: "ETC Computer Labs", eligibility: "ETC/CSE, CGPA >= 7.0", seats: 120, deadline: "2026-07-08" },
  { id: "ev-3", title: "Tata Steel Metallurgy Selection", date: "2026-07-18", time: "09:00 AM", venue: "TPO Core Cell", eligibility: "MME/ME, CGPA >= 7.5", seats: 45, deadline: "2026-07-12" }
];

const SEED_CERTIFICATES = [
  { id: "cert-1", name: "AWS Cloud Practitioner Certification", issuer: "Amazon Web Services", date: "2026-05-14T00:00:00Z", category: "AWS" },
  { id: "cert-2", name: "Google Data Analytics Professional Certificate", issuer: "Coursera / Google", date: "2026-06-02T00:00:00Z", category: "Google" }
];

const SEED_RESUME_DATA = {
  name: "Alex Mercer",
  email: "alex.mercer.cse23@pmec.ac.in",
  phone: "+91 98765 43210",
  address: "Berhampur, Odisha, India",
  linkedin: "linkedin.com/in/alex-mercer",
  github: "github.com/alex-mercer",
  portfolio: "alexmercer.dev",
  degree: "B.Tech in Computer Science and Engineering",
  college: "Parala Maharaja Engineering College, Berhampur",
  cgpa: "8.45 / 10.0",
  skills: "JavaScript, HTML/CSS, Python, React, SQL, AWS, Git",
  experience: "Frontend Developer Intern at Vercel (Winter 2025)\n- Developed landing page modules using HTML5, CSS and Next.js\n- Fixed performance bottlenecks in responsive sidebar frameworks\n- Conducted code reviews for open-source widgets",
  projects: "Smart Campus Dashboard\n- Built an interactive, localized student dashboard portal for university events\n- Handled local storage databases and search filters locally",
  certifications: "AWS Cloud Practitioner, Google Data Analytics"
};

const SEED_USER_PROFILE = {
  name: "Alex Mercer",
  email: "alex.mercer.cse23@pmec.ac.in",
  roll: "2301105001",
  branch: "Computer Science and Engineering",
  cgpa: "8.45",
  backlogs: "0",
  attendance: "85%",
  profileComplete: 82,
  eligible: true
};

const SEED_REVIEWS = [
  { id: "rev-1", company: "Reliance Jio", author: "Prakash Mohanty (Alumni)", rating: 5, text: "Jio's recruitment for ETC was highly organized. The written test had standard networking and aptitude MCQs. The technical panel focused on 5G concepts, routing tables, and a short coding stub. HR is positive and checks attitude.", date: "2026-06-25T12:00:00Z" },
  { id: "rev-2", company: "TCS", author: "Subhashree Jena (Alumni)", rating: 4, text: "For the TCS Digital role, the coding questions were of moderate difficulty, mainly on array manipulations and string parsing. Revise SQL joins and basic normalization.", date: "2026-06-26T14:30:00Z" },
  { id: "rev-3", company: "Tata Steel", author: "Manas Ranjan (Alumni)", rating: 5, text: "A great core experience! Heavy focus on metallurgy questions - ironmaking process, phase diagrams (Iron-Carbon), and destructive testing. The TPO portal was very helpful.", date: "2026-06-27T09:00:00Z" }
];

class Store {
  constructor() {
    this.init();
  }

  init() {
    // Force database version migration check to clear v7 empty caches
    const DB_VER = "1.4";
    if (localStorage.getItem("pm_v7_db_ver") !== DB_VER) {
      const v7Keys = [
        "pm_v7_jobs", "pm_v7_resumes", "pm_v7_applications", "pm_v7_notices", "pm_v7_forum",
        "pm_v7_prep_mcq", "pm_v7_events", "pm_v7_certificates", "pm_v7_resume_data",
        "pm_v7_user_profile", "pm_v7_company_reviews"
      ];
      v7Keys.forEach(k => localStorage.removeItem(k));
      localStorage.setItem("pm_v7_db_ver", DB_VER);
    }

    // Clear all previous version caches (pm_*, pm_v2_ ... pm_v6_)
    const oldKeys = [
      "pm_jobs", "pm_resumes", "pm_applications",
      "pm_v2_jobs", "pm_v2_resumes", "pm_v2_applications",
      "pm_v3_jobs", "pm_v3_resumes", "pm_v3_applications",
      "pm_v4_jobs", "pm_v4_resumes", "pm_v4_applications",
      "pm_v5_jobs", "pm_v5_resumes", "pm_v5_applications",
      "pm_v6_jobs", "pm_v6_resumes", "pm_v6_applications"
    ];
    oldKeys.forEach(k => localStorage.removeItem(k));

    // Seed v7 keys
    const currentJobsVal = localStorage.getItem("pm_v7_jobs");
    if (!currentJobsVal || JSON.parse(currentJobsVal).length === 0) {
      localStorage.setItem("pm_v7_jobs", JSON.stringify(SEED_JOBS));
    }
    if (!localStorage.getItem("pm_v7_resumes")) {
      localStorage.setItem("pm_v7_resumes", JSON.stringify(SEED_RESUMES));
    }
    if (!localStorage.getItem("pm_v7_applications")) {
      localStorage.setItem("pm_v7_applications", JSON.stringify(SEED_APPLICATIONS));
    }
    if (!localStorage.getItem("pm_v7_notices")) {
      localStorage.setItem("pm_v7_notices", JSON.stringify(SEED_NOTICES));
    }
    if (!localStorage.getItem("pm_v7_forum")) {
      localStorage.setItem("pm_v7_forum", JSON.stringify(SEED_FORUM));
    }
    if (!localStorage.getItem("pm_v7_prep_mcq")) {
      localStorage.setItem("pm_v7_prep_mcq", JSON.stringify(SEED_PREP_MCQ));
    }
    if (!localStorage.getItem("pm_v7_events")) {
      localStorage.setItem("pm_v7_events", JSON.stringify(SEED_EVENTS));
    }
    if (!localStorage.getItem("pm_v7_certificates")) {
      localStorage.setItem("pm_v7_certificates", JSON.stringify(SEED_CERTIFICATES));
    }
    if (!localStorage.getItem("pm_v7_resume_data")) {
      localStorage.setItem("pm_v7_resume_data", JSON.stringify(SEED_RESUME_DATA));
    }
    if (!localStorage.getItem("pm_v7_user_profile")) {
      localStorage.setItem("pm_v7_user_profile", JSON.stringify(SEED_USER_PROFILE));
    }
    if (!localStorage.getItem("pm_v7_company_reviews")) {
      localStorage.setItem("pm_v7_company_reviews", JSON.stringify(SEED_REVIEWS));
    }
  }

  // --- DATABASE UTILITIES ---
  getBackupJSON() {
    const keys = ["pm_v7_jobs", "pm_v7_resumes", "pm_v7_applications", "pm_v7_notices", "pm_v7_forum", "pm_v7_prep_mcq", "pm_v7_events", "pm_v7_certificates", "pm_v7_resume_data", "pm_v7_user_profile", "pm_v7_company_reviews"];
    const backup = {};
    keys.forEach(k => {
      backup[k] = localStorage.getItem(k);
    });
    return JSON.stringify(backup, null, 2);
  }

  restoreBackupJSON(jsonString) {
    try {
      const backup = JSON.parse(jsonString);
      Object.keys(backup).forEach(k => {
        if (k.startsWith("pm_v7_")) {
          localStorage.setItem(k, backup[k]);
        }
      });
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  }

  // --- COMPANY REVIEWS ---
  getCompanyReviews(companyName) {
    const reviews = JSON.parse(localStorage.getItem("pm_v7_company_reviews")) || [];
    if (!companyName) return reviews;
    return reviews.filter(r => r.company.toLowerCase() === companyName.toLowerCase());
  }

  addCompanyReview(companyName, rating, text, author = "Alex Mercer") {
    const reviews = JSON.parse(localStorage.getItem("pm_v7_company_reviews")) || [];
    const newReview = {
      id: "rev-" + Date.now(),
      company: companyName,
      author,
      rating: parseInt(rating),
      text,
      date: new Date().toISOString()
    };
    reviews.unshift(newReview);
    localStorage.setItem("pm_v7_company_reviews", JSON.stringify(reviews));
    return newReview;
  }

  // --- JOBS ---
  getJobs() {
    return JSON.parse(localStorage.getItem("pm_v7_jobs")) || [];
  }

  addJob(jobData) {
    const jobs = this.getJobs();
    const newJob = {
      id: "job-" + Date.now(),
      logoColor: jobData.logoColor || "linear-gradient(135deg, #1d4ed8 0%, #06b6d4 100%)",
      logoText: jobData.logoText || jobData.company.charAt(0).toUpperCase(),
      postedAt: "Just now",
      eligibility: jobData.eligibility || "CGPA >= 6.5",
      deadline: jobData.deadline || "2026-07-20",
      ...jobData
    };
    jobs.unshift(newJob);
    localStorage.setItem("pm_v7_jobs", JSON.stringify(jobs));
    return newJob;
  }

  deleteJob(id) {
    let jobs = this.getJobs();
    jobs = jobs.filter(j => j.id !== id);
    localStorage.setItem("pm_v7_jobs", JSON.stringify(jobs));
  }

  // --- RESUMES ---
  getResumes() {
    return JSON.parse(localStorage.getItem("pm_v7_resumes")) || [];
  }

  addResume(name, size) {
    const resumes = this.getResumes();
    const newResume = {
      id: "res-" + Date.now(),
      name,
      size,
      uploadedAt: new Date().toISOString()
    };
    resumes.unshift(newResume);
    localStorage.setItem("pm_v7_resumes", JSON.stringify(resumes));
    return newResume;
  }

  deleteResume(id) {
    let resumes = this.getResumes();
    resumes = resumes.filter(r => r.id !== id);
    localStorage.setItem("pm_v7_resumes", JSON.stringify(resumes));
  }

  // --- APPLICATIONS ---
  getApplications() {
    return JSON.parse(localStorage.getItem("pm_v7_applications")) || [];
  }

  addApplication(jobId, resumeId) {
    const jobs = this.getJobs();
    const resumes = this.getResumes();
    const job = jobs.find(j => j.id === jobId);
    const resume = resumes.find(r => r.id === resumeId);

    if (!job || !resume) return null;

    const applications = this.getApplications();
    const existing = applications.find(app => app.jobId === jobId);
    if (existing) return existing;

    const profile = this.getUserProfile();
    const newApp = {
      id: "app-" + Date.now(),
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      studentName: profile.name,
      studentEmail: profile.email,
      resumeId: resume.id,
      resumeName: resume.name,
      appliedAt: new Date().toISOString(),
      status: "Applied",
      timeline: [
        {
          status: "Applied",
          date: new Date().toISOString(),
          comment: "Application submitted successfully."
        }
      ]
    };

    applications.unshift(newApp);
    localStorage.setItem("pm_v7_applications", JSON.stringify(applications));
    return newApp;
  }

  updateApplicationStatus(appId, newStatus, comment = "") {
    const applications = this.getApplications();
    const appIndex = applications.findIndex(app => app.id === appId);
    if (appIndex === -1) return null;

    const app = applications[appIndex];
    app.status = newStatus;
    
    if (!comment) {
      switch (newStatus) {
        case "Screening":
          comment = "Resume is under review by recruiter.";
          break;
        case "Interviewing":
          comment = "Interviews scheduled or in progress.";
          break;
        case "Offer Extended":
          comment = "Congratulations! An official offer has been extended.";
          break;
        case "Rejected":
          comment = "Application has been closed.";
          break;
        default:
          comment = `Status updated to ${newStatus}.`;
      }
    }

    app.timeline.push({
      status: newStatus,
      date: new Date().toISOString(),
      comment
    });

    localStorage.setItem("pm_v7_applications", JSON.stringify(applications));
    return app;
  }

  // --- NOTICES ---
  getNotices() {
    return JSON.parse(localStorage.getItem("pm_v7_notices")) || [];
  }

  addNotice(noticeData) {
    const notices = this.getNotices();
    const newNotice = {
      id: "not-" + Date.now(),
      date: new Date().toISOString(),
      ...noticeData
    };
    notices.unshift(newNotice);
    localStorage.setItem("pm_v7_notices", JSON.stringify(notices));
    return newNotice;
  }

  // --- FORUM ---
  getForum() {
    return JSON.parse(localStorage.getItem("pm_v7_forum")) || [];
  }

  addForumThread(title, content, author = "Alex Mercer") {
    const forum = this.getForum();
    const newThread = {
      id: "th-" + Date.now(),
      title,
      author,
      content,
      date: new Date().toISOString(),
      likes: 0,
      replies: []
    };
    forum.unshift(newThread);
    localStorage.setItem("pm_v7_forum", JSON.stringify(forum));
    return newThread;
  }

  addForumReply(threadId, content, author = "Alex Mercer") {
    const forum = this.getForum();
    const threadIndex = forum.findIndex(th => th.id === threadId);
    if (threadIndex === -1) return null;

    forum[threadIndex].replies.push({
      author,
      content,
      date: new Date().toISOString()
    });

    localStorage.setItem("pm_v7_forum", JSON.stringify(forum));
    return forum[threadIndex];
  }

  likeForumThread(threadId) {
    const forum = this.getForum();
    const threadIndex = forum.findIndex(th => th.id === threadId);
    if (threadIndex === -1) return null;

    forum[threadIndex].likes += 1;
    localStorage.setItem("pm_v7_forum", JSON.stringify(forum));
    return forum[threadIndex];
  }

  // --- PREP MCQ ---
  getPrepMCQ() {
    return JSON.parse(localStorage.getItem("pm_v7_prep_mcq")) || [];
  }

  // --- CALENDAR EVENTS ---
  getEvents() {
    return JSON.parse(localStorage.getItem("pm_v7_events")) || [];
  }

  addEvent(eventData) {
    const events = this.getEvents();
    const newEvent = {
      id: "ev-" + Date.now(),
      seats: eventData.seats || 60,
      ...eventData
    };
    events.push(newEvent);
    localStorage.setItem("pm_v7_events", JSON.stringify(events));
    return newEvent;
  }

  // --- CERTIFICATES ---
  getCertificates() {
    return JSON.parse(localStorage.getItem("pm_v7_certificates")) || [];
  }

  addCertificate(name, issuer, category) {
    const certs = this.getCertificates();
    const newCert = {
      id: "cert-" + Date.now(),
      name,
      issuer,
      category,
      date: new Date().toISOString()
    };
    certs.unshift(newCert);
    localStorage.setItem("pm_v7_certificates", JSON.stringify(certs));
    return newCert;
  }

  deleteCertificate(id) {
    let certs = this.getCertificates();
    certs = certs.filter(c => c.id !== id);
    localStorage.setItem("pm_v7_certificates", JSON.stringify(certs));
  }

  // --- RESUME DATA ---
  getResumeData() {
    return JSON.parse(localStorage.getItem("pm_v7_resume_data")) || SEED_RESUME_DATA;
  }

  saveResumeData(data) {
    localStorage.setItem("pm_v7_resume_data", JSON.stringify(data));
  }

  // --- USER PROFILE ---
  getUserProfile() {
    return JSON.parse(localStorage.getItem("pm_v7_user_profile")) || SEED_USER_PROFILE;
  }

  saveUserProfile(profile) {
    localStorage.setItem("pm_v7_user_profile", JSON.stringify(profile));
  }

  // --- METRICS / STATS ---
  getStats() {
    const jobs = this.getJobs();
    const applications = this.getApplications();
    const profile = this.getUserProfile();

    const placedCount = applications.filter(app => app.status === "Offer Extended").length;
    const pendingReviewCount = applications.filter(app => app.status === "Applied" || app.status === "Screening").length;

    return {
      totalJobs: jobs.length,
      totalApplications: applications.length,
      placedCount: 420 + placedCount, // Seed offset + new ones
      pendingReviewCount,
      companiesVisited: 85,
      highestPackage: "₹18.0 LPA",
      averagePackage: "₹6.8 LPA",
      profileComplete: profile.profileComplete
    };
  }
}

window.placementStore = new Store();
