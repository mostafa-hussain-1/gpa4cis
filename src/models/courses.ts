
export const courses: Record<string, { name: string; credits: number }> = {
    BSC121: {name: "Physics I", credits: 3},
    CIS160: {name: "Introduction to Computer Science", credits: 3},
    BSC122: {name: "Calculus I", credits: 3},
    HUM110: {name: "English", credits: 2},
    BSC123: {name: "Probability & Statistics", credits: 3},
    STU130: {name: "Psychology", credits: 2},


    CIS150: {name: "Structured Programming", credits: 3},
    CIS124: {name: "Electronics", credits: 4},
    BSC125: {name: "Calculus II", credits: 3},
    BSC126: {name: "Physics II", credits: 3},
    STU140: {name: "Business", credits: 2},
    STU150: {name: "Ethics", credits: 2},
    HUM119: {name: "Human Rights", credits: 2},
    

    CIS250: {name: "Object Oriented Programming", credits: 3},
    BSC221: {name: "Discrete Mathematics", credits: 3},
    CIS260: {name: "Logic Design", credits: 3},
    CIS280: {name: "Database Management Systems", credits: 3},
    CIS240: {name: "Statistical Analysis", credits: 3},
    HUM113: {name: "Report Writing", credits: 2},


    CIS220: {name: "Computer Organization & Architecture", credits: 3},
    CIS270: {name: "Data Structure", credits: 3},
    BSC225: {name: "Linear Algebra", credits: 3},
    CIS230: {name: "Operations Research", credits: 3},
    CIS243: {name: "Artificial Intelligence", credits: 3},

    // ================= Year 3 - Semester 1 (Fifth Semester) =================
    CIS353: {name: "Operating Systems", credits: 3},
    CIS365: {name: "Computer Networks", credits: 3},
    CIS290: {name: "System Analysis & Design", credits: 3},
    SCO311: {name: "Computer Graphics", credits: 3},
    INF311: {name: "Data Mining", credits: 3},
    SCO313: {name: "Numerical Computing", credits: 3},
    INF312: {name: "Statistical Inference", credits: 3},
    CSY340: {name: "Microprocessors & Interfacing", credits: 3},
    SCO321: {name: "Digital Signal Processing", credits: 3}, // في الترم السادس لـ SC (322)

    // ================= Year 3 - Semester 2 (Sixth Semester) =================
    CIS380: {name: "Software Engineering", credits: 3},
    CIS340: {name: "Analysis & Design of Algorithms", credits: 3},
    CSC330: {name: "Pattern Recognition", credits: 3},
    CSC340: {name: "Natural Language Processing", credits: 3},
    CSC360: {name: "Compiler Theory", credits: 3},
    CSC350: {name: "Concepts of Programming Languages", credits: 3},
    SCO322: {name: "Machine Learning", credits: 3},
    CSY330: {name: "High Performance Computing", credits: 3},
    INF321: {name: "Data Analytics", credits: 3},
    INF322: {name: "Digital Multimedia", credits: 3},
    INF323: {name: "Data Security", credits: 3},
    STI310: {name: "Selected Topic (1)", credits: 3},
    CSY350: {name: "Embedded System", credits: 3},
    CSY320: {name: "Data Communication", credits: 3},
    CSY360: {name: "Parallel and Distributed Architectures", credits: 3},

    // ================= Year 4 - Semester 1 (Seventh Semester) =================
    PRO401: {name: "Project (1)", credits: 3},
    SCO436: {name: "Computer Animation", credits: 3},
    CSC410: {name: "Neural Networks and Deep Learning", credits: 3},
    CSC425: {name: "Image Processing", credits: 3},
    STC310: {name: "Selected Topic (1)", credits: 3},
    STC320: {name: "Selected Topic (2)", credits: 3},
    SCO422: {name: "Computational Geometry", credits: 3},
    SCO411: {name: "Neural Networks & Deep Learning", credits: 3},
    SCO421: {name: "Computer Vision", credits: 3},
    STS310: {name: "Selected Topic (1)", credits: 3},
    STS320: {name: "Selected Topic (2)", credits: 3},
    INF411: {name: "Data Science I", credits: 3},
    INF412: {name: "Cloud Computing", credits: 3},
    INF413: {name: "Geographic Information Systems", credits: 3},
    STI320: {name: "Selected Topic (2)", credits: 3},
    STI330: {name: "Selected Topic (3)", credits: 3},
    CSY410: {name: "Computer and Network Security", credits: 3}, // في الترم الثامن لـ SC (422)
    STY310: {name: "Selected Topic (1)", credits: 3},
    STY320: {name: "Selected Topic (2)", credits: 3},

    // ================= Year 4 - Semester 2 (Eighth Semester) =================
    PRO402: {name: "Project (2)", credits: 3},
    INF423: {name: "Cyber Security", credits: 3},
    CSC310: {name: "Distributed Computing", credits: 3},
    STC330: {name: "Selected Topic (3)", credits: 3},
    STC340: {name: "Selected Topic (4)", credits: 3},
    STC350: {name: "Selected Topic (5)", credits: 3},
    SCO312: {name: "Modeling & Simulation", credits: 3},
    STS330: {name: "Selected Topic (3)", credits: 3},
    STS340: {name: "Selected Topic (4)", credits: 3},
    STS350: {name: "Selected Topic (5)", credits: 3},
    INF421: {name: "Mobile Computing", credits: 3},
    INF422: {name: "Social Media Analytics", credits: 3},
    STI340: {name: "Selected Topic (4)", credits: 3},
    STI350: {name: "Selected Topic (5)", credits: 3},
    CSY420: {name: "Real-time Systems", credits: 3},
    STY330: {name: "Selected Topic (3)", credits: 3},
    STY340: {name: "Selected Topic (4)", credits: 3},
    STY350: {name: "Selected Topic (5)", credits: 3},
} as const

export type CourseId = keyof typeof courses;

export const CURRICULUM = {
  1: {
    1: {
      GEN: ["BSC121", "CIS160", "BSC122", "HUM110", "BSC123", "STU130"],
    },
    2: {
      GEN: ["CIS150", "CIS124", "BSC125", "BSC126", "STU140", "STU150", "HUM119"],
    },
  },
  2: {
    1: {
      GEN: ["CIS250", "BSC221", "CIS260", "CIS280", "CIS240", "HUM113"],
    },
    2: {
      GEN: ["CIS220", "CIS270", "BSC225", "CIS230", "CIS243"],
    },
  },
  3: {
    1: {
      CS:   ["CIS353", "CIS365", "CIS290", "SCO311", "INF311"],
      SC:   ["CIS353", "CIS365", "CIS290", "SCO311", "SCO313"],
      IS:   ["CIS353", "CIS365", "CIS290", "INF311", "INF312"],
      CSys: ["CIS353", "CIS365", "CIS290", "SCO321", "CSY340"],
    },
    2: {
      CS:   ["CIS380", "CIS340", "CSC330", "CSC340", "CSC360", "CSC350"],
      SC:   ["CIS380", "CIS340", "SCO322", "CSC350", "SCO321", "CSY330"],
      IS:   ["CIS380", "CIS340", "INF321", "INF322", "INF323", "STI310"],
      CSys: ["CIS380", "CIS340", "CSY350", "CSY320", "CSY330", "CSY360"],
    },
  },
  4: {
    1: {
      CS:   ["SCO436", "CSC410", "CSC425", "STC310", "STC320", "PRO401"],
      SC:   ["SCO422", "SCO411", "SCO421", "STS310", "STS320", "PRO401"],
      IS:   ["INF411", "INF412", "INF413", "STI320", "STI330", "PRO401"],
      CSys: ["CSY410", "INF412", "SCO421", "STY310", "STY320", "PRO401"],
    },
    2: {
      CS:   ["INF423", "CSC310", "STC330", "STC340", "STC350", "PRO402"],
      SC:   ["CSY410", "SCO312", "STS330", "STS340", "STS350", "PRO402"],
      IS:   ["INF421", "INF422", "INF423", "STI340", "STI350", "PRO402"],
      CSys: ["CSY420", "INF421", "STY330", "STY340", "STY350", "PRO402"],
    },
  },
} as const satisfies Record<number, Record<number, Record<string, readonly CourseId[]>>>;
