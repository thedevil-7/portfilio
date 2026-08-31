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
      description: "Core languages used for systems programming, algorithmic logic, and scripting.",
      items: [
        { name: "C", level: "Proficient", icon: "data_object", highlight: "Low-level Systems, Memory Management, Game Logic" },
        { name: "C++", level: "Proficient", icon: "memory", highlight: "DSA, OOP, System Architecture" },
        { name: "Python", level: "Proficient", icon: "terminal", highlight: "AI/ML, Automation, Scripting" },
        { name: "JavaScript", level: "Proficient", icon: "javascript", highlight: "DOM, Async/Await, Web Logic" }
      ]
    },
    {
      category: "web",
      name: "Web Technology",
      icon: "language",
      description: "Modern web standards for responsive and dynamic web applications.",
      items: [
        { name: "HTML", level: "Advanced", icon: "html", highlight: "Semantic Structure, UI Layouts" },
        { name: "CSS", level: "Advanced", icon: "css", highlight: "Flexbox, CSS Grid, Responsive Styling" }
      ]
    },
    {
      category: "tools",
      name: "Tools & Platforms",
      icon: "construction",
      description: "Developer tooling, security analysis, version control, and OS environments.",
      items: [
        { name: "Wireshark", level: "Proficient", icon: "network_check", highlight: "Network Packet Analysis, Protocol Inspection" },
        { name: "Git", level: "Proficient", icon: "source", highlight: "Version Control, Branching Workflows" },
        { name: "GitHub", level: "Proficient", icon: "cloud", highlight: "Code Hosting, Collaboration, Repositories" },
        { name: "Linux", level: "Proficient", icon: "terminal", highlight: "CLI, Shell Scripting, OS Environment" }
      ]
    },
    {
      category: "cs",
      name: "CS Fundamentals",
      icon: "menu_book",
      description: "Core computer science academic principles and architectural fundamentals.",
      items: [
        { name: "DSA", level: "Proficient", icon: "account_tree", highlight: "Data Structures & Algorithmic Complexity" },
        { name: "OOPS", level: "Proficient", icon: "category", highlight: "Object-Oriented Programming & Design" },
        { name: "Computer Networks", level: "Proficient", icon: "hub", highlight: "Protocols, OSI Model, TCP/IP, Routing" }
      ]
    },
    {
      category: "aiml",
      name: "AI / ML & IoT",
      icon: "psychology",
      description: "Machine learning fundamentals and embedded hardware systems.",
      items: [
        { name: "Arduino UNO R4 & Nano", level: "Proficient", icon: "developer_board", highlight: "Dual Microcontrollers, Sensor Integration" },
        { name: "GPS & GSM (SIM800)", level: "Proficient", icon: "satellite_alt", highlight: "Real-time Telemetry & Live SOS Alerts" },
        { name: "Sensors (MQ-3, Ultrasonic, IR)", level: "Proficient", icon: "sensors", highlight: "Multi-Sensor Collision & Drowsiness Logic" }
      ]
    },
    {
      category: "soft",
      name: "Soft Skills",
      icon: "groups",
      description: "Interpersonal communication, analytical thinking, and teamwork.",
      items: [
        { name: "Problem-Solving", level: "Core", icon: "lightbulb", highlight: "Deconstructing complex bugs & algorithmic problems" },
        { name: "Critical Thinking", level: "Core", icon: "psychology_alt", highlight: "Analytical evaluation and optimization" },
        { name: "Communication", level: "Core", icon: "chat", highlight: "Clear technical and interpersonal messaging" },
        { name: "Collaboration", level: "Core", icon: "handshake", highlight: "Active cross-functional teamwork" },
        { name: "Time Management", level: "Core", icon: "schedule", highlight: "Goal prioritization and sprint efficiency" }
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
      description: `Developed an IoT-based Accident Detection and Driver Safety System using Arduino UNO R4, GPS, GSM, Ultrasonic, IR, and MQ-3 alcohol sensors.
      
      Implemented automatic accident alert functionality that sends real-time GPS location to registered mobile numbers through GSM communication.
      
      Designed multi-sensor monitoring for obstacle detection, drowsiness detection, and alcohol sensing with priority based alert handling and buzzer notifications.
      
      Integrated dual-microcontroller communication (UNO R4 → Arduino Nano) to ensure stable GSM messaging and optimized system performance.`,
      features: [
        "Developed IoT-based Accident Detection & Driver Safety System using Arduino UNO R4, GPS, GSM, Ultrasonic, IR, and MQ-3 sensors",
        "Implemented automatic accident alert functionality sending real-time GPS location to registered mobile numbers via GSM",
        "Designed multi-sensor monitoring for obstacle detection, drowsiness detection, and alcohol sensing with priority buzzer alerts",
        "Integrated dual-microcontroller communication (UNO R4 → Arduino Nano) for stable messaging and performance"
      ],
      techStack: ["Arduino UNO R4", "Arduino Nano", "GPS Module", "GSM Module", "Ultrasonic Sensor", "IR Sensor", "MQ-3 Alcohol Sensor", "C/C++"],
      githubUrl: "https://github.com/mgMohitgehlot",
      demoType: "interactive_telemetry",
      demoStats: { "Microcontrollers": "UNO R4 + Nano", "Alert Latency": "< 1.2s", "Sensors": "Multi-Sensor" }
    },
    {
      id: "kbc-game-csharp",
      title: "Make KBC Game using C",
      category: "software",
      tag: "C / Game Development",
      badge: "Game Application",
      subtitle: "KBC-style MCQ Trivia Game Engine with Score Points",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQu2tz8_RGmuKfmTTvFo5HZThNEzFoMUkeq6_WapHklaZQYotpoVRPR98Hh87EjwqmTIqYku28cmNQ1ZCT86WmnDHJ5lOb6Uvq2JDbkDCBZ1KWGDhBA4OApYcvTCQoJYkEBbgcp-IhHbALwyKVnjGiu-0VzAXjjBlpReStMrWpPYXcf9dIcZMrBBfq_DNLiNjD0RjkFXmdzYRJi8upkRAxKWfSPpJy69K-QvbMOSZunVXwBJYsNgA",
      summary: "An interactive trivia game developed in C featuring MCQ-based question progression and a dynamic score points calculation engine.",
      description: `A structured quiz simulation developed in C recreating the classic KBC experience with multiple-choice questions (MCQs) and score points accumulation.
      
      Features question randomization, answer validation, score computation, and user interface designed in standard C.`,
      features: [
        "Develop KBC like Question and in the Form of MCQ",
        "In this also have scores point system",
        "Dynamic question sequence with instant score updates",
        "Clean terminal/console interaction written in pure C"
      ],
      techStack: ["C", "Standard I/O", "Data Structures", "Game Logic", "Algorithms"],
      githubUrl: "https://github.com/mgMohitgehlot",
      demoType: "quiz_simulator",
      demoStats: { "Format": "MCQ", "Scoring": "Points-based", "Language": "C" }
    }
  ],

  certifications: [
    {
      id: "cert-productivity",
      title: "Personal Productivity, Time Management and Prioritization",
      category: "professional",
      issuer: "Coursera",
      date: "Aug’25",
      icon: "schedule",
      credentialId: "COURSERA-PROD-2025",
      pdfUrl: "assets/certificates/Personal Productivity, Time Management and Coursera .pdf",
      description: "Professional certification on personal productivity, goal prioritization, time management techniques, and efficient task execution.",
      skills: ["Time Management", "Prioritization", "Productivity Systems", "Problem-Solving"],
      verifyUrl: "https://coursera.org"
    },
    {
      id: "cert-attitude",
      title: "Budling Positive Attitude",
      category: "professional",
      issuer: "Tech Veda",
      date: "Aug’25",
      icon: "workspace_premium",
      credentialId: "TECHVEDA-ATTITUDE-2025",
      pdfUrl: "assets/certificates/community Development project .pdf",
      description: "Certification demonstrating positive mindset, workplace adaptability, professional ethics, and collaborative teamwork.",
      skills: ["Positive Attitude", "Collaboration", "Communication", "Professional Ethics"],
      verifyUrl: "https://techveda.org"
    },
    {
      id: "cert-cybersecurity",
      title: "Cyber Security",
      category: "security",
      issuer: "Infosys",
      date: "Sep’25",
      icon: "verified_user",
      credentialId: "INFY-SB-CYBER-2025",
      pdfUrl: "assets/certificates/Introduction to Cyber Security.pdf",
      description: "Official Course Completion Certificate awarded by Infosys for cybersecurity fundamentals, network defense, threat analysis, and protocols.",
      skills: ["Cyber Security", "Network Protocols", "Threat Analysis", "Wireshark", "Computer Networks"],
      verifyUrl: "https://infyspringboard.onwingspan.com"
    },
    {
      id: "cert-python",
      title: "Basic Python",
      category: "programming",
      issuer: "Infosys",
      date: "Nov’25",
      icon: "code",
      credentialId: "INFY-PY-2025",
      pdfUrl: "assets/certificates/Basics of Python .pdf",
      description: "Official Certification in Python programming covering data types, control structures, functions, object-oriented concepts, and algorithmic problem solving.",
      skills: ["Python", "Control Flow", "Functions", "Data Structures", "OOPS"],
      verifyUrl: "https://infyspringboard.onwingspan.com"
    },
    {
      id: "cert-c-programming",
      title: "Computer Programming",
      category: "programming",
      issuer: "NeoColab",
      date: "May’26",
      icon: "terminal",
      credentialId: "NEO-C-2026",
      pdfUrl: "assets/certificates/c neocolab .pdf",
      description: "Hands-on competency certification in computer programming covering C language algorithms, memory management, and problem-solving benchmarks.",
      skills: ["C Programming", "DSA", "Problem-Solving", "Algorithmic Logic"],
      verifyUrl: "https://neocolab.com"
    }
  ],

  education: [
    {
      institution: "Lovely Professional University",
      location: "Jalandhar, Punjab",
      degree: "Bachelor of Technology",
      specialization: "Computer Science and Engineering (AI/ML)",
      duration: "Aug’25 - Present",
      status: "Currently Studying",
      details: [
        "Specialization in Artificial Intelligence & Machine Learning (AI/ML).",
        "Focused on DSA, OOPS, Computer Networks, and dual-microcontroller IoT systems."
      ]
    },
    {
      institution: "Indigo Public Sr.Sec. School",
      location: "Jodhpur , Rajasthan",
      degree: "Intermediate",
      specialization: "Senior Secondary",
      duration: "July ’ 2022 – April ’ 2023",
      status: "Completed",
      score: "Percentage: 85 %",
      details: [
        "Strong academic performance with 85% distinction.",
        "Analytical foundation in mathematics and sciences."
      ]
    },
    {
      institution: "Indigo public Sr. Sec. School",
      location: "Jodhpur , Rajasthan",
      degree: "Matriculation",
      specialization: "PCM",
      duration: "July ’ 2024 - April ’ 2025",
      status: "Completed",
      score: "PCM; Percentage: 77%",
      details: [
        "Physics, Chemistry & Mathematics (PCM).",
        "Percentage: 77%."
      ]
    }
  ],

  cv: {
    name: "Mohit Gehlot",
    email: "mggehlot2004@gmail.com",
    phone: "+91-7878316493",
    pdfUrl: "assets/Mohit_Gehlot_CV.pdf",
    linkedin: {
      text: "Mohit Gehlot | LinkedIn",
      url: "https://www.linkedin.com/feed/"
    },
    github: {
      text: "mgMohitgehlot (Mohit Gehlot)",
      url: "https://github.com/mgMohitgehlot"
    },
    skills: {
      languages: "C, C++, Python JavaScript",
      web: "HTML, CSS",
      tools: "Wireshark, Git, GitHub, Linux",
      csFundamentals: "DSA, OOPS, Computer Networks",
      soft: "Problem-Solving, Critical Thinking, Communication, Collaboration, Time Management"
    },
    projects: [
      {
        title: "“IoT Accident Detection & Driver Safety System with GPS–GSM Alerts and Multi-Sensor Monitoring.”",
        points: [
          "Developed an IoT-based Accident Detection and Driver Safety System using Arduino UNO R4, GPS, GSM ,Ultrasonic, IR, and MQ-3 alcohol sensors.",
          "Implemented automatic accident alert functionality that sends real-time GPS location to registered mobile numbers through GSM communication",
          "Designed multi-sensor monitoring for obstacle detection, drowsiness detection, and alcohol sensing with priority based alert handling and buzzer notifications.",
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
      { name: "Personal Productivity, Time Management and Prioritization", issuer: "Coursera", date: "Aug’25" },
      { name: "Budling Positive Attitude", issuer: "Tech Veda", date: "Aug’25" },
      { name: "Cyber Security", issuer: "Infosys", date: "Sep’25" },
      { name: "Basic Python", issuer: "Infosys", date: "Nov’25" },
      { name: "Computer Programming", issuer: "NeoColab", date: "May’26" }
    ],
    education: [
      {
        institution: "Lovely Professional University",
        location: "Jalandhar, Punjab",
        degree: "Bachelor of Technology",
        field: "Computer Science and Engineering (AI/ML)",
        duration: "Aug’25 - Present"
      },
      {
        institution: "Indigo Public Sr.Sec. School",
        location: "Jodhpur , Rajasthan",
        degree: "Intermediate",
        percentage: "85 %",
        duration: "July ’ 2022 – April ’ 2023"
      },
      {
        institution: "Indigo public Sr. Sec. School",
        location: "Jodhpur , Rajasthan",
        degree: "Matriculation",
        field: "PCM",
        percentage: "77%",
        duration: "July ’ 2024 - April ’ 2025"
      }
    ]
  }
};
