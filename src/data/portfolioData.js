/* ═══════════════════════════════════════════════════════
   portfolioData.js  —  UPDATE THIS FILE TO CHANGE CONTENT
   ═══════════════════════════════════════════════════════ */

export const personal = {
  name:  'Kananelo Chabeli',
  title: 'Electrical & Computer Engineer',
  taglines: [
    'Cybersecurity Specialist',
    'Machine Learning Engineer',
    '6G / 5G Networks Researcher',
    'Embedded Systems Developer',
    'Radar Signal Processing',
  ],
  bio: [
    'I am a passionate, results-driven engineer specializing in the intersection of advanced technologies and robust security solutions. With a strong foundation in Electrical and Computer Engineering from UCT, I design cutting-edge systems that address real-world challenges.',
    'My interests span securing industrial automation and control systems, integrating machine learning for intelligent decision-making, and driving innovation in cyber-physical systems and next-generation wireless networks (5G/6G).',
    'Dedicated to creating impactful solutions through the fusion of advanced electronics, intelligent algorithms, and secure communication protocols — whether developing hardware or crafting innovative software.',
  ],
  contact: {
    email:    'kchabeli688@gmail.com',
    phone:    ['+266 62834156', '+27 792406728'],
    whatsapp: '+27792406728',
    location: 'Cape Town, ZA / Maseru, LS',
    status:   'Open to Opportunities',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/kananelo-chabeli-a5446a246/',
    github:   'https://github.com/Kananelo688',
    twitter:  'https://x.com/kchabeli688',
    facebook: 'https://www.facebook.com/kaylahbooh.malco',
  },
  cv: '/site-files/Kananelo_Chabeli_CV.pdf',
}

export const stats = [
  { num: '5+',  label: 'Major Projects' },
  { num: '4',   label: 'Years at UCT' },
  { num: '12+', label: 'Technologies' },
  { num: '3',   label: 'Research Works' },
]

export const visions = [
  {
    icon: '🔐',
    title: 'Secure & Resilient Technology',
    description:
      'Envisioning a future where critical systems are safeguarded through innovative security measures — building defenses that anticipate tomorrow\'s threats and protect Africa\'s growing digital infrastructure.',
  },
  {
    icon: '📡',
    title: 'Next-Gen Wireless Networks',
    description:
      'Aspiring to redefine connectivity with 5G/6G technologies — bridging the digital divide across Africa and beyond through integrated terrestrial and non-terrestrial network solutions.',
  },
  {
    icon: '🤖',
    title: 'AI-Driven Decision Making',
    description:
      'Leveraging intelligent algorithms to revolutionize how systems operate and adapt to complex real-world challenges — positioning Africa as a hub for AI-powered engineering innovation.',
  },
]

export const missions = [
  {
    icon: '🛡️',
    title: 'Security in Industrial Automation',
    description: 'Securing critical infrastructures through advanced ICS/SCADA protection and robust cybersecurity frameworks.',
  },
  {
    icon: '⚡',
    title: 'Cyber-Physical Systems Innovation',
    description: 'Advancing integration of cutting-edge wireless networks and intelligent embedded systems for industry 4.0.',
  },
  {
    icon: '🧠',
    title: 'AI & ML System Optimization',
    description: 'Leveraging AI-driven models to enhance decision-making and optimize network and system performance.',
  },
  {
    icon: '🔬',
    title: 'Advanced Embedded Systems',
    description: 'Specializing in high-performance electronic circuit design and embedded systems for real-world applications.',
  },
]

export const experiences = [
  {
    id: 1,
    role:     'Research Assistant — Radar Systems',
    org:      'University of Cape Town',
    location: 'Cape Town, South Africa',
    period:   '2024',
    type:     'Research',
    description:
      'Collaborated with Dr. Yunus Abdul Gaffar (UCT Senior Lecturer) on development and testing of vehicle speed measurement radar systems, focusing on low-cost IPM365 and high-performance uRAD RADAR Systems.',
    contributions: [
      'Developed signal processing algorithms for accurate vehicle speed estimation using CW Radar',
      'Conducted rigorous experiments to validate RADAR system performance across multiple environments',
      'Implemented FFT-based Doppler signal analysis for real-time speed extraction',
      'Documented experimental methodologies and results for academic publication',
    ],
    tags: ['Radar Systems', 'Signal Processing', 'MATLAB', 'Python', 'FFT'],
  },
  {
    id: 2,
    role:     'Teaching Assistant & Tutor',
    org:      'University of Cape Town',
    location: 'Cape Town, South Africa',
    period:   '2023 – 2024',
    type:     'Teaching',
    description:
      'Developed and delivered lab sessions, mentoring undergraduate students in practical engineering projects across Electronics, Mathematics, and Embedded Systems.',
    contributions: [
      'Designed and delivered engaging lab sessions for 100+ undergraduate students',
      'Mentored students through complex electronics and embedded systems design projects',
      'Provided targeted tutoring in Mathematics, Circuit Theory, and Signal Processing',
      'Coordinated multi-presenter sessions and facilitated project demonstrations',
    ],
    tags: ['Electronics', 'Embedded Systems', 'Mathematics', 'Mentoring', 'Pedagogy'],
  },
  {
    id: 3,
    role:     'Electrical Engineering Intern',
    org:      'ElectroRefrigeration Pty (Ltd)',
    location: 'Maseru, Lesotho',
    period:   '2022',
    type:     'Industry',
    description:
      'Contributed to the design, installation, and maintenance of advanced commercial cooling systems. Collaborated with senior engineers on industrial automation and control system projects.',
    contributions: [
      'Assisted in design and installation of commercial refrigeration and cooling systems',
      'Collaborated on maintenance and troubleshooting of industrial electrical systems',
      'Gained hands-on experience with industrial automation and PLC control systems',
      'Contributed to technical documentation and system acceptance testing',
    ],
    tags: ['Industrial Automation', 'PLC', 'Electrical Systems', 'Control Systems'],
  },
  {
    id: 4,
    role:     'Vacation Work Student — Control & Instrumentation Lab',
    org:      'University of Cape Town',
    location: 'Cape Town, South Africa',
    period:   '2021',
    type:     'Research',
    description:
      'Worked on a helicopter control system project within UCT\'s Control and Instrumentation Laboratory, gaining exposure to real-time control systems and PID design.',
    contributions: [
      'Contributed to helicopter control system design and hardware-in-the-loop testing',
      'Gained exposure to PID controller tuning and real-time control systems',
      'Assisted with precision calibration of lab instrumentation and sensors',
    ],
    tags: ['Control Systems', 'PID', 'MATLAB', 'Lab Instrumentation', 'Simulink'],
  },
]

export const education = [
  {
    id: 1,
    degree:      'BSc (Hons) Electrical & Computer Engineering',
    institution: 'University of Cape Town (UCT)',
    location:    'Cape Town, South Africa',
    period:      '2021 – 2024',
    description:
      'Specialized in cybersecurity, machine learning, embedded systems, and next-generation wireless networks (5G/6G). Final year research focused on predictive call admission control for integrated terrestrial and non-terrestrial 6G networks.',
    highlights: [
      'Final Year Research: Predictive Call Admission Control & Bandwidth Allocation for 6G Networks',
      'DSP Project: Adaptive Channel Equalization for Digital Communications',
      'FPGA Project: High-performance embedded systems design',
      'Africa\'s top-ranked engineering institution (QS World Rankings)',
    ],
    badge:       'UCT',
    transcript:  '/site-files/Academic_Transcript_UCT.pdf',
  },
  {
    id: 2,
    degree:      'Pre-University Science Foundation',
    institution: 'National University of Lesotho (NUL)',
    location:    'Roma, Lesotho',
    period:      '2019 – 2020',
    description:
      'Completed foundation studies in engineering sciences, mathematics, and physics — building the analytical and quantitative skills that underpin my engineering career.',
    highlights: [
      'Strong foundation in Advanced Mathematics and Physics',
      'Developed rigorous analytical problem-solving skills',
      'Prepared for competitive admission into UCT Engineering',
    ],
    badge:      'NUL',
    transcript: '/site-files/NUL_Trancsript.pdf',
  },
]

export const skills = {
  languages: [
    { name: 'Python',          level: 90 },
    { name: 'C / C++',         level: 85 },
    { name: 'MATLAB',          level: 85 },
    { name: 'Verilog / VHDL',  level: 75 },
    { name: 'Java',            level: 70 },
    { name: 'JavaScript',      level: 58 },
  ],
  technical: [
    {
      category: 'Network Engineering & Security',
      items: [
        'Network Modeling & Simulation',
        'Joint Radio Resource Management (JRRM)',
        'QoS Metrics — CBP, SHP, Bandwidth Utilization',
        '5G / 6G Network Architecture',
        'ICS / SCADA Cybersecurity',
        'Wireless Protocol Design',
      ],
    },
    {
      category: 'Embedded Systems & Hardware',
      items: [
        'Electronic Circuit Design',
        'FPGA Programming (Verilog / VHDL)',
        'CW Radar System Development',
        'Microcontroller Programming',
        'IoT Systems Design & Integration',
        'PCB Design Concepts',
      ],
    },
    {
      category: 'AI & Machine Learning',
      items: [
        'Supervised & Unsupervised Learning',
        'Reinforcement Learning Algorithms',
        'Neural Networks & Deep Learning',
        'Data Processing & Feature Engineering',
        'TensorFlow / Keras / scikit-learn',
        'Pandas / NumPy',
      ],
    },
    {
      category: 'Software & DevOps',
      items: [
        'Object-Oriented Programming',
        'Algorithm Design & Complexity Analysis',
        'Version Control — Git / GitHub',
        'Containerization — Docker',
        'Linux / Ubuntu Systems',
        'Technical Documentation',
      ],
    },
  ],
  tools: [
    'Python', 'C/C++', 'MATLAB', 'Verilog', 'Java', 'JavaScript',
    'TensorFlow', 'Jupyter', 'scikit-learn', 'Docker', 'Git',
    'Ubuntu', 'SolidWorks', 'Simulink', 'NumPy', 'Pandas',
  ],
  soft: [
    { name: 'Problem Solving',     desc: 'Innovative thinker with strong analytical and debugging skills across hardware and software domains.' },
    { name: 'Adaptability',        desc: 'Comfortable operating across disciplines — from embedded C to ML pipelines to network simulation.' },
    { name: 'Collaboration',       desc: 'Experienced in interdisciplinary academic and industry projects with diverse teams.' },
    { name: 'Communication',       desc: 'Skilled at translating complex engineering concepts for both technical and non-technical audiences.' },
    { name: 'Teaching & Mentoring',desc: 'Proven ability to guide students from foundational concepts to applied engineering projects.' },
  ],
}

export const projects = [
  {
    id: 1,
    title:       'Vehicle Speed Estimation Using Continuous Wave Radar',
    role:        'Research Assistant',
    supervisor:  'Dr. Yunus Abdul Gaffar',
    category:    'Radar & Signal Processing',
    description:
      'Developed a system for vehicle speed estimation using Continuous Wave (CW) Radar. The project encompassed signal acquisition, Doppler processing, and speed extraction algorithms for both the low-cost IPM365 and high-performance uRAD systems. Work involved extensive field testing, statistical validation, and performance benchmarking across different traffic environments.',
    tags:       ['Radar', 'Signal Processing', 'Python', 'MATLAB', 'Doppler', 'FFT'],
    status:     'Completed',
    report:     '/site-files/DSP_Project.pdf',
  },
  {
    id: 2,
    title:       'Predictive Admission Control & Bandwidth Allocation for 6G Networks',
    role:        'Principal Researcher',
    supervisor:  'A/Prof Olabisi Falowo',
    category:    '6G Networks & ML',
    description:
      'Designed a predictive call admission control (CAC) and bandwidth allocation scheme for integrated terrestrial and non-terrestrial 6G networks. Leveraged AI-driven reinforcement learning models to minimize Call Blocking Probability (CBP) and Satellite Handoff Probability (SHP) while maximizing bandwidth utilization across heterogeneous network nodes.',
    tags:       ['6G Networks', 'Reinforcement Learning', 'Python', 'Network Optimization', 'CAC'],
    status:     'Completed',
    report:     '/site-files/EEE4022S_Research.pdf',
  },
  {
    id: 3,
    title:       'RAT Selection Algorithm in Heterogeneous Wireless Networks',
    role:        'Principal Researcher',
    supervisor:  'Course Project',
    category:    'Wireless Networks',
    description:
      'Developed a Radio Access Technology (RAT) selection algorithm for heterogeneous wireless networks. The algorithm optimizes handoff decisions across multiple network types (LTE, Wi-Fi, satellite) using multi-criteria decision-making to improve QoS and resource utilization. Implemented and simulated in MATLAB.',
    tags:       ['Wireless Networks', 'Algorithm Design', 'MATLAB', 'QoS', 'MCDM'],
    status:     'Completed',
    report:     null,
  },
  {
    id: 4,
    title:       'IoT Weight Scale for Ornithology Research',
    role:        'Embedded Systems Developer',
    supervisor:  'Course Project',
    category:    'IoT & Embedded Systems',
    description:
      'Designed and implemented an IoT-enabled weight scale for automated bird weight measurement in ornithology research. The system integrated load cell sensors, a microcontroller, wireless BLE data transmission, and cloud data logging — enabling non-invasive, automated wildlife data collection in field conditions.',
    tags:       ['IoT', 'Embedded C', 'BLE', 'Sensors', 'Arduino', 'Cloud'],
    status:     'Completed',
    report:     null,
  },
  {
    id: 5,
    title:       'Adaptive Channel Equalization for Digital Communication Systems',
    role:        'DSP Engineer',
    supervisor:  'Course Project',
    category:    'Digital Communications',
    description:
      'Designed and implemented a channel equalization system using adaptive filtering algorithms (LMS and RLS) to mitigate intersymbol interference (ISI) in digital communication channels. Evaluated performance across AWGN and Rayleigh fading channel models, comparing convergence rates and BER.',
    tags:       ['DSP', 'MATLAB', 'LMS', 'RLS', 'Adaptive Filters', 'ISI'],
    status:     'Completed',
    report:     '/site-files/EEE4120F_Project.pdf',
  },
]
