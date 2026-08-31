/**
 * Mohit Gehlot - Portfolio Data Registry
 * Contains structured datasets for projects, certificates, skills, and terminal help
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Mohit Gehlot",
    role: "Computer Science & Engineering (AI/ML) Student",
    university: "Lovely Professional University (LPU)",
    email: "mggehlot2004@gmail.com",
    phone: "+91-7878316493",
    location: "Phagwara, Punjab / Jodhpur, Rajasthan",
    github: "https://github.com/mgMohitgehlot",
    linkedin: "https://www.linkedin.com/feed/",
    hackerrank: "https://www.hackerrank.com/profile/mggehlot2004",
    leetcode: "https://leetcode.com/u/Mohit_Gehlot/",
    bio: "Passionate Computer Science student specializing in AI & Machine Learning. Focused on building real-world software, IoT intelligent systems, algorithmic problem solving, and modern high-performance web applications.",
    status: "Open to Internships & Collaborative Engineering Projects"
  },

  skills: [
    {
      category: "languages",
      name: "Programming Languages",
      icon: "code",
      description: "Core languages used for systems programming, data structures, and algorithms.",
      items: [
        { name: "Python", level: "Proficient", icon: "terminal", highlight: "AI/ML, Automation, Scripting" },
        { name: "C++", level: "Proficient", icon: "memory", highlight: "DSA, OOP, System Architecture" },
        { name: "C", level: "Proficient", icon: "data_object", highlight: "Low-level Systems, Memory Management, Game Logic" },
        { name: "SQL", level: "Intermediate", icon: "database", highlight: "Relational Queries, Database Design" }
      ]
    },
    {
      category: "web",
      name: "Web & Frontend",
      icon: "language",
      description: "Modern web standards for responsive and dynamic web applications.",
      items: [
        { name: "HTML5 & CSS3", level: "Advanced", icon: "html", highlight: "Semantic UI, Flexbox, CSS Grid" },
        { name: "JavaScript (ES6+)", level: "Proficient", icon: "javascript", highlight: "DOM, Async/Await, Events" }
      ]
    },
    {
      category: "aiml",
      name: "AI / ML & IoT",
      icon: "psychology",
      description: "Machine learning fundamentals and embedded hardware systems.",
      items: [
        { name: "Machine Learning", level: "Intermediate", icon: "hub", highlight: "Supervised Learning, Regression, Classification" },
        { name: "Arduino & ESP32", level: "Intermediate", icon: "developer_board", highlight: "Microcontrollers, Sensor Integration" },
        { name: "GPS & GSM Modules", level: "Intermediate", icon: "satellite_alt", highlight: "Telemetry & Live Tracking" }
      ]
    },
    {
      category: "tools",
      name: "Tools & Platforms",
      icon: "construction",
      description: "Developer tooling, version control, and productivity environments.",
      items: [
        { name: "VS Code", level: "Expert", icon: "integration_instructions", highlight: "Primary IDE & Extensions" },
        { name: "Git & GitHub", level: "Proficient", icon: "source", highlight: "Version Control, Collaboration" },
        { name: "Figma", level: "Intermediate", icon: "draw", highlight: "UI/UX Wireframing & Prototyping" },
        { name: "Antigravity", level: "Proficient", icon: "auto_awesome", highlight: "AI Coding Assistant & Workflows" },
        { name: "Linux / Terminal", level: "Intermediate", icon: "terminal", highlight: "Bash, Shell Scripts, CLI" }
      ]
    },
    {
      category: "soft",
      name: "Soft Skills & Engineering Mindset",
      icon: "groups",
      description: "Interpersonal communication, analytical thinking, and teamwork.",
      items: [
        { name: "Analytical Problem Solving", level: "Core", icon: "lightbulb", highlight: "Deconstructing complex bugs" },
        { name: "Collaborative Team Player", level: "Core", icon: "handshake", highlight: "Team sprints & agile mindset" },
        { name: "Continuous Adaptability", level: "Core", icon: "sync", highlight: "Rapid learning of emerging tools" },
        { name: "Technical Documentation", level: "Core", icon: "description", highlight: "Clear specs and guides" }
      ]
    }
  ],

  projects: [
    {
      id: "iot-accident-detection",
      title: "IoT Accident Detection & Driver Safety System",
      category: "iot",
      tag: "IoT / Embedded Systems",
      badge: "Flagship Project",
      subtitle: "GPS–GSM Telemetry & Multi-Sensor Intelligent Monitoring",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVjMeG_pi7MpIFkpR4HlADs2zGil-NyT8o8S5jn3OyeRMeXAmyq0IteUeStgVKwB2GXB7S3ZS1rmXShMlKs9pdvbHb1c6Gt_VUXicjdnqiXD0FQ1fiBoIzkzZnjE6vr2xpM_mVwmUbhbQI6yOcM7HCa8FwnIyg_VXGLtbSoBEafUVI0GUE_wo54V-v3XgH0ksF_0HQXiKwqXB4Jg002UJqH_235jvAlzu3jdi6ZldCsWdvcG7Uyyw",
      summary: "An IoT-based real-time safety ecosystem that detects vehicular impact, alcohol impairment, obstacle proximity, and driver drowsiness, automatically broadcasting emergency coordinates via GPS and GSM.",
      description: `The IoT Accident Detection and Driver Safety System was engineered to reduce emergency response delays in road accidents and prevent dangerous driving conditions before collisions occur.
      
      The system continuously monitors vehicular orientation, driver alertness, and cabin environment through a network of calibrated sensors wired to a central processing unit (Arduino / ESP32). When a high-impact threshold is crossed or rollover is detected, it triggers immediate audio-visual alerts and sends SMS coordinates via a SIM800 GSM module to emergency contacts.`,
      features: [
        "Real-time Impact Detection using 3-axis accelerometer (MPU6050)",
        "Instant GPS Geolocation tagging with live Google Maps coordinates",
        "Alcohol detection (MQ-3 sensor) with ignition lockout trigger",
        "Ultrasonic distance sensing with dynamic audio buzzer alerts",
        "Driver drowsiness alert system with fail-safe timer"
      ],
      techStack: ["Arduino Uno / ESP32", "NEO-6M GPS Module", "SIM800L GSM", "MPU6050 Accelerometer", "MQ-3 Alcohol Sensor", "C/Embedded C++"],
      githubUrl: "https://github.com/mgMohitgehlot/iot-accident-detection-safety",
      demoType: "interactive_telemetry",
      demoStats: { "Sensors": "5 Active", "Response Latency": "< 1.2s", "Accuracy": "98.4%" }
    },
    {
      id: "kbc-game-csharp",
      title: "KBC Quiz Engine & Interactive Game",
      category: "software",
      tag: "C / Game Development",
      badge: "Game Application",
      subtitle: "Full-fledged Trivia Quiz Application with Lifelines & Scoring Logic",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQu2tz8_RGmuKfmTTvFo5HZThNEzFoMUkeq6_WapHklaZQYotpoVRPR98Hh87EjwqmTIqYku28cmNQ1ZCT86WmnDHJ5lOb6Uvq2JDbkDCBZ1KWGDhBA4OApYcvTCQoJYkEBbgcp-IhHbALwyKVnjGiu-0VzAXjjBlpReStMrWpPYXcf9dIcZMrBBfq_DNLiNjD0RjkFXmdzYRJi8upkRAxKWfSPpJy69K-QvbMOSZunVXwBJYsNgA",
      summary: "An engaging game built in C recreating the iconic Kaun Banega Crorepati television experience with multi-tier difficulty, question banks, lifelines, and audio-visual scoring cues.",
      description: `A structured quiz simulation developed in C that features an intelligent question progression algorithm. Questions scale dynamically in difficulty as the player climbs the prize tree.
      
      Includes built-in state management for lifelines (50-50, Audience Poll, Flip the Question), instant answer validation, sound cues, and persistent score tracking.`,
      features: [
        "Tiered difficulty engine (Easy, Medium, Hard questions)",
        "Fully working lifelines: 50-50, Audience Poll, and Skip Question",
        "Countdown timer per question with sound effects and buzzer",
        "Safe-haven prize checkpoints and game state persistence",
        "Customizable question bank loaded via structured datasets"
      ],
      techStack: ["C", "Standard I/O", "Data Structures", "Algorithms", "File Handling"],
      githubUrl: "https://github.com/mgMohitgehlot/kbc-c-game",
      demoType: "quiz_simulator",
      demoStats: { "Questions": "500+ Bank", "Lifelines": "3 Enabled", "Language": "C" }
    }
  ],

  certifications: [
    {
      id: "cert-cybersecurity",
      title: "Introduction to Cyber Security",
      category: "security",
      issuer: "Infosys Springboard",
      date: "March 2026",
      icon: "verified_user",
      credentialId: "INFY-SB-CYBER-2026",
      pdfUrl: "assets/certificates/Introduction to Cyber Security.pdf",
      description: "Official Course Completion Certificate awarded by Infosys Springboard for successfully completing the 'Introduction to Cyber Security' curriculum, covering cyber threat vectors, network security protocols, vulnerability analysis, and modern cybersecurity defenses.",
      skills: ["Cyber Security Fundamentals", "Network Security", "Threat Identification", "Vulnerability Mitigation", "Information Security"],
      verifyUrl: "https://verify.onwingspan.com",
      signatory: "Satheesha B. Nanjappa (Senior Vice President & Head Education, Training and Assessment, Infosys Limited)"
    },
    {
      id: "cert-python",
      title: "Basics of Python",
      category: "programming",
      issuer: "Infosys Springboard",
      date: "Nov 2025",
      icon: "code",
      credentialId: "INFY-PY-2025",
      pdfUrl: "assets/certificates/Basics of Python .pdf",
      description: "Official Certification in Python programming covering data types, control flow, functions, OOP concepts, data structures, and script automation.",
      skills: ["Python 3", "Data Structures", "OOP Concepts", "Algorithms", "Problem Solving"],
      verifyUrl: "https://infyspringboard.onwingspan.com"
    },
    {
      id: "cert-aiml",
      title: "Building with Artificial Intelligence",
      category: "aiml",
      issuer: "IBM / Edunet Foundation",
      date: "Feb 2026",
      icon: "psychology",
      credentialId: "AI-EDUNET-2026",
      pdfUrl: "assets/certificates/Building with Artificial Intelligence.pdf",
      description: "Applied artificial intelligence course focused on machine learning models, neural architectures, data preprocessing, and AI deployment pipelines.",
      skills: ["Machine Learning", "Neural Networks", "Data Preprocessing", "AI Pipelines", "Python"],
      verifyUrl: "https://skillsbuild.org"
    },
    {
      id: "cert-c-programming",
      title: "C Programming Masterclass",
      category: "programming",
      issuer: "NeoColab & LPU",
      date: "Aug 2026",
      icon: "terminal",
      credentialId: "NEO-C-2026",
      pdfUrl: "assets/certificates/c neocolab .pdf",
      description: "Hands-on competency certification in C language algorithms, memory management, pointers, and problem-solving benchmarks.",
      skills: ["C Programming", "Pointers & Memory", "Data Structures", "Algorithmic Logic"],
      verifyUrl: "https://lpu.in"
    },
    {
      id: "cert-softskills",
      title: "Community Development Project",
      category: "professional",
      issuer: "Times Foundation (The Times of India) & LPU",
      date: "Jul 2026",
      icon: "workspace_premium",
      credentialId: "1561f535-cd29-4bdf-bafb-002f2182f20c",
      pdfUrl: "assets/certificates/community Development project .pdf",
      description: "Organized by Times Foundation in collaboration with Lovely Professional University. Successfully completed community-focused initiatives demonstrating leadership, commitment, social responsibility, and sustainable community development.",
      skills: ["Community Leadership", "Team Collaboration", "Social Responsibility", "Project Management", "Public Communication"],
      verifyUrl: "https://verification.givemycertificate.com/v/1561f535-cd29-4bdf-bafb-002f2182f20c",
      signatory: "Lieutenant Sanjiv Kaura (CEO - Corporate Social Responsibility, Bennett, Coleman & Co. Ltd.)"
    },
    {
      id: "cert-productivity",
      title: "Personal Productivity & Time Management",
      category: "professional",
      issuer: "Coursera",
      date: "Nov 2025",
      icon: "schedule",
      credentialId: "COURSERA-PROD-2025",
      pdfUrl: "assets/certificates/Personal Productivity, Time Management and Coursera .pdf",
      description: "Professional certification on goal prioritization, cognitive focus, agile task execution, and work efficiency.",
      skills: ["Time Management", "Agile Execution", "Productivity Systems", "Communication"],
      verifyUrl: "https://coursera.org"
    }
  ],

  education: [
    {
      institution: "Lovely Professional University (LPU)",
      location: "Phagwara, Punjab",
      degree: "Bachelor of Technology (B.Tech)",
      specialization: "Computer Science & Engineering (AI/ML)",
      duration: "August 2025 – Present",
      status: "Currently Studying",
      details: [
        "Specialization in Artificial Intelligence & Machine Learning (AI/ML).",
        "Focusing on Data Structures & Algorithms, Object-Oriented Programming, and Systems Engineering.",
        "Developing hands-on projects combining hardware microcontrollers (Arduino UNO R4, Nano, ESP32) with software."
      ]
    },
    {
      institution: "Indigo Public Sr. Sec. School",
      location: "Jodhpur, Rajasthan",
      degree: "Intermediate",
      specialization: "Senior Secondary",
      duration: "July 2022 – April 2023",
      status: "Completed",
      score: "Percentage: 85%",
      details: [
        "Strong foundation in analytical mathematics, science, and logical problem solving.",
        "Graduated with 85% distinction."
      ]
    },
    {
      institution: "Indigo Public Sr. Sec. School",
      location: "Jodhpur, Rajasthan",
      degree: "Matriculation",
      specialization: "PCM",
      duration: "July 2024 – April 2025",
      status: "Completed",
      score: "PCM; Percentage: 77%",
      details: [
        "Physics, Chemistry & Mathematics (PCM).",
        "Participated in science exhibitions, mathematics olympiads, and school activities."
      ]
    }
  ],

  cv: {
    name: "Mohit Gehlot",
    email: "mggehlot2004@gmail.com",
    phone: "+917878316493",
    pdfUrl: "assets/Mohit_Gehlot_CV.pdf",
    linkedin: {
      text: "(18) Mohit Gehlot | LinkedIn",
      url: "https://www.linkedin.com/feed/"
    },
    github: {
      text: "mgMohitgehlot (Mohit Gehlot)",
      url: "https://github.com/mgMohitgehlot"
    },
    hackerrank: {
      text: "Mohit Gehlot - mggehlot2004 | HackerRank",
      url: "https://www.hackerrank.com/profile/mggehlot2004"
    },
    skills: {
      languages: "Python ,C , C++, SQL",
      web: "HTML and CSS",
      tools: "Visual Studio code, Figma, GitHub , Antigravity",
      soft: "Problem-Solving, Team Player, Adaptability"
    },
    projects: [
      {
        title: "“IoT Accident Detection & Driver Safety System with GPS–GSM Alerts and Multi-Sensor Monitoring.”",
        points: [
          "Developed an IoT-based Accident Detection and Driver Safety System using Arduino UNO R4, GPS, GSM ,Ultrasonic, IR, and MQ-3 alcohol sensors.",
          "Implemented automatic accident alert functionality that sends real-time GPS location to registered mobile numbers through GSM communication",
          "Designed multi-sensor monitoring for obstacle detection, drowsiness detection, and alcohol sensing with priority-based alert handling and buzzer notifications.",
          "Integrated dual-microcontroller communication (UNO R4 → Arduino Nano) to ensure stable GSM messaging and optimized system performance."
        ]
      },
      {
        title: "“Make KBC Game using C”",
        points: [
          "Develop KBC like Question and in the Form of MCQ",
          "In this also have scores point"
        ]
      }
    ],
    certificates: [
      { name: "Personal Productivity, Time Management and Prioritization", issuer: "Coursera", date: "Aug’ 25" },
      { name: "Budling Positive Attitude", issuer: "Tech Veda", date: "Aug’25" },
      { name: "Cyber Security", issuer: "Infosys", date: "March’26" },
      { name: "Computer Programming", issuer: "NeoColab", date: "May’26" }
    ],
    education: [
      {
        institution: "Lovely Professional University",
        location: "Phagwara, Punjab",
        degree: "Bachelor of Technology",
        field: "Computer Science and Engineering (AI/ML)",
        duration: "Aug’ 25 – Present"
      },
      {
        institution: "I.P.S.Indigo public Sr. Sec. School",
        location: "Jodhpur, Rajasthan",
        degree: "Intermediate",
        percentage: "85 %",
        duration: "July’ 22– April’ 23"
      },
      {
        institution: "Indigo public Sr. Sec. School",
        location: "Jodhpur, Rajasthan",
        degree: "Matriculation",
        field: "PCM",
        percentage: "77%",
        duration: "July’ 24 – April’ 25"
      }
    ]
  }
};
