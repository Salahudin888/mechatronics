export type CourseDetailValue = string | string[];

export type CourseDetail = {
  detailCode?: string;
  detailTitle?: string;
  creditHours?: string;
  contactHours?: string;
  [key: string]: CourseDetailValue | undefined;
};

export type CurriculumCourse = {
  year: number;
  semester: number;
  code: string;
  title: string;
  lecture: string;
  tutorial: string;
  lab: string;
  hours: string;
  credit: string;
  ects: string;
  prerequisite: string;
  category: string;
  slug: string;
  detail?: CourseDetail;
};

export const curriculumCourses: CurriculumCourse[] = [
  {
    "year": 1,
    "semester": 1,
    "code": "Math 1011",
    "title": "Mathematics for Natural Sciences",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "3",
    "ects": "5",
    "prerequisite": "",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "math-1011-mathematics-for-natural-sciences"
  },
  {
    "year": 1,
    "semester": 1,
    "code": "Psch 1011",
    "title": "General Psychology",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "3",
    "ects": "5",
    "prerequisite": "",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "psch-1011-general-psychology"
  },
  {
    "year": 1,
    "semester": 1,
    "code": "Phys 1011",
    "title": "General Physics",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "3",
    "ects": "4",
    "prerequisite": "",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "phys-1011-general-physics"
  },
  {
    "year": 1,
    "semester": 1,
    "code": "SpSc 1011",
    "title": "Physical Fitness",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "P/F",
    "ects": "",
    "prerequisite": "",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "spsc-1011-physical-fitness"
  },
  {
    "year": 1,
    "semester": 1,
    "code": "GeSc 1011",
    "title": "Geography of Ethiopia and The Horn",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "3",
    "ects": "5",
    "prerequisite": "",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "gesc-1011-geography-of-ethiopia-and-the-horn"
  },
  {
    "year": 1,
    "semester": 1,
    "code": "FLEn 1011",
    "title": "Communicative English language Skills",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "3",
    "ects": "5",
    "prerequisite": "",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "flen-1011-communicative-english-language-skills"
  },
  {
    "year": 1,
    "semester": 1,
    "code": "LoCT",
    "title": "Critical Thinking",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "3",
    "ects": "4",
    "prerequisite": "",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "loct-critical-thinking"
  },
  {
    "year": 1,
    "semester": 2,
    "code": "FLEn 1012",
    "title": "Communicative English Language Skills II",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "3",
    "ects": "5",
    "prerequisite": "",
    "category": "",
    "slug": "flen-1012-communicative-english-language-skills-ii"
  },
  {
    "year": 1,
    "semester": 2,
    "code": "Anth 1012",
    "title": "Social Anthropology",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "2",
    "ects": "3",
    "prerequisite": "",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "anth-1012-social-anthropology"
  },
  {
    "year": 1,
    "semester": 2,
    "code": "Math 1041",
    "title": "Applied Mathematics",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "3",
    "ects": "6",
    "prerequisite": "",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "math-1041-applied-mathematics"
  },
  {
    "year": 1,
    "semester": 2,
    "code": "Hist 1012",
    "title": "History of Ethiopia and the Horn",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "3",
    "ects": "5",
    "prerequisite": "",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "hist-1012-history-of-ethiopia-and-the-horn"
  },
  {
    "year": 1,
    "semester": 2,
    "code": "EmTe 1012",
    "title": "Introduction to Emerging Technologies",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "3",
    "ects": "5",
    "prerequisite": "",
    "category": "Mechatronics",
    "slug": "emte-1012-introduction-to-emerging-technologies"
  },
  {
    "year": 1,
    "semester": 2,
    "code": "Ecob-1011",
    "title": "Economics",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "2",
    "ects": "3",
    "prerequisite": "",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "ecob-1011-economics"
  },
  {
    "year": 1,
    "semester": 2,
    "code": "EcEng 1052",
    "title": "Computer programming",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "3",
    "ects": "5",
    "prerequisite": "",
    "category": "Intelligent Computer Software",
    "slug": "eceng-1052-computer-programming",
    "detail": {
      "detailCode": "EcEg 1052",
      "detailTitle": "Computer Programming",
      "Course Objectives": "Upon completion of this course, students will be able to: Apply number systems (binary, octal, hexadecimal) and basic digital logic in computing. Explain computer hardware, software, OS concepts, and file management operations. Implement structured programs using Python to solve engineering and scientific problems. Apply C++ programming fundamentals including variables, control structures, functions, arrays, and pointers. Design algorithms and flowcharts to solve practical problems. Develop clear, well-documented code using standard conventions. Test, debug, and validate programs using IDEs. Integrate programming skills into small engineering computation and data processing tasks.",
      "Course Description": "This introductory programming course equips first-year engineering students with foundational skills in Python and C++. It covers number systems, computer fundamentals, basic OS operations, algorithmic thinking, data types, control structures, functions, arrays, strings, and file handling. Python is used to develop problem-solving and computational thinking skills, while C++ introduces structured and procedural programming concepts. The course emphasizes hands-on laboratory practice, frequent coding exercises, and small programming tasks to build confidence and competence.",
      "Course Outline": "Introduction to Computers Number systems and binary arithmetic; Digital logic basics (AND, OR, NOT, simple Boolean expressions); Historical evolution of computers; Hardware components (CPU, memory, storage, I/O devices); System and application software; File handling: create, copy, move, delete, rename; OS basics: Windows & Linux terminal commands Programming Fundamentals & Algorithmic Thinking Program structure and development steps; Algorithms and flowcharts; Problem-solving strategies; Pseudocode techniques Programming with Python Syntax, variables, data types; Input/output operations; Decision structures (if/elif/else); Loops (for, while); Functions and modular programming; Lists, dictionaries, strings; File I/O basics; Debugging and error handling Programming with C++ C++ syntax and program structure; Variables, operators, data types; Control statements and loops; Functions and parameter passing; Arrays and strings; Introduction to pointers; Basic file handling; Intro to simple object-oriented concepts (optional/overview only) Practical Coding Tasks & Mini-Project Mathematical computations; Engineering-related problems (e.g., conversions, simple simulations); Data processing tasks; Final mini-project combining Python and/or C++",
      "Pre-requisites": "No",
      "Co-Requisite": "",
      "Textbook": [],
      "References": [
        "Cohoon, J.P. and Davidson, J.W, C++ Program Design: an Introduction to Programming and Object-Oriented Design, 2nd ed., 1999 Friedman and Koffman, Problem Solving, Abstraction, and Design Using C++ Python documentation - python.org C++ reference - cplusplus.com http://ditigallibrary.tech.aau.edu.et (the cplusplus.com Tutorials)// https://cplusplus.com/doc/tutorial/"
      ],
      "Teaching Methods": "Lectures supported with live coding demos Weekly hands-on programming labs (Python & C++) Frequent exercises, assignments, and coding challenges Mini projects and practical problem-solving sessions",
      "Laboratory Exercises": "Python basics and problem solving; C++ variables, loops, arrays; Algorithms implementation practice; File handling exercises; Debugging sessions; Small application development tasks",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Assignments – 10% Mid-Semester Exam – 25% Laboratory Work – 20% Mini Project – 15% Final Exam – 30%",
      "Hours per-semester": "80 Hours"
    }
  },
  {
    "year": 2,
    "semester": 1,
    "code": "EnEd 1012",
    "title": "Inclusive Education",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "2",
    "ects": "4",
    "prerequisite": "None",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "ened-1012-inclusive-education"
  },
  {
    "year": 2,
    "semester": 1,
    "code": "Math 1052",
    "title": "Applied Mathematics II",
    "lecture": "3",
    "tutorial": "3",
    "lab": "0",
    "hours": "6",
    "credit": "4",
    "ects": "6",
    "prerequisite": "Applied Math",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "math-1052-applied-mathematics-ii",
    "detail": {
      "detailCode": "Math 1052",
      "detailTitle": "Applied Mathematics II",
      "Course Description": "This course covers sequences, series, power series, differential and integrals calculus of functions of several variables and their applications.",
      "Pre-requisites": "Math 1041 - Applied Mathematics",
      "Co-Requisite": "",
      "Textbook": [
        "Robert Ellis and Denny Gulick, Calculus with analytic geometry, 6th ed, Harcourt Brace Jovanovich, Publishers, 5th ed,1993."
      ],
      "References": [
        "James Stewart, Calculus, Early Transcendental, 6th ed., Thomson Brooks/Cole, publishers.,2008 Thomas, Calculus,11th ed. Howard Anton, Calculus, A New Horizon, 6th ed., John Wiley & Sons, INC. Begashaw Moltot, A hand Book of Applied Mathematics II, 2006 E.C. R. T. Smith and R. B. Minton, Calculus concepts and connections, McGram-Hill book company, 2006 E. J. Purcell and D. Varberg, Calculus With Analytic Geometry, Prentice-Hall INC., 1987 Adams, Calculus: A complete course, 5th ed, Addison Wesley, 2003"
      ],
      "Teaching Methods": "",
      "Evaluation": "Assignment 1 (chapter 1&2) 10% Assignment 2 ( chapter 3 &4) 10% Test 1(Sequence & series) 15% Test 2(power series & limit & continuty) 15% Final Exam 50% Total 100%",
      "Hours per-semester": ""
    }
  },
  {
    "year": 2,
    "semester": 1,
    "code": "Stat 2031",
    "title": "Probability and Statistics",
    "lecture": "1",
    "tutorial": "3",
    "lab": "0",
    "hours": "3",
    "credit": "2",
    "ects": "4",
    "prerequisite": "None",
    "category": "General Sciences and Basic Engineering Skill",
    "slug": "stat-2031-probability-and-statistics",
    "detail": {
      "detailCode": "Stat 2031",
      "detailTitle": "Probability and Statistics",
      "Course Objectives": "",
      "Course Description": "Basic concepts of probability, Mathematical rules of probability, Probability distributions: Binomial, Gaussian and Poisson distributions. Statistical data analysis and graphical representation: Mean median, variance and standard deviation. Sampling theory, Central limit theorem, Statistical estimation, Confidence interval estimation, Regression analysis,",
      "Course Outline": "",
      "Pre-requisites": "",
      "Co-Requisite": "",
      "Textbook": [],
      "References": [],
      "Teaching Methods": "Lectures supported by tutorials; Assignments; and Demonstration of machine elements.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours 100% attendance during practical work sessions, except for some unprecedented mishaps",
      "Evaluation": "Continuous Evaluation systems 50% Final exam 50%",
      "Hours per-semester": "80"
    }
  },
  {
    "year": 2,
    "semester": 1,
    "code": "MEng 2031",
    "title": "Engineering drawing",
    "lecture": "2",
    "tutorial": "3",
    "lab": "0",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "None",
    "category": "Mechanics",
    "slug": "meng-2031-engineering-drawing",
    "detail": {
      "detailCode": "MEng 2031",
      "detailTitle": "Engineering Drawing",
      "Course Objectives": "At the end of the course, students will be able to: Apply projection techniques to engineering problems. Sketch multi-view drawings from pictorial representations. Construct pictorial drawings from multi-view sketches. Develop auxiliary and sectional views. Determine intersection lines and surface developments of engineering geometries.",
      "Course Description": "Covers theory of projections, multi-view and pictorial drawings, auxiliary and sectional views, intersections, and surface development.",
      "Course Outline": "1. Introduction: History of technical drawing and objective of the course 2. Theory of Projections: Types and classifications of projections 3. Multi – View Drawings: Systems of projection; Choice of views, laying out of views; Projection of lines, planar and non-planar lines; Tangent surfaces; Fillets; Rounds; Run-outs. 4. Pictorial Drawings: Comparison between multi-view and pictorial drawings; Axonometric; Oblique and central projections; Isometric and oblique drawings. 5. Auxiliary Views: Primary and secondary auxiliary views; Complete and partial auxiliary views 6. Sectional Views: Making sectional drawings; Types of sections; Conventional representations; Sectional auxiliary views; Sections in pictorial drawings 7. Intersection and Development: Line of intersection between two prisms, two cylinders, a cone and a cylinder, a cone and a prism; Development of prisms, cylinders, cones, a combination of the aforementioned objects.",
      "Pre-requisites": "No pre-requisite",
      "Textbook": [
        "Engineering Drawing and Graphic Technology, by French"
      ],
      "References": [
        "Luzader, Engineering Drawing Spencer, Technical Drawing Vaishwanar R.S, Engineering Drawing and Graphics Voland G.S., Modern Engineering Graphics and Design"
      ],
      "Teaching Methods": "Guided exercises, case studies, and demonstrations Project-oriented learning and problem-based learning Assignments and continuous feedback Lectures supported by class work, and Assignments",
      "Laboratory Exercises": "There is no laboratory exercise for this course.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during practical work sessions, except for some unprecedented mishaps.",
      "Evaluation": "Continuous Assessment: 60% Assignments & exercises: 20% practical work: 20% Mini-project: 20% Final Exam: 40%",
      "Hours per-semester": "80 Hrs"
    }
  },
  {
    "year": 2,
    "semester": 1,
    "code": "EcEng 2041",
    "title": "Basic Electricity & Electronics",
    "lecture": "2",
    "tutorial": "1",
    "lab": "2",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "None",
    "category": "Electronics",
    "slug": "eceng-2041-basic-electricity-electronics",
    "detail": {
      "detailCode": "EcEng 2041",
      "detailTitle": "Basic Electricity & Electronics",
      "Course Objectives": "This course aims to: Understand the fundamental concepts of electrical quantities, DC/AC circuits, magnetic circuits, and circuit laws. Analyze simple DC and AC circuits using mesh, nodal, and phasor methods. Explain the principles and characteristics of essential electronic devices including diodes and transistors. Understand basic electronic circuits such as rectifiers, filters, voltage regulators, and amplifiers. Apply foundational electrical and electronic principles in laboratory experiments and technical problem-solving.",
      "Course Description": "This course introduces core concepts of electrical engineering; DC circuit analysis, AC fundamentals, magnetic circuits, and three-phase systems. It further explores the evolution of electronics and the operation of key semiconductor devices. Students gain practical understanding through laboratory experiments on circuit laws, rectification, transistor characteristics, and basic amplifier systems. The course lays the foundation for advanced courses in electronics, instrumentation, and mechatronics.",
      "Pre-requisites": "None",
      "Co-Requisite": "",
      "Textbook": [
        "D P Kothari and I J Nagrath, “Basic Electrical Engineering”, Tata McGraw Hill,201",
        "D C Kulshreshtha, “Basic Electrical Engineering”, Tata McGraw Hill,201",
        "ChinmoySaha, Arindham Halder and Debarati Ganguly, Basic Electronics - Principles and Applications, Cambridge University Press,201",
        "M.S.Sukhija and T.K.Nagsarkar, Basic Electrical and Electronics Engineering, Oxford University Press, 2012."
      ],
      "Teaching Methods": "Lectures supported by tutorials Structured laboratory exercises Assignments and problem-solving sessions",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; 100% attendance during practical work sessions, except for some unprecedented",
      "Evaluation": "Continuous Evaluation systems 50% Final Exam 50%",
      "Hours per-semester": ""
    }
  },
  {
    "year": 2,
    "semester": 1,
    "code": "CEng 2033",
    "title": "Engineering Mechanics I- Statics",
    "lecture": "2",
    "tutorial": "3",
    "lab": "0",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Applied Math 1",
    "category": "Mechanics",
    "slug": "ceng-2033-engineering-mechanics-i-statics"
  },
  {
    "year": 2,
    "semester": 1,
    "code": "GlTr 1012",
    "title": "Global Trends",
    "lecture": "",
    "tutorial": "",
    "lab": "",
    "hours": "",
    "credit": "2",
    "ects": "4",
    "prerequisite": "None",
    "category": "",
    "slug": "gltr-1012-global-trends"
  },
  {
    "year": 2,
    "semester": 2,
    "code": "McEng2022",
    "title": "Object oriented programming with python",
    "lecture": "2",
    "tutorial": "0",
    "lab": "3",
    "hours": "3",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Computer programming",
    "category": "Intelligent Computer Software",
    "slug": "mceng2022-object-oriented-programming-with-python",
    "detail": {
      "detailCode": "McEng 2022",
      "detailTitle": "Object oriented programming with python",
      "Course Objectives": "Students will be able to To write, test, and debug simple Python programs. To implement Python programs with conditionals and loops. Use functions for structuring Python programs. Represent compound data using Python lists, tuples, and dictionaries. Read and write data from/to files in Python.",
      "Course Description": "Review Python semantics and syntax, as well as ways to write functions. Operating with strings and files. Understand Python's Lists, Dictionaries, and Regular Expressions. Use Python to implement Object Oriented Programming ideas.",
      "Course Outline": "UNIT I THEORY COMPONENT CONTENTS & BASICS OF PYTHON PROGRAMMING: Introduction-Python Interpreter-Interactive and script mode - Values and types, operators, expressions, statements, precedence of operators, Multiple assignments, comments. UNIT II CONTROL STATEMENTS AND FUNCTIONS IN PYTHON: Conditional (if), alternative (if-else), chained conditional (if-elif-else)-Iteration-while, for, break, continue, pass – Functions - Introduction, inbuilt functions, user defined functions, passing parameters, return values, recursion, Lambda functions. UNIT III DATA STRUCTURES: STRINGS, LISTS and SETS: Strings-String slices, immutability, string methods and operations -Lists-creating lists, list operations, list methods, mutability, aliasing, cloning lists, list and strings, list and functions-list processing-list comprehension, searching and sorting, Sets-creating sets, set operations. UNIT IV DATA STRUCTURES: TUPLES, DICTIONARIES: Tuples-Tuple assignment, Operations on Tuples, lists and tuples, Tuple as return value- Dictionaries- operations and methods, Nested Dictionaries. UNIT V FILES, MODULES, PACKAGES: Files and Exception-Text files, reading and writing files, format Operator-Modules-Python Modules- Creating own Python Modules-packages, Introduction to exception handling.",
      "Pre-requisites": "EcEg 1052 - Computer programming",
      "Co-Requisite": "",
      "References": [
        "Ashok Namdev Kamthane, Amit Ashok Kamthane, “Programming and Problem Solving with Python”, Mc-Graw Hill Education,201",
        "Allen B. Downey, “Think Python: How to Think Like a Computer Scientist”, Second edition, Updated for Python 3, Shroff / O’Reilly Publishers,201",
        "Robert Sedgewick, Kevin Wayne, Robert Dondero, “Introduction to Programming in Python: An Inter-disciplinary Approach”, Pearson India Education Services Pvt. Ltd.,201",
        "Timothy A. Budd,” Exploring Python”, Mc-Graw Hill Education (India) Private Ltd.,201",
        "Kenneth A. Lambert, “Fundamentals of Python: First Programs”, CENGAGE Learning,201",
        "Charles Dierbach, “Introduction to Computer Science using Python: A Computational Problem-Solving Focus”, Wiley India Edition, 2013."
      ],
      "Teaching Methods": "Lectures supported by assignments, and Laboratory exercises.",
      "Laboratory Exercises": "Practice in Computer Center every week on each topics/subunits.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Assignments 5%, Mid-semester Examination 30%, Project 15%, and Final Examination 50%.",
      "Hours per-semester": ""
    }
  },
  {
    "year": 2,
    "semester": 2,
    "code": "MEng 2032",
    "title": "Engineering Mechanics II- Dynamics",
    "lecture": "2",
    "tutorial": "3",
    "lab": "0",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Engineering Mechanics I & Applied Mathematics I, II",
    "category": "Mechanics",
    "slug": "meng-2032-engineering-mechanics-ii-dynamics",
    "detail": {
      "detailCode": "MEng 2032",
      "detailTitle": "Engineering Mechanics II, Dynamics",
      "Course Objectives": "The course enables students to: Understand and apply basic principles that govern the motion of objects. Develop appropriate mathematical models that represent physical systems. Select appropriate coordinate systems for physical systems and analyze motion variables such as position, velocity, and acceleration. Derive equations of motion that relate forces acting on systems and the resulting motion.",
      "Course Description": "Basic equations of motion; Kinematics of particles and rigid bodies; Kinetics of particles and rigid bodies",
      "Course Outline": "Introduction: Basic concepts; equations of motion; Gravitation Kinematics of particles: rectangular motion; plane curvilinear motion; coordinate systems; relative motion; constrained motion Kinetics of Particles: Newton’s second law; Work Energy equation; Impulse and Momentum; Impact Kinematics of rigid bodies: Fixed axis rotation; Absolute motion; relative motion. Kinetics of rigid bodies: General equations of motion; Work Energy method; Impulse and Momentum",
      "Pre-requisite": "CEng 2033-Engineering Mechanics I (Statics); Math 1041 - Applied Mathematics I",
      "Co-Requisite": "",
      "Textbook": [
        "Meriam J.L. and Kraige L.G., Engineering Mechanics"
      ],
      "References": [
        "Hibbler R. C., Engineering Mechanics Beer P., Mechanics for Engineers Best C. L., Analytical Mechanics for Engineers"
      ],
      "Teaching Methods": "Lectures supported by tutorials, and Assignments.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during practical work sessions, except for some unprecedented mishaps.",
      "Evaluation": "Continuous Evaluation systems 50% Final exam 50%",
      "Hours per-semester": "80"
    }
  },
  {
    "year": 2,
    "semester": 2,
    "code": "Math 2012",
    "title": "Applied Mathematics III",
    "lecture": "3",
    "tutorial": "3",
    "lab": "0",
    "hours": "6",
    "credit": "4",
    "ects": "6",
    "prerequisite": "Applied Mathematics II",
    "category": "",
    "slug": "math-2012-applied-mathematics-iii",
    "detail": {
      "detailCode": "Math 1071",
      "detailTitle": "Applied Mathematics III",
      "Course Description": "Sequences and series; Elementary Functions of Complex Variables; Ordinary Differential Equations; Vector – valued functions; Differential Calculus of Functions of Several Variables; Multiple Integrals",
      "Pre-requisites": "Math 1052 - Applied Mathematics II",
      "Co-Requisite": "",
      "Textbook": [
        "Erwin Kreyzing, Advanced Engineering Mathematics"
      ],
      "References": [
        "Advanced Engineering Mathematics, Alen Jeffery Advanced Engineering Mathematics, MichealD.Greenberg Complex Variable and Applications, R.V.Churchill Calculus with Analytic Geometry, R.Ellis."
      ],
      "Teaching Methods": "",
      "Evaluation": "Test/Quiz 30% Assignment 20% Final Examination 50%",
      "Hours per-semester": ""
    }
  },
  {
    "year": 2,
    "semester": 2,
    "code": "McEng 2034",
    "title": "Smart and Functional Material",
    "lecture": "2",
    "tutorial": "3",
    "lab": "0",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "None",
    "category": "",
    "slug": "mceng-2034-smart-and-functional-material",
    "detail": {
      "detailCode": "McEng 2034",
      "detailTitle": "Smart and Functional Materials",
      "Course Objectives": "By the end of the course, students will be able to: Explain the principles and properties of smart and functional materials relevant to mechatronics. Analyze how smart materials respond to external stimuli (thermal, mechanical, electrical, magnetic, optical). Characterize and model smart material behavior using laboratory instruments and simulation tools. Integrate smart materials into sensors, actuators, and adaptive mechatronic systems. Apply microfabrication and packaging techniques for smart material-based devices. Explore advanced applications including robotics, soft actuators, biomedical devices, and Industry 4.0 systems. , packaging, and assembly methods for smart material-based devices.",
      "Course Description": "This course introduces smart and functional materials with direct application to mechatronics, robotics, automation, and intelligent manufacturing. Students learn how materials such as piezoelectrics, shape memory alloys, electroactive polymers, magnetostrictive materials, and rheological fluids enable sensing, actuation, and adaptive system behavior. Emphasis is placed on integrating these materials into sensors, actuators, and embedded mechatronic systems. Laboratory sessions focus on characterization, modeling, simulation, and prototyping of smart material-based devices for robotics, biomedical systems, automotive, and aerospace applications. The course also explores advanced topics such as 4D printing, nano-materials, and Industry 4.0 smart structures.",
      "Pre-requisites": "None",
      "Co-Requisite": "",
      "Textbook": [
        "1.R. V. Srinivasan – Smart Materials and Structures",
        "M. V. Gandhi & B. S. Thompson – Smart Materials and Structures",
        "- C. W. de Silva – Sensors and Actuators: Engineering System Instrumentation"
      ],
      "References": [
        "Kenneth G. Budinski and Michael K. Budinski, “Engineering Materials”, Prentice Hall of India Private Limited, 4th Indian Reprint,200",
        "U. C. Jindal, “Engineering Materials and Metallurgy”, Pearson,201",
        "J. Holnicki-Szulc & N. M. Wereley – Smart Materials and Structures: New Research"
      ],
      "Teaching Methods": "Lectures supported by tutorials, Assignments, and Laboratory exercises.",
      "Laboratory Exercises": "Lab 1: Piezoelectric sensor–actuator characterization and vibration control Lab 2: Shape memory alloy (SMA) thermal actuation and closed-loop position control Lab 3: Magnetorheological (MR) fluid damper characterization for semi-active control",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; 100% attendance during practical work sessions, except for some unprecedented mishaps; and Presence during industrial visit/visits.",
      "Evaluation": "Continuous Evaluation systems 50% Final exam 50%",
      "Hours per-semester": "80"
    }
  },
  {
    "year": 2,
    "semester": 2,
    "code": "McEng 2038",
    "title": "Machine drawing with CAD",
    "lecture": "1",
    "tutorial": "3",
    "lab": "3",
    "hours": "1",
    "credit": "3",
    "ects": "6",
    "prerequisite": "Engineering Drawing",
    "category": "Mechanics",
    "slug": "mceng-2038-machine-drawing-with-cad",
    "detail": {
      "detailCode": "McEng 3062",
      "detailTitle": "Machine Drawing with AutoCAD",
      "Course Objectives": "At the end of the course, students will be able to: Apply engineering drawing standards and conventions used in mechatronics and manufacturing. Use AutoCAD to construct accurate 2D drawings and basic 3D models of mechanical and mechatronic components. Prepare detailed part drawings, sectional views, and annotations according to ISO/ANSI standards. Create assembly drawings with exploded views, balloons, and bill of materials (BOM). Apply tolerances, GD&T, and surface finish symbols for manufacturing and automation. Produce professional-quality drawings suitable for CNC machining, 3D printing, and documentation. Integrate CAD workflows with mechatronics applications such as robotics, actuators, and sensor housings.",
      "Course Description": "This course provides students with applied skills in engineering drawing and digital drafting using AutoCAD, with a strong focus on mechatronics and modern manufacturing workflows. Students learn to create precise 2D and introductory 3D models of mechanical and mechatronic components, prepare assembly drawings, apply GD&T, and generate production-ready documentation. Emphasis is placed on industry standards (ISO/ANSI), digital modeling practices, and integration with manufacturing technologies such as CNC machining, additive manufacturing, and robotics. Practical sessions focus on hands-on drafting, component modeling, assembly visualization, and preparing engineering drawings for fabrication and automation environments.",
      "Pre-requisites": "Principles of CAE (CAD/CAM)",
      "Co-Requisite": "",
      "Textbook": [
        "Ajeet Singh – Engineering Drawing with AutoCAD"
      ],
      "References": [
        "Luzader, Engineering Drawing Spencer, Technical Drawing Vaishwanar R.S, Engineering Drawing and Graphics Voland G.S., Modern Engineering Graphics and Design"
      ],
      "Teaching Methods": "Lectures supported by tutorials, Assignments, and Laboratory exercises.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours, and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Continuous Evaluation systems (Assignments, Labs, Quizzes) 50% Final exam 50%",
      "Hours per-semester": ""
    }
  },
  {
    "year": 2,
    "semester": 2,
    "code": "McEng 2036",
    "title": "Workshop Technology",
    "lecture": "0",
    "tutorial": "0",
    "lab": "6",
    "hours": "0",
    "credit": "2",
    "ects": "3",
    "prerequisite": "None",
    "category": "Mechanics",
    "slug": "mceng-2036-workshop-technology",
    "detail": {
      "detailCode": "MEng 3035",
      "detailTitle": "Workshop Technology",
      "Course Objectives": "At the end of this course, students will be able to: Apply fundamental workshop practices including bench work, machining, welding, and assembly. Operate conventional tools and machines safely for cutting, shaping, drilling, and finishing. Perform welding and joining operations for mechanical/mechatronic assemblies. Use precision measurement instruments and apply quality-control practices. Design and manufacture simple mechanical assemblies through machining, joining, and testing. Document and present workshop projects effectively. Collaborate in teams to complete applied manufacturing tasks. Develop readiness for advanced applied courses (CNC, Robotics, Mechatronics System Design).",
      "Course Description": "An intensive hands-on course introducing the core skills of mechanical workshop practice. Students learn bench work, machining, welding, measurement, and assembly through structured exercises and a mini-project. The course integrates complete manufacturing workflows from sketching to machining to assembly and testing, emphasizing safety, quality, and teamwork.",
      "Course Outline": "Unit 1: Introduction to Workshop Practices Workshop safety, PPE, machine handling rules; Introduction to tools, materials, and workshop workflow; Industrial culture: housekeeping, 5S, tool management Unit 2: Bench Work & Conventional Machining Filing, marking, sawing, drilling, tapping; Introduction to lathes, milling machines, grinding; Machining of simple individual metal parts; Surface finish, tolerances, and fit concepts Unit 3: Welding and Joining Techniques Introduction to joining methods: welding, soldering, brazing; Hands-on training: (Basic arc welding, MIG/TIG demonstration (as available); Safety and inspection of welds; Application of welding in assembling small mechanical structures Unit 4: Measuring, Testing, and Quality Control Measurement tools: vernier caliper, micrometer, gauge blocks, dial indicator; Alignment and tolerance checking; Surface roughness measurement (demo); Quality control workflow in production; Basic non-destructive testing (NDT) demo (if available) Unit 5: Assembly of Units & Mini Project Fit and tolerance application in assembly; Assembly of small mechanical systems (clamp, vice, gear–shaft unit, etc.); Mini-project: Design → Machine → Join → Assemble → Test; Project documentation and presentation",
      "Co-Requisite": "",
      "Textbook": [
        "R.K. Jain – Production Technology, Khanna Publishers",
        "S.K. Hajra Choudhury – Elements of Workshop Technology, Vol. I & II, Media Promoters & Publishers",
        "W.A.J. Chapman – Workshop Technology Part I & II, CBS Publishers"
      ],
      "References": [
        "Kalpakjian, S. & Schmid, S.R. – Manufacturing Engineering and Technology, Pearson",
        "G Boothroyd – Fundamentals of Metal Machining and Machine Tools, CRC Press",
        "J.P. Kaushish – Manufacturing Processes, PHI Learning (Applied coverage of machining, joining, and measurement techniques)"
      ],
      "Teaching Methods": "Demonstration-based instruction Guided individual and group workshop practice Continuous supervision and feedback Mini-project design and fabrication",
      "Evaluation": "Project Work: 70% Skills Assessment (bench work, machining, welding, measurement): 20% Safety, discipline, and participation: 10%",
      "Hours per-semester": "80 h."
    }
  },
  {
    "year": 2,
    "semester": 2,
    "code": "EcEng 2042",
    "title": "Electrical Engineering Laboratory",
    "lecture": "0",
    "tutorial": "0",
    "lab": "3",
    "hours": "2",
    "credit": "2",
    "ects": "3",
    "prerequisite": "Basic Electricity & Electronics",
    "category": "Electronics",
    "slug": "eceng-2042-electrical-engineering-laboratory",
    "detail": {
      "detailCode": "McEng 2042",
      "detailTitle": "Electrical Engineering laboratory",
      "Course Objectives": "This course enables the students to: learn practically the basic electric circuit identify basic Measurement Error. learn how to use various DC & AC meters, construct a circuit and how to measure AC, DC voltage & current and Oscilloscope. conduct tests on bridges & transient circuits. acquaintance with characteristics of various active devices, Amplifiers, to find frequency response. Conduct experiments on Op-amps, oscillators & timing circuits",
      "Course Description": "This course introduces the student to different electrical & electronic experiments, such as safety rules and procedures in laboratory, Introduction to basic measuring Instruments, error and color coding, Resistor Networks, Voltage reading using Voltmeter, Current reading using Ammeter, Voltmeter design, Ammeter Design, Thevenin’s Theorem, DC Bridges, Oscilloscope and its operation. In addition, it experiments the basic Measurements on Characteristics of Electronic Devices and Circuits; such as Semiconductor Diode Characteristics; Rectification and Filtering; Bipolar Junction Transistor Characteristics, Transistor Biasing & Operating Point Stability; Transistor Amplifier; Frequency Response; Multistage amplifier; Power amplifier; Tuned amplifier, Amplifier; Differential amplifier; Operational amplifier; Oscillators; Basic digital circuits, timers & counters.",
      "Course Outline": "Laboratory-I: Introduction to safety rules & procedures in lab, and basic measuring instruments; conduct basic experiments on error and color coding, Resistor Networks, Voltage reading using Voltmeter, Current reading using Ammeter, Voltmeter design, Ammeter Design, Thevenin’s Theorem, DC Bridges, Oscilloscope and its operation Laboratory-2: Basic Measurements on Characteristics of electronic devices and circuits; Semiconductor Diode Characteristics; Rectification and Filtering; BJT c/s & biasing, amplifying; Frequency Response; Multistage Amplifier; Laboratory-3: Conduct experiments on differential amp & measurement of Op-amp parameters & applications, and oscillators & timing circuits. Laboratory-4: Basic circuit problem diagnostics & troubleshooting techniques and soldering skills. Lab documentation & reporting:",
      "Pre-requisites": "EcEng 2041 - Basic Electricity and Electronics,",
      "Co-Requisite": "",
      "References": [
        "Prepared Laboratory teaching manuals"
      ],
      "Attendance Requirement": "100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Continuous Assessments (Lab Reports, Participation and Exercise, practical quizzes) ….100%",
      "Hours per-semester": ""
    }
  },
  {
    "year": 3,
    "semester": 1,
    "code": "McEng 3041",
    "title": "Analog and Digital Electronics",
    "lecture": "2",
    "tutorial": "1",
    "lab": "2",
    "hours": "4",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Basic Electricity & Electronics",
    "category": "Electronics",
    "slug": "mceng-3041-analog-and-digital-electronics",
    "detail": {
      "detailCode": "McEng 3041",
      "detailTitle": "Analog and Digital Electronics",
      "Course Objectives": "The main objective of this course is to make students understand the basic analog and digital electronics, including semiconductor properties, operational amplifiers, combinational and sequential logic and analog-to-digital digital-to- analog conversion techniques. Finally, students will gain experience in with the design of analog amplifiers, power supplies and logic devices.",
      "Course Description": "The importance and applications of diodes as rectifiers, filters, Zener diode regulators, and switching circuits. Active filters and oscillators, as well as a real-time communication system, are included. Analysis and design of analog electronics circuits along with analyzing & designing digital circuits.",
      "Course Outline": "Diode Applications: - PN junction Diode, VI-Characteristics, Junction diode Models, Junction Diode as switch, Diode specifications, Circuit applications of diodes, Smoothing circuits, Zener diode voltage Regulators. Op-Amp active filters and oscillators: - Active filters, I &amp; II order low pass filter, I and II order high pass filters, wide Band pass and Band reject filter, phase shift oscillator, wein bridge oscillator. Comparators and 555 timers: - Basic comparators, zero crossing detector, schimitt - trigger, the 555 timers, monostable multivibrator, a stable multivibrator, and applications of a stable multivibrator. Logic families: - Digital circuits, basic logic operations, the NOR &amp; NAND logic gates, other IC logic gates, logic gates characteristics, the TTL logic, CMOS logic family, emitter coupled logic. Sequential circuits: RS latch, Flip flops, JK flip flop, digital registers, binary and decade counters, read and write memories. Combinational circuits: - multiplexers, demultiplixers, encoders, decoders, adders Analog – Digital Converters: Quantization of analog signals, DAC, ADC, digital instrumentation System.",
      "Pre-requisites": "EcEng 2041 - Basic Electricity & Electronics",
      "Co-Requisite": "",
      "References": [
        "“Electronic Circuits and systems- analog and digita l”, Y.N Bapat 1992 edition, Tata Mc GrawHill. “Op-amp and Linear Integrated Circuits”, Ramaka nt A Gayakwad 3rd editon, PHI. Digital Logic and Computer Design”, M Morris Mano, 2001 ledition, PHI."
      ],
      "Teaching Methods": "Lectures supported by tutorials, Laboratory exercises and Assignments.",
      "Laboratory Exercises": "Implementing simple digital logic systems and signals analysis using MATLAB LabVIEW.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours, and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Assignments 10%, Laboratory 10%, Mid-semester Examination 30%, and Final Examination 50%.",
      "Hours per-semester": ""
    }
  },
  {
    "year": 3,
    "semester": 1,
    "code": "McEng 3031",
    "title": "Strength of Materials",
    "lecture": "2",
    "tutorial": "3",
    "lab": "0",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Engineering Mechanics I, Smart and Functional Material",
    "category": "Mechanics",
    "slug": "mceng-3031-strength-of-materials",
    "detail": {
      "detailCode": "McEng 3031",
      "detailTitle": "Strength of Materials",
      "Course Objectives": "By the end of the course, students will be able to: Explain stress, strain, deformation, and material behavior in components used in robotics and mechatronics. Analyze axial, bending, shear, and torsional loads in structural members such as robotic links, frames, and shafts. Construct shear force and bending moment diagrams for machine and robotic structures. Evaluate bending stresses, deflection, and stiffness requirements for precision automation systems. Analyze torsional behavior of shafts used in motors, gearboxes, and drive systems. Apply strength-based design principles to simple mechatronic components. Use analytical and basic simulation tools to predict stress and deformation.",
      "Course Description": "This course introduces the mechanical behavior of materials and structural elements used in mechatronic systems, robotics, and automated machinery. Students learn how stresses, strains, deformations, and failure modes influence the design of robotic arms, actuator shafts, frames, sensor housings, and machine components. Emphasis is placed on applied analysis, simulation‑supported understanding, and design decision‑making relevant to manufacturing, automation, and electromechanical systems.",
      "Course Outline": "Simple Stress and Strain: Method of sections; Tension and Compression members; Stress and Deformation; Hooke’s law; Stress-strain diagram; Thin-Walled Cylinders: - Stress analysis in thin‑walled cylinders - Applications in pneumatic and hydraulic actuators - Pressure‑loaded components in automation and robotics Shearing Force and Bending Moment Diagrams: Application of method of sections; Shear force and bending moment equations; Shear force and bending moment diagrams. Bending Stresses in Beams: The flexure formula; beams of two materials. Slope and Deflection of Beams: Strain-curvature and moment curvature relations; governing differential equations for deflection, solution by direct integration; Moment area method. Shearing Stresses in Beams: Relation between shear force and bending moment Torsion of Circular Shafts: Torsion formula; Angle of twist; Shearing stresses and deformation of circular shafts.",
      "Pre-requisites": "CEng 2033 - Engineering Mechanics I, McEng 2034 - Material Science & Technology",
      "Textbook": [
        "Popov, E.P., Mechanics of Materials,"
      ],
      "References": [
        "Hearn, E.S., Mechanics of Materials Beer, F.P. and Johnston E. Russell, Mechanics of Materials Singer, Strength of Materials Nash, W.A., Strength of Materials (Schaum’s Outline Series)"
      ],
      "Teaching Methods": "Lectures supported by tutorials and assignments",
      "Evaluation": "Continuous Evaluation systems 50% Final exam 50%",
      "Hours per-semester": "64 hours"
    }
  },
  {
    "year": 3,
    "semester": 1,
    "code": "Math 3011",
    "title": "Numerical Methods & Analysis with Matlab for Engineers",
    "lecture": "3",
    "tutorial": "0",
    "lab": "3",
    "hours": "6",
    "credit": "3",
    "ects": "6",
    "prerequisite": "Computer Programming & Applied Mathematics III",
    "category": "",
    "slug": "math-3011-numerical-methods-analysis-with-matlab-for-engineers",
    "detail": {
      "detailCode": "Math 2112",
      "detailTitle": "Numerical Methods & Analysis with MATLAB for Engineers",
      "Course Objectives": "At the end of the course, students will be able to: Apply numerical methods to solve engineering problems in robotics, automation, and mechatronic systems. Use MATLAB and Python to implement numerical algorithms efficiently. Analyze nonlinear systems, perform curve fitting, and process sensor data. Solve systems of linear equations relevant to control and mechanical modeling. Apply numerical differentiation and integration to actuator and system dynamics. Compute eigenvalues/eigenvectors for vibration, stability, and dynamic analysis. Solve ODEs and PDEs for modeling thermal systems, motion control, and dynamic responses. Develop computational solutions and simulations for real-world engineering tasks.",
      "Course Description": "This course introduces numerical methods and computational techniques essential for solving engineering problems in mechatronics, robotics, automation, and embedded systems. Students learn how to model real-world systems, analyze data, and implement numerical algorithms using MATLAB and Python. Emphasis is placed on solving nonlinear equations, curve fitting, numerical integration, differential equations, and matrix computations relevant to control systems, sensor data processing, actuator modeling, and simulation of dynamic systems. Hands-on computational labs reinforce algorithm development, coding skills, and engineering problem-solving.",
      "Course Outline": "Chapter 1: Mathematical Modeling, Number Systems, and Computational Errors • Mathematical modeling for mechatronics and automation • Floating‑point representation and numerical precision • Types of numerical errors and stability considerations • Error propagation in sensor data and control algorithms • Introduction to MATLAB/Python for numerical computation Chapter 2: Numerical Solution of Nonlinear Equations • Bisection, Secant, and Newton‑Raphson methods • Convergence analysis and practical considerations • Applications: robot kinematics, actuator calibration, control tuning Chapter 3: Curve Fitting and Data Approximation • Least‑squares regression for sensor calibration • Polynomial and spline interpolation • Fourier approximation for signal processing • Applications: filtering sensor noise, modeling periodic signals Chapter 4: Systems of Linear Algebraic Equations • Gaussian elimination, LU decomposition • Gauss‑Seidel and iterative solvers • Matrix inversion and conditioning • Applications: robotic dynamics, control allocation, structural analysis Chapter 5: Numerical Differentiation and Integration • Finite‑difference differentiation and Integration • Trapezoidal rule, Simpson’s rule • Gauss‑quadrature and Romberg integration • Applications: actuator dynamics, motion profiles, energy estimation Chapter 6: Eigenvalues and Eigenvectors • Power method and numerical eigenvalue computation • Applications: vibration analysis, stability of control systems, modal analysis Chapter 7: Numerical Solution of Ordinary Differential Equations • Euler, Modified Euler, and Runge‑Kutta methods • Systems of ODEs • Applications: robotic arm dynamics, motor modeling, thermal systems Chapter 8: Numerical Solution of Partial Differential Equations • Finite Difference Method (FDM) Finite‑difference differentiation and Integration • Applications: heat transfer in embedded systems, flexible structures, fluid flow in automation",
      "Pre-requisites": "EcEg 1052: - Computer Programming Math 2071: - Applied Mathematics III",
      "Co-Requisite": "",
      "Textbook": [
        "Chapra, Steven C., Numerical Methods for Engineers, McGraw-Hill."
      ],
      "References": [
        "Gerald, Applied Numerical Analysis King J.T, Introduction to Numerical Computation. Lafara R.L, Computer Methods for Science and Engineering. Ralston, Antony, A first course in numerical analysis Mohamed Abdo, Numerical Methods for Engineers"
      ],
      "Teaching Methods": "Lectures supported by tutorials, Assignments, and Programming projects.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during practical work sessions, except for some unprecedented mishaps.",
      "Evaluation": "Continuous Evaluation systems 50% Final exam 50%",
      "Hours per-semester": "80"
    }
  },
  {
    "year": 3,
    "semester": 1,
    "code": "McEng 3061",
    "title": "CNC Technology",
    "lecture": "2",
    "tutorial": "0",
    "lab": "3",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Workshop Technology",
    "category": "Mechatronics",
    "slug": "mceng-3061-cnc-technology",
    "detail": {
      "detailCode": "McEng 3061",
      "detailTitle": "CNC Technology",
      "Course Objectives": "At the end of this course, students will be able to: Understand CNC machine structure, control systems, and operational workflows. Interpret technical drawings and convert them into CNC machining programs. Use G/M-code programming and CAD/CAM tools to design toolpaths. Safely operate CNC milling and turning machines using standard industrial procedures. Apply best practices in machine setup, tool selection, work holding, and quality measurement. Perform basic troubleshooting and preventive maintenance on CNC equipment. Evaluate economic, operational, and productivity considerations of CNC machining.",
      "Course Description": "A practice-oriented course introducing CNC machining concepts, machine structure, control systems, G/M-code programming, CAD/CAM-assisted toolpath generation, CNC simulation, safe operation, and basic industrial maintenance principles. The course emphasizes hands-on laboratory work, project-based machining tasks, and use of industrial software and CNC machines.",
      "Course Outline": "UNIT I – Fundamentals of CNC Machining CNC systems overview; role in modern manufacturing; Types of CNC machines (Turning, Milling, Multi-axis); Coordinate systems, axis conventions, machine zero & work zero; Advantages and limitations of CNC over conventional machining; Safety rules & workshop best practices UNIT II – Construction & Components of CNC Machines Machine structure: frame, slides, guideways, ball screws; Drive systems: spindle, feed drives, servo motors; Sensors: encoders, resolvers, linear scales; ATC, tool magazines, workholding systems (chucks, vises, clamps); Coolant systems and chip evacuation; Retrofitting principles for conventional machines UNIT III – CNC Controls, Interpolation & Tooling CNC controllers (Fanuc, Siemens): interface and navigation; Interpolation: linear, circular, helical; Tool types, tool selection, cutting parameters (speed, feed, DOC); Workpiece setup, alignment, and referencing; Measuring tools: dial indicators, height gauges, micrometers; Digital metrology: probing systems (intro) UNIT IV – CNC Part Programming (Manual & CAD/CAM) G-code and M-code structure; Manual programming for turning and milling; Canned cycles (drilling, boring, threading, pocketing); CAD/CAM toolpath generation (Mastercam/Fusion 360); Toolpath simulation and verification; Machining projects: turning, milling, pocketing, profiling UNIT V – CNC Operations, Economics & Maintenance Machine setup process: tooling, workholding, offsets; CNC machining workflow (job planning → execution → quality check); Introduction to productivity parameters (cycle time, tool life); Preventive maintenance & troubleshooting; Economic considerations for CNC selection and operation; Industrial case studies",
      "Pre-requisites": "MEng 2035 – Workshop Technology",
      "Co-Requisite": "",
      "Textbook": [
        "Yoreur Koren, “Computer Control of Manufacturing Systems”, Pitman, London,198",
        "Berry letham jones, Computer Numerical Control, Pitman, London,198",
        "Steave krar and Arthurgill, CNC Technology and Programming, McGraw–Hill Publishing Company,199",
        "Hans B.kief and T.frederick waters, Computer Numerical Control, McGraw-Hill, 1992."
      ],
      "References": [
        "Radhakrishnan P., Computer Numerical Control Machines, New Central Book Agency,199",
        "G.E.Thyer, Computer Numerical Control of Machine Tools. Second Edition,199",
        "Groover, M.P., Automation, Production Systems and Computer Integrated Manufacturing, Prentice Hall,199",
        "Mike mattson, “CNC Programming Thomson Learning, 2003."
      ],
      "Teaching Methods": "Seminar-style lectures Hands-on CNC laboratory sessions (weekly) CAD/CAM simulation exercises Small machining projects (groups of 3–5 students) Demonstrations using industrial CNC machines",
      "Laboratory Exercises": "Manual G/M-code programming for turning and milling Toolpath creation using CAD/CAM (Fusion 360 / MasterCAM) CNC simulation: toolpath verification & error correction Machine operation projects: Facing, turning, tapering, threading Pocket milling, slotting, contouring Produce a final machined component from drawing → CAM → CNC execution Measurement & inspection using digital metrology tools Facilities Required CNC Lathe (Fanuc or Siemens control) CNC Milling machine (Fanuc or Siemens control) CAD/CAM Workstations (Fusion 360 or MasterCAM) CNC Simulator software Standard machining tools & measurement kits",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours, and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Assignments: 10% Laboratory: 20% Mid-Semester Exam: 20% Final Project (machined component): 10% Final Examination: 40%",
      "Hours per-semester": "64 hours"
    }
  },
  {
    "year": 3,
    "semester": 1,
    "code": "McEng 3033",
    "title": "Applied Thermodynamics",
    "lecture": "2",
    "tutorial": "3",
    "lab": "0",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Applied Mathematics I",
    "category": "Mechanics",
    "slug": "mceng-3033-applied-thermodynamics",
    "detail": {
      "detailCode": "McEng 3033",
      "detailTitle": "Applied Thermodynamics",
      "Course Objectives": "By the end of the course, students will be able to: Apply thermodynamic principles to analyze energy conversion in mechatronic and industrial systems. Evaluate the performance of thermal systems such as compressors, turbines, refrigeration units, and HVAC systems. Analyze thermodynamic cycles used in automation, robotics, and power generation. Interpret property tables, psychrometric charts, and combustion data for engineering decision-making. Assess thermal management strategies for electronic components, actuators, and embedded systems. Use computational tools to model thermodynamic processes and cycles. Apply thermodynamic reasoning to sustainability, energy efficiency, and industrial environmental considerations.",
      "Course Description": "This course introduces the principles of thermodynamics with direct application to mechatronic systems, thermal management of electronics, HVAC systems, industrial automation, and energy-conversion devices. Students learn how thermodynamic laws govern the performance of actuators, sensors, power units, refrigeration systems, combustion processes, and renewable-energy technologies. Emphasis is placed on applied analysis, simulation, and real-world engineering tasks relevant to robotics, embedded systems cooling, pneumatic/hydraulic systems, and industrial thermal processes.",
      "Course Outline": "Chapter 1: Introduction to Thermodynamics & Energy Systems Definitions and scope of thermodynamics Simple steam power plant Fuel cells, thermoelectric and thermionic generators Refrigerators and heat pumps Thermoelectric refrigeration Environmental concerns and renewable energy applications Chapter 2: Basic Concepts, Zeroth & First Law Thermodynamic systems and control volumes Properties, states, processes, and equilibrium Dimensions, units, and basic properties Zeroth Law of Thermodynamics (temperature and thermal equilibrium) Work and heat (forms, units, expansion/compression work) First Law for systems and control volumes (energy conservation) Chapter 3: Properties of Pure Substances Phase definitions and diagrams Vapor–liquid equilibrium mixtures Independent properties of pure substances Thermodynamic property tables Equations of state (ideal gas, real gas approximations) Chapter 4: The Second Law of Thermodynamics & Entropy Heat engines and refrigerators Statements of the Second Law (Kelvin–Planck, Clausius) Reversible vs. irreversible processes Carnot cycle and thermodynamic temperature scale Entropy as a property; entropy change in reversible/irreversible processes Tds equations and entropy change in solids, liquids, and gases Second Law for control volumes; isentropic efficiencies Chapter 5: Mixtures of Ideal Gases Characteristic gas equation and universal gas constant Avogadro’s Law Dalton’s Law and Gibbs–Dalton Law Gravimetric and volumetric analysis Adiabatic mixing of gases at different pressures/temperatures Applications in pneumatic and combustion systems Chapter 6: Refrigeration & Air Conditioning Refrigeration cycles: vapor compression (ideal and actual), absorption, air refrigeration Effects of sub-cooling and super-heating the refrigerant Vapor-compression cycle with heat exchanger and flash-chamber Ammonia and lithium-bromide absorption refrigeration cycles Air conditioning systems & psychrometrics: Dew point, relative humidity, humidity ratio Wet-bulb and dry-bulb temperatures Psychrometric chart and processes (cooling, heating, humidification, dehumidification) Mixing of air streams, sensible heating/cooling Cooling towers: types, operation, energy analysis Industrial HVAC applications: robotics labs, manufacturing environments Energy efficiency & sustainability: eco-friendly refrigerants, renewable cooling, environmental concerns Chapter 7: Combustion & Fuels Fuel types and combustion equations Stoichiometry and combustion analysis (mass, molar, volumetric) Excess air and dissociation effects Enthalpy of formation and heating values of fuels Adiabatic flame temperature Experimental determination of combustion products Applications in engines, turbines, and industrial burners Chapter 8: Vapor-Power Cycles Carnot and Rankine cycles Rankine cycle with superheat, reheat, and regeneration Efficiency of vapor-power processes Feed-water heaters and Mollier chart Applications in steam turbines and power generation Chapter 9: Air-Standard Power Cycles Mean effective pressure Otto, Diesel, and Dual combustion cycles Stirling and Ericsson cycles Brayton cycle (open and closed) Jet propulsion cycles Gas turbine cycles with regeneration, intercooling, and reheating Applications in automotive, aerospace, and robotics power units Chapter 10: Compressors & Gas Turbines Types of compressors: positive displacement, centrifugal, blowers Performance characteristic curves Surging and matching of compressors with turbines Thermodynamics of supercharging and turbocharging Turbocharging methods and applications in mechatronic systems",
      "Pre-requisites": "Math 1041, Applied Mathematics I",
      "Co-Requisite": "",
      "Textbook": [
        "Tesfaye Dama, Thermodynamics I, Addis Ababa University Press, 2000."
      ],
      "References": [
        "Sonntag R.E.,”Fundamentals of Thermodynamics”, McGraw-Hill,199",
        "Michael J. Moran, H.N. Shapiro, “Fundamentals of Engineering Thermodynamics”, John Wiley and Sons. Inc.,199",
        "Cengel Y A., Bole M A., Thermodynamics – An Engineering Approach, McGraw- Hill. Eastop T.D and McConkey A., Applied Thermodynamics Wark K.Jr, Advanced Thermodynamics for Engineers, McGraw-Hill."
      ],
      "Teaching Methods": "Lectures supported by tutorials, and Assignments.",
      "Attendance Requirement": "",
      "Evaluation": "Continuous Evaluation systems 50% Final exam 50%",
      "Hours per-semester": "80"
    }
  },
  {
    "year": 3,
    "semester": 1,
    "code": "McEng3021",
    "title": "Algorithm and data structure",
    "lecture": "1",
    "tutorial": "0",
    "lab": "2",
    "hours": "5",
    "credit": "2",
    "ects": "3",
    "prerequisite": "Computer Programming, Object oriented programming with python",
    "category": "Intelligent Computer Software",
    "slug": "mceng3021-algorithm-and-data-structure",
    "detail": {
      "detailCode": "McEng 3021",
      "detailTitle": "Algorithm and data structure",
      "Course Objectives": "After completion of this course student will be able to - To understand the basic concepts such as Abstract Data Types, Linear, and Non-Linear Data structures. Analyze step by step and develop algorithms to solve real world problems. Implementing various data structures viz. Stacks, Queues, Linked Lists, Trees and Graphs. Understanding various searching & sorting techniques.",
      "Course Description": "This course provides students with a good understanding of how to apply data structure concepts to real-world challenges by identifying appropriate data structures for addressing computing problems in respective languages. This improves their capacity to solve issues independently and think critically.",
      "Course Outline": "Basics: - Algorithm Specifications: Performance Analysis and Measurement (Time and space analysis of algorithms - Average, best- and worst-case analysis). Introduction To Data Structure: - Data Management concepts, Data types – primitive and non-primitive, Types of Data Structures- Linear & Non-Linear Data Structures. Linear Data Structure: - Array: Representation of arrays, Applications of arrays,sparse matrix and its representation., Stack: Stack-Definitions & Concepts, Operations On Stacks, Applications of Stacks, Polish Expression, Reverse Polish Expression And Their Compilation, Recursion, Tower of Hanoi, Queue: Representation Of Queue, Operations On Queue,Circular Queue, Priority Queue, Array representation of Priority Queue, Double Ended Queue, Applications of Queue, Linked List: Singly Linked List, Doubly Linked list, Circular linked list, Linked implementation of Stack, Linked implementation of Queue, Applications of linked. Nonlinear Data Structure: - Tree-Definitions and Concepts, Representation of binary tree, Binary tree traversal (In order, post order, preorder), Threaded binary tree, Binary search trees, Conversion of General Trees to Binary Trees, Applications of Trees- Some balanced tree mechanism,e.g., AVL trees, 2-3 trees, Height Balanced, Weight Balance,",
      "Pre-requisites": "EcEg 1052 - Computer programming",
      "Co-Requisite": "",
      "References": [
        "An Introduction to Data Structures with Applications. by Jean-Paul Tremblay & Paul G. Sorenson Publisher-Tata McGraw Hill. Data Structures using C & C++ -By Ten Baum Publisher – Prenctice-HallInternational. Fundamentals of Computer Algorithms by Horowitz, Sahni,Galgotia Pub. 2001ed. Fundamentals of Data Structures in C++-By Sartaj Sahani. Data Structures: A Pseudo-code approach with C -By Gilberg & Forouzan Publisher- Thomson Learning."
      ],
      "Teaching Methods": "Lectures supported by assignments, and Laboratory exercises.",
      "Laboratory Exercises": "Practice in Computer Center every week on each topics/subunit.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Assignments 5%, Mid-semester Examination 30%, Project 15%, and Final Examination 50%.",
      "Hours per-semester": ""
    }
  },
  {
    "year": 3,
    "semester": 1,
    "code": "McEng 3063",
    "title": "Principles of CAE (CAD/CAM)",
    "lecture": "2",
    "tutorial": "2",
    "lab": "1",
    "hours": "4",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Machine drawing with CAD",
    "category": "Mechatronics",
    "slug": "mceng-3063-principles-of-cae-cad-cam",
    "detail": {
      "detailCode": "McEng 2062",
      "detailTitle": "Principles of CAE (CAD/CAM)",
      "Course Objectives": "At the end of this course, students will be able to: Apply CAD/CAM principles in engineering design and manufacturing workflows. Design and model mechanical components using geometric, surface, and solid modeling techniques. Implement CNC programming and process planning for production systems. Integrate CAD/CAM tools with manufacturing resource planning (MRP/ERP). Analyze and simulate production processes using CAE software. Collaborate in teams to complete applied CAD/CAM projects. Document and present CAD/CAM workflows and project outcomes. Adapt to evolving CAE tools for lifelong learning in advanced manufacturing.",
      "Course Description": "This course introduces the principles of Computer-Aided Engineering (CAE) with emphasis on CAD/CAM integration. Students learn geometric and solid modeling, CNC programming, process planning, and ERP applications. Extensive labs and tutorials provide hands-on experience with industry-standard tools (AutoCAD, SolidWorks, CATIA, Siemens NX, Master CAM), preparing graduates for automation, robotics, and smart manufacturing environments.",
      "Pre-requisites": "MEng 2031-Engineering drawing & to know the importance and use of computer in design and manufacture.",
      "Co-Requisite": "",
      "Textbook": [
        "CAD/CAM /Groover M.P./ Pearson education. CAD / CAM Theory and Practice/ Ibrahim Zeid/TMH."
      ],
      "References": [
        "CAD/CAM Principles and Applications/P.N. Rao/TMH CAD/CAM Concepts and Applications/ Alavala/PHI CAD / CAM / CIM/Radhakrishnan and Subramanian/ New Age Principles of Computer Aided Design and Manufacturing/ Farid Amirouche/ Pearson Computer Numerical Control Concepts and programming/Warren S Seames/ Thomson."
      ],
      "Teaching Methods": "Lectures supported by tutorials, and Projects and computer laboratory work.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during practical work sessions, except for some unprecedented mishaps.",
      "Evaluation": "Project I & Project II 30%, Mid-semester Examination 20%, and Final Examination 50%.",
      "Hours per-semester": "64"
    }
  },
  {
    "year": 3,
    "semester": 2,
    "code": "McEng 3052",
    "title": "Regulation and control System",
    "lecture": "2",
    "tutorial": "2",
    "lab": "1",
    "hours": "3",
    "credit": "3",
    "ects": "4",
    "prerequisite": "Applied math III",
    "category": "Automatic Control and Robotics",
    "slug": "mceng-3052-regulation-and-control-system"
  },
  {
    "year": 3,
    "semester": 2,
    "code": "McEng 3032",
    "title": "Mechanics of Machinery",
    "lecture": "2",
    "tutorial": "3",
    "lab": "0",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Engineering Mechanics II",
    "category": "Mechanics",
    "slug": "mceng-3032-mechanics-of-machinery",
    "detail": {
      "detailCode": "McEng 3032",
      "detailTitle": "Mechanics of Machinery",
      "Course Objectives": "The course enables students to understand: The different types of linkage mechanisms used in mechanical design; The kinematic and kinetic analysis and design of machinery; Computer method for kinematic and kinetic analysis of mechanisms; Design and analysis of cams, universal joints, governors, gear trains, flywheels and gyroscopes; and Balancing of rotating and reciprocating machines.",
      "Course Description": "Introduction; Transmission of motion; Linkages; Kinematics analysis of linkages; Introduction to computer methods for kinematic analysis of linkages; cam design; Joints; Governors; Gear Trains; Introduction to synthesis; Force analysis of machinery; Engine torque fluctuation; Balancing of rotating and reciprocating masses; Gyroscopes.",
      "Course Outline": "Introduction: Basic definitions; Motions; Coordinate systems; Degree of freedom. Linkages: Four-bar linkage; Slider crank mechanism; Scotch yoke; Quick-return mechanism; Toggle mechanism; Straight line mechanisms; Parallel mechanisms; Intermittent motion mechanisms; Steering gear mechanisms. Velocity Analysis of Linkages: Velocity analysis by vector mathematics; Velocity analysis using equations of relative motion; Velocity analysis by using complex numbers; Analysis of velocity by instant centre method. Acceleration Analysis of Linkages: Acceleration analysis by vector mathematics; Acceleration analysis using equations of relative motion; Acceleration analysis by using complex numbers. Introduction to Computer Methods for Kinematics Analysis of Multi-body Systems: Types of pairing elements; Coordinate systems; Constraint equations; Kinematics analysis: methods for solving the position; velocity and acceleration equations.",
      "Pre-requisites": "MEng 1062, Engineering Mechanics II (Dynamics)",
      "Co-Requisite": "",
      "Textbook": [
        "Alem Bazezew, Mechanisms of Machinery, Addis Ababa University Press, 2001"
      ],
      "References": [
        "Norton, Robert L.,”Design of Machinery”, WCB/McGraw-Hill,199",
        "Meriam, J.L. and Kraige, L.G., “Engineering Mechanics- Dynamics”, John Wiley and Sons,199",
        "Shigley, J.E. and Uicker, J.J., “Theory of Machines and Mechanisms”, McGraw-Hill Book Company, Inc.,199",
        "Khurmi, R.S and Gupta, J.K., “Theory of Machines”, Eurasia Publishing House ltd.,198",
        "Erdman, Arthuer G. and Sandor, George N., “Mechanism Design: Analysis and Synthesis”, Prentice Hall International, Inc., 1997."
      ],
      "Teaching Methods": "",
      "Laboratory Exercises": "Computer simulation lab for kinematics analysis of linkages Static and dynamic balancing laboratory",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; 100% attendance during practical work sessions, except for some unprecedented mishaps; and Presence during industrial visit/visits.",
      "Evaluation": "Assignments 10%, Mid-semester Examination 20%, Laboratory exercises 20%, and Final Examination 50%.",
      "Hours per-semester": ""
    }
  },
  {
    "year": 3,
    "semester": 2,
    "code": "McEng 3062",
    "title": "Sensor and Actuator",
    "lecture": "2",
    "tutorial": "1",
    "lab": "0",
    "hours": "5",
    "credit": "2",
    "ects": "3",
    "prerequisite": "Analog and digital Electronics",
    "category": "Mechatronics",
    "slug": "mceng-3062-sensor-and-actuator",
    "detail": {
      "detailCode": "McEng 3034",
      "detailTitle": "Sensors and Actuators",
      "Course Objectives": "By the end of the course, students will be able to: Identify sensing and actuation requirements for robotics, automation, and mechatronic systems. Evaluate sensor and actuator performance characteristics including accuracy, sensitivity, resolution, bandwidth, and dynamic response. Explain the operating principles of major sensor and actuator families used in industry. Model and analyze sensors and actuators using transfer functions and system-level performance metrics. Integrate sensors and actuators with microcontrollers, signal conditioning circuits, and embedded control systems. Apply calibration, compensation, and noise-reduction techniques in practical measurement systems. Utilize emerging technologies such as MEMS, smart sensors, and IoT-enabled devices in mechatronic applications.",
      "Course Description": "This course provides an applied introduction to sensors and actuators used in modern mechatronic, robotic, and automated systems. Students learn how physical variables are measured, how actuators generate motion or force, and how these components integrate with microcontrollers, embedded systems, and industrial control architectures. Emphasis is placed on performance characteristics, selection criteria, modeling, interfacing, calibration, and system‑level integration. The course covers temperature, optical, mechanical, electrical, magnetic, acoustic, chemical, radiation, MEMS, and smart sensing technologies. Laboratory sessions focus on real‑world data acquisition, actuator control, signal conditioning, and microcontroller‑based implementation.",
      "Pre-requisites": "Math 2071, Applied Mathematics III",
      "Co-Requisite": "",
      "Textbook": [
        "Clarence W. de Silva – Sensors and Actuators: Engineering System Instrumentation, CRC Press"
      ],
      "References": [
        "John G. Webster, Measurement, Instrumentation, and Sensors Handbook, CRC Press Pallas-Areny & J. G. Webster, Sensors and Signal Conditioning, Wiley Clarence W. de Silva, Sensors and Actuators: Engineering System Instrumentation, CRC Press Jacob Fraden, Handbook of Modern Sensors, Springer Ian R. Sinclair, Sensors and Transducers, Newnes Nitaigour Mahalik, Mechatronics: Principles, Concepts, and Applications, McGraw-Hill"
      ],
      "Teaching Methods": "Lectures supported by tutorials, and Assignments.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during practical work sessions, except for some unprecedented mishaps.",
      "Evaluation": "Continuous Evaluation systems 50% Final exam 50%",
      "Hours per-semester": "80"
    }
  },
  {
    "year": 3,
    "semester": 2,
    "code": "EcEng 3042",
    "title": "Electrical Machines and Drives",
    "lecture": "2",
    "tutorial": "1",
    "lab": "2",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Basic Electricity and Electronics",
    "category": "Electronics",
    "slug": "eceng-3042-electrical-machines-and-drives"
  },
  {
    "year": 3,
    "semester": 2,
    "code": "McEng 3034",
    "title": "Machine Elements",
    "lecture": "2",
    "tutorial": "3",
    "lab": "0",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Strength of Materials",
    "category": "Mechanics",
    "slug": "mceng-3034-machine-elements",
    "detail": {
      "detailCode": "McEng 4031",
      "detailTitle": "Machine Elements",
      "Course Objectives": "This course enables the student to understand the design principles and procedures of joints, couplings, drives, brakes, springs, bearings etc.",
      "Course Description": "Introduction: allowable stresses, engineering materials, safety factors, mechanical models and machine elements. Stress calculations for static, dynamic and varying loads. Joints, strength calculations and dimensioning. Bolted joint, riveted joints, welded and glued joints. Torque transmission joints: keys, spline joint, pin joint, interference fits. Pressure vessels, pipes, pipe connections (joints), valves. Gaskets and sealing. Springs Shafts and Rotors; Couplings and Clutches; Starting Process of Machine Plants Consisting Friction Clutches; Bearings: Rolling and Sliding; Drives: Friction, Flat and V-Belt Drives; Rope and Chain Drives; Gear drives: Spur, Helical, and Bevel Gear Drives; Geometry and Dimensioning on Strength; Worm Gear Drive.",
      "Course Outline": "Introduction: Allowable Stresses; Engineering Materials; Safety Factor; Machine Elements. Strength Calculation and Dimensioning of Joints: Bolted Joints; Riveted Joints; Welded Joints Torque Transmitting Joints: Keys; Spline Joints; Pin Joints; Interference Fit Pressure Vessels Springs Shafts: Types of shafts; Shaft design: Shaft design on the bases of strength, rigidity and vibration. Coupling and Clutches: Coupling: Rigid couplings and flexible couplings; Clutches: Positive clutches and friction clutches. Brakes: Materials for brake lining; Types of brakes: Single block or shoe brake, Double block or shoe brake, Band brake, internal expanding brake, Disc brake.",
      "Pre-requisites": "Strength of Materials (McEng 3031)",
      "Co-Requisite": "",
      "Textbook": [
        "Shegley, J.E: Mechanical Engineering Design, Mc Graw Hill,"
      ],
      "References": [
        "Burr A.H.: Mechanical Analysis and Design, ELSEVIE, Hall, Holowenko and Laughlin: Theory and Problem of Machine Design, Schaum’s Outline Series, McGraw Hill, Juvinal R.C.: Fundamentals of Machine Components Design, John Wiley & Sons"
      ],
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours 100% attendance during practical work sessions, except for some unprecedented mishaps",
      "Evaluation": "Continuous Evaluation systems 50% Final exam 50%",
      "Hours per-semester": ""
    }
  },
  {
    "year": 3,
    "semester": 2,
    "code": "McEng 3064",
    "title": "Instrumentation and measurement",
    "lecture": "2",
    "tutorial": "3",
    "lab": "0",
    "hours": "4",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Basic Electricity and Electronics, Sensor and Actuator (Co-requisite)",
    "category": "Mechatronics",
    "slug": "mceng-3064-instrumentation-and-measurement",
    "detail": {
      "detailCode": "McEng 3064",
      "detailTitle": "Instrumentation and measurement",
      "Course Objectives": "Upon completion of this course, students will be able to: 1. Apply measurement science principles including calibration, uncertainty, and error analysis. 2. Design complete instrumentation systems for mechanical, electrical, thermal, and industrial processes. 3. Implement signal conditioning using amplifiers, filters, isolation, and ADC interfaces. 4. Acquire, process, and interpret data using DAQ hardware, microcontrollers, and industrial interfaces. 5. Integrate smart sensors (MEMS, digital, IoT‑ready) into embedded and automation systems. 6. Evaluate measurement system performance for robotics, automation, and manufacturing applications.",
      "Course Description": "This course provides an applied, industry-oriented foundation in instrumentation and measurement systems for Mechatronics Engineering. Students learn how to design, implement, and evaluate complete measurement chains used in robotics, automation, manufacturing, and smart systems. Emphasis is placed on calibration, uncertainty analysis, signal conditioning, data acquisition, embedded measurement systems, and industrial communication. The course focuses less on basic sensor theory (covered in Sensors & Actuators) and more on instrumentation architecture, integration, DAQ hardware, microcontroller-based measurement, and smart sensor technologies used in modern mechatronics applications.",
      "Pre-requisites": "EcEng 2041 - Basic Electricity & Electronics, McEng 3033 - Applied Thermodynamics, McEng 3034 – Sensor and Actuator",
      "Co-Requisite": "",
      "References": [
        "C. Sujatha ... Dyer, S.A., Survey of Instrumentation and Measurement, John Wiley & Sons, Canada,200",
        "Hans Kurt Tönshoff (Editor), Ichiro, “Sensors in Manufacturing” Volume 1, Wiley-VCH April200",
        "John Turner and Martyn Hill, “Instrumentation for Engineers and Scientists”, Oxford Science Publications,199",
        "Patranabis D, “Sensors and Transducers”, 2nd Edition, PHI, New Delhi,201",
        "Richard Zurawski, “Industrial Communication Technology Handbook” 2nd edition, CRC Press, 2015."
      ],
      "Teaching Methods": "Lectures supported by tutorials, Assignments.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours, and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Continuous Evaluation 50% Final Exam 50%",
      "Hours per-semester": ""
    }
  },
  {
    "year": 4,
    "semester": 1,
    "code": "McEng 4061",
    "title": "Mechatronics System Design",
    "lecture": "3",
    "tutorial": "0",
    "lab": "1",
    "hours": "2",
    "credit": "2",
    "ects": "4",
    "prerequisite": "Sensor and Actuator, Mechanics of Machinery, Regulation and control System,",
    "category": "Mechatronics",
    "slug": "mceng-4061-mechatronics-system-design",
    "detail": {
      "detailCode": "McEng 4068",
      "detailTitle": "Mechatronics system design",
      "Course Objectives": "At the end of the course, students would be able to: Apply integrated knowledge of mechanical systems, electronics, control, and embedded software to design working mechatronic products. Develop complete mechatronic subsystems including mechanical structure, sensors, actuators, and microcontroller-based control. Perform system modeling, motor sizing, torque/inertia estimation, and design of drive mechanisms. Design and fabricate mechanical components using CAD and CAM (CNC machining / 3D printing). Develop electronic circuits for sensing, power electronics (H-bridge, motor drivers), and signal conditioning. Implement embedded control algorithms (PID, trajectory generation) in microcontrollers (Arduino/STM32). Integrate hardware and software to build a functional prototype and validate performance through experiments. Work effectively in teams, manage project budgets and schedules, and communicate results professionally. Demonstrate sustainability awareness in material selection, fabrication, and power consumption.",
      "Course Description": "A fully project-based capstone course where students design, build, and test a complete mechatronic system that meets a customer specification. The course blends system modeling, mechanical design, CAD/CAM, electronics design, embedded programming, sensing, actuation, and control. Emphasis is placed on hands-on fabrication, iterative prototyping, teamwork, and professional documentation.",
      "Course Outline": "Unit I: System Modeling & Mechanical Design Fundamentals Mechatronic system architecture and modular design; Mathematical modeling of multi-axis systems (mechanical drives, actuators); General equation of motion; inertia, torque, load estimation; Friction estimation & compensation; design for rigidity, precision, low backlash; MATLAB/Simulink modeling, Python dynamics scripts; motor sizing worksheet Unit II: Mechanical Drives & CAD-Based Component Design Ball screw/lead screw selection and design; Linear guide design and sizing; Shafts, couplings, bearings for precision systems; CAD modeling of mechanisms and assemblies; Technical drawing for manufacturing; CAD assignments + fabrication of selected parts (machining/3D printing) Unit III: Computer-Aided Manufacturing (CAM) & Prototyping CNC programming (G & M Codes) for milling, turning, drilling; Tool paths, feeds, speeds; APT-style programming (intro); Generating manufacturing files for final project components; CNC machining sessions, CAM simulation, documentation of manufacturing process Unit IV: Instrumentation Electronics & Embedded Systems Sensor interfacing (encoders, IMUs, force/pressure sensors); Power electronics: H-bridge design, motor drivers, protection circuits; Microcontroller systems (Arduino/STM32), interrupts, timers, PWM; Signal conditioning and PCB basics; Build motor driver circuits, interface sensors, test embedded code Unit V: Mechatronic System Design Project (Capstone) System requirement definition & concept generation; Kinematic & dynamic modeling of chosen design; PID implementation and real-time control; Trajectory generation and path planning; Front-end interface design (PC GUI or simple HMI); Full integration: mechanical–electrical–software testing Deliverables: Prototype device Engineering documentation package Presentation + demonstration",
      "Pre-requisites": "McEng 4031 - Machine Elements, McEng 3062 - Introduction to Mechatronics Systems, McEng 3052 - Regulation and control I.",
      "Co-Requisite": "",
      "References": [
        "Devdas Shetty and Richard Kolk “Mechatronics System Design”, Brooks/Cole CENGAGE Learning, ISBN 81-315-0119-1,200",
        "J. E. Carryer, M. Ohline, T. Kenny (2011), Introduction to Mechatronic Design, Pearson Education."
      ],
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Laboratory, CNC/Robot/AGV/CAD-CAM: 30% Capstone Design Project (Design, Build, Test, Documentation): 30% Final Written Examination: 40%",
      "Hours per-semester": ""
    }
  },
  {
    "year": 4,
    "semester": 1,
    "code": "McEng 4021",
    "title": "Data Communication and Computer Networks",
    "lecture": "2",
    "tutorial": "2",
    "lab": "1",
    "hours": "3",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Object oriented programming with python",
    "category": "Intelligent Computer Software",
    "slug": "mceng-4021-data-communication-and-computer-networks",
    "detail": {
      "detailCode": "McEng 4021",
      "detailTitle": "Data Communication and Computer Networks",
      "Course Objectives": "The course enables the student understand how mechanical engineering is integrated with computer control and electronics. To understand the concepts of data communications, study the functions of different layers, introduce IEEE standards employed in computer networking, make the students to get familiarized with different protocols and network components.",
      "Course Description": "Study of the implementing of the systems covering the following listed below: Realize the basic concepts of components and categories. Acquire knowledge on transmission media. Comprehend the concept of error detection and correction. Apprehend the knowledge on various IEEE standards. Attain the basic concepts of internetworking. Implement the concept of routing. Accomplish the duties of transport layer. Comprehend the various protocols involved in transport layer. Acquire knowledge on domain name space (DNS). Comprehend the various protocols involved in application layer.",
      "Course Outline": "UNIT I DATA COMMUNICATION CONCEPTS Digital & Analog, Parallel &serial, Synchronous & Asynchronous, Simplex, Half duplex & Full Duplex, Computer Networks, introduction, Network topology, wired network Vs wireless network, classification of computer N/W’s, LAN, MAN, WAN, ISO / OSI model, transmission media, coaxial cable, fiber optics. UNIT II N/W REFERENCE MODELS, PROTOCOL SUITS AND DATA LINK LAYER Need of protocols & their significance in networking, OSI reference model, TCP/IP reference m o d e l , comparison of O S I & T C P /IP R e f e r e n c e m o d e l s . Networking Hardware: Ethernet cabling, NIC, Repeater, Router, Bridges, Switches, Transceivers, hubs, Cable modems. Error, detection and correction, parity, LRC, CRC, Hamming code, Flow Control and Error control, stop and wait, go back, N ARQ, selective repeat ARQ, sliding window, HDLC, LAN, Ethernet IEEE 802.3, IEEE 802.4, IEEE 802.5, IEEE 802.11 UNIT III SWITCHING TECHNOLOLOGIES AND LAN STANDARDS Circuit switching, message & packet switching, Channel allocation methods, ALOHA protocols, Pure ALOHA, Slotted ALOHA, IEEE standard 802 for LANS Ethernet, CSMA/CD, Token Ring, Token Bus, & their frame format, FDDI. Internetworks, packet switching and datagram approach, IP addressing methods, Subnetting, routing, distance vector routing, link state routing, routers. UNIT IV DATA LINK & NW LAYER Services provided by N/W layer, Framing, Data link control: Flow control, Error detection, HDLC & SDLC, Concept of Routing & congestion control. Transport layer Protocols like TCP, user datagram protocol (UDP), connection-oriented transport protocol, transmission control protocol (TCP) services, Duties of transport layer, multiplexing, demultiplexing, sockets, congestion Control. UNIT V N/W PROTOCOLS & TRADITIONAL APPLICATION LAYERS The IP layers and functions, addressing and routing, Internet user services, E-Mail, www, Telnet, FTP, HTTP, SMTP. Broad Band Networks: ISDN Evolution, structures, Limitation Broadband, ISDN, Asynchronous transfer mode (ATM), SONET.",
      "Pre-requisites": "McEng2022 - Object oriented programming with python",
      "Co-Requisite": "",
      "Textbook": [
        "Forouzan, “Introduction to Data communications and Networking”, Tata McGraw- Hill, 3rd Edition,200",
        "William Stallings, “Data and Computer communications”, Maxwell Macmillan International Editions, 2nd Edition. Andrew S. Tanenbaum, “Computer Networks”, Prentice Hall of India, 3rd edition,199",
        "Balaji Kumar, “Broad band Communication”, McGraw-Hill, 1996."
      ],
      "References": [
        "Larry L.Peterson and Bruce S.Davie, “Computer Networks A system approach”, Elsevier publications, 3rd Edition. James.F.Kurose and Keith W.Ross, “Computer Networking: A Top-Down Approach Featuring the Internet”, Pearson Education, 2003."
      ],
      "Teaching Methods": "Lectures supported by tutorials, Laboratory exercises and Assignments.",
      "Laboratory Exercises": "Learning IEEE standards and simple case studies on integrating hardware systems with software systems.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours, and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "",
      "Hours per-semester": "64 hours"
    }
  },
  {
    "year": 4,
    "semester": 1,
    "code": "McEng 4063",
    "title": "Introduction to Digital Manufacturing and Smart Production",
    "lecture": "2",
    "tutorial": "2",
    "lab": "1",
    "hours": "3",
    "credit": "2",
    "ects": "4",
    "prerequisite": "Industrial Power Electronics & Applications, Mechanics of Machinery",
    "category": "Mechatronics",
    "slug": "mceng-4063-introduction-to-digital-manufacturing-and-smart-production",
    "detail": {
      "detailCode": "McEng 5064",
      "detailTitle": "Introduction to Digital Manufacturing and Smart Production",
      "Course Objectives": "By the end of this course, students will be able to: Understand the basic concepts and evolution of digital and smart manufacturing systems. Explain the role of automation, data integration, and connectivity in modern production lines. Describe additive manufacturing methods and their applications. Recognize how digital tools such as digital twins, sensors, and cloud systems improve manufacturing performance. Appreciate the potential of smart factories and their relevance to future industries.",
      "Course Description": "This course introduces students to the core principles, technologies, and applications of smart production systems and digital manufacturing. It covers the transformation from traditional manufacturing to Industry 4.0/5.0-driven systems, emphasizing automation, connectivity, and data-driven production. Students gain foundational exposure to additive manufacturing (3D printing), digital twins, cloud-based manufacturing, and smart factory concepts.",
      "Course Outline": "UNIT I: Fundamentals of Digital Manufacturing Definition and evolution; Traditional vs. digital manufacturing; Digital workflow and lifecycle UNIT II: Smart Production Principles Connectivity and real-time data exchange; Machine-to-machine communication; Basics of automation in production UNIT III: Additive Manufacturing (3D Printing) Introduction to AM technologies; Types of 3D printing (FDM, SLA, SLS overview only); Materials used in AM; Advantages, limitations, and simple applications UNIT IV: Digital Tools for Smart Manufacturing Sensors and basic data acquisition; Introduction to digital twins; Cloud-based monitoring and control UNIT V: Smart Factory Concept Features of a smart factory; Human-machine collaboration; Sustainability and efficiency improvements UNIT VI: Case Studies (Intro Level) 3D printing in prototyping; Small-scale smart production systems",
      "Pre-requisites": "",
      "Co-Requisite": "",
      "Textbook": [
        "Ian Gibson, David Rosen, Brent Stucker, Additive Manufacturing Technologies, Springer. Andreas Gebhardt, Understanding Additive Manufacturing, Hanser Publishers. Chee Kai Chua & Kah Fai Leong, 3D Printing and Additive Manufacturing, World Scientific."
      ],
      "References": [],
      "Teaching Methods": "Multimedia-assisted lectures Hands-on lab sessions using 3D printers CAD modeling tutorial sessions Case studies and industry examples Guided mini-project in digital manufacturing",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours, and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Assignments: 10% Mini Project: 10% Mid-Semester Examination: 30% Final Examination: 50%",
      "Hours per-semester": "64 hours"
    }
  },
  {
    "year": 4,
    "semester": 1,
    "code": "McEng 4041",
    "title": "Signal and Systems",
    "lecture": "2",
    "tutorial": "1",
    "lab": "2",
    "hours": "4",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Analog and Digital Electronics, Probability and Statistics",
    "category": "Electronics",
    "slug": "mceng-4041-signal-and-systems",
    "detail": {
      "detailCode": "McEng 4042",
      "detailTitle": "Signals and Systems",
      "Course Objectives": "Upon successful completion, students will be able to: Represent engineering signals from sensors and actuators using mathematical models. Analyze system properties relevant to mechatronics (linearity, causality, stability). Compute time-domain responses of mechanical, electrical, and electromechanical systems. Apply Fourier Series and Fourier Transform to analyze vibration, filtering, and communication signals. Use Laplace Transform to derive transfer functions and analyze control-oriented system behavior. Apply Z-Transform to model and analyze discrete-time systems used in digital control and embedded systems. Use MATLAB/Simulink to simulate signals, systems, and mechatronic subsystems.",
      "Course Description": "This course introduces the principles of representing, analyzing, and processing signals and systems with direct application to mechatronics, robotics, automation, and embedded systems. Students learn how continuous-time and discrete-time signals arise from sensors, actuators, and physical processes, and how system models describe the behavior of mechanical, electrical, and electromechanical components. The course emphasizes practical engineering applications including sensor signal conditioning, actuator response modeling, vibration analysis, filtering, and control system representation. MATLAB/Simulink-based labs allow students to simulate real-world mechatronic systems, visualize signal transformations, and compute system responses in both time and frequency domains.",
      "Pre-requisites": "McEng 3041- Analog and Digital Electronics, Stat 2031 - Probability and Statistics",
      "Co-Requisite": "",
      "Textbook": [
        "Alan V. Oppenheim & Alan S. Willsky – Signals and Systems, 2nd Edition, Prentice Hall B. P. Lathi – Linear Systems and Signals, Oxford University Press Lawrence R. Rabiner, Bernard Gold, “Theory and Application of Digital Signal Processing”, PHI200",
        "Roberto Cristi “Modern Digital Signal Processing”, Thomson Brooks/Cole,200",
        "Allan V.Oppenheim & Donald W. Schafer, “Digital Signal Processing”, PHI198",
        "Simon Haykins “Signals and Systems”, John Wiley and Sons, USA, 2nd ed. 2003."
      ],
      "References": [
        "Monson H. Hayes, “Statistical Digital Signal Processing and Modeling”, John Wiley & Sons, Inc, Newyork,200",
        "John G. Proakis & Dimitris G. Manolakis, “Digital Signal Processing”, Prentice Hall of India, New Delhi,199",
        "Emmanuel C.Ifeachor, “Digital Signal Processing A Practical Approach” 2nd edition, Pearson Education,200",
        "Dimitris G. Manolakis, Vinay K. Ingle & Stephen M. Kogon, “Statistical and Adaptive Signal Processing”, Artech House, Inc., 2005."
      ],
      "Teaching Methods": "",
      "Laboratory Exercises": "1. Signal Generation & Time-Domain Analysis Creating and manipulating engineering signals (step, impulse, ramp, sinusoid), performing shifting, scaling, sampling, and visualizing sensor-like signals using MATLAB. 2. Convolution & LTI System Response Computing convolution manually and in MATLAB; modeling simple mechanical and electrical LTI systems such as RC filters and mass-spring-damper responses. 3. Fourier Analysis & Frequency-Domain Processing Applying Fourier Series and FFT to analyze periodic and non-periodic signals; performing harmonic analysis for vibration, PWM, and noise filtering applications. 4. System Modeling Using Laplace & Z-Transforms Deriving transfer functions for mechanical/electrical systems, analyzing poles and zeros, simulating continuous and discrete-time systems, and implementing basic digital filters",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours, and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Assignments 10%, Laboratory 10%, Mid-semester Examination 30%, and Final Examination 50%.",
      "Hours per-semester": "64 hours"
    }
  },
  {
    "year": 4,
    "semester": 1,
    "code": "McEng 4067",
    "title": "Mechatronics lab II",
    "lecture": "0",
    "tutorial": "0",
    "lab": "6",
    "hours": "2",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Mechatronics lab -I",
    "category": "Mechatronics",
    "slug": "mceng-4067-mechatronics-lab-ii"
  },
  {
    "year": 4,
    "semester": 1,
    "code": "McEng 4065",
    "title": "Applied Pneumatics and Hydraulics",
    "lecture": "2",
    "tutorial": "2",
    "lab": "1",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Applied Thermodynamics, Sensor and Actuator",
    "category": "Mechatronics",
    "slug": "mceng-4065-applied-pneumatics-and-hydraulics",
    "detail": {
      "detailCode": "McEng 4065",
      "detailTitle": "Applied Pneumatics and Hydraulics",
      "Pre-requisites": "",
      "Co-requisites": "Regulation and Control I (McEng 3052)",
      "Textbook": [],
      "References": [
        "Pippenger, J. J., Industrial Hydraulics, McGraw-Hill, Tokyo, 1979."
      ],
      "Evaluation": "Individual Assignment: 10 % Mid-semester Exam: 30 % Laboratory Individual/Group Project: 20%",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during project work sessions, except for some unprecedented mishaps."
    }
  },
  {
    "year": 4,
    "semester": 1,
    "code": "McEng 4051",
    "title": "PLC and SCADA control system",
    "lecture": "2",
    "tutorial": "1",
    "lab": "2",
    "hours": "4",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Computer Programming, Analog & digital electronics",
    "category": "Automatic Control and Robotics",
    "slug": "mceng-4051-plc-and-scada-control-system",
    "detail": {
      "detailCode": "McEng 4053",
      "detailTitle": "PLC and SCADA control system",
      "Course Objectives": "Students will be able to Understand the architecture, functions, and industrial relevance of Programmable Logic Controllers (PLC). Develop ladder logic programs using bit logic, timers, counters, and comparison instructions. Interface PLCs with sensors, actuators, I/O modules, and communication systems. Explain SCADA system architecture, components, communication requirements, and applications. Design and implement a basic PLC–SCADA integrated automation system for industrial processes.",
      "Course Description": "This course introduces the principles and applications of PLCs and SCADA systems in industrial automation. It covers PLC hardware, programming techniques, I/O interfacing, timers, counters, and advanced instructions. Students will learn SCADA architecture, communication protocols, human–machine interfaces, and real-time monitoring. Laboratory exercises focus on implementing automation tasks using PLCs and integrating them with SCADA platforms.",
      "Course Outline": "Unit 1: Introduction to PLCs Definition, purpose, and advantages of PLCs; PLC architecture: CPU, memory, power supply, I/O modules; Types of PLCs: modular, compact, micro-PLCs; PLC scan cycle, multitasking, programming languages (IEC 61131-3); Ladder logic fundamentals Unit 2: PLC Programming – Bit Logic & Basic Instructions Input/output symbols and addressing; Logic operations: AND, OR, NOT, NAND, NOR, XOR; Numbering systems & program format; Ladder logic design examples (motor start/stop, multiplexers, simple automation tasks) Unit 3: Timers, Counters & Advanced Instructions On-delay, off-delay, retentive timers; Counters: CTU, CTD, resets; Comparison instructions: EQU, NEQ, GRT, LEQ, LIM; Application examples in industrial automation Unit 4: PLC Hardware – I/O Modules and Power Systems Classification of I/O systems (discrete, analog, special modules); I/O addressing & expansion; Sinking & sourcing; Isolation, filtering, and signal conditioning; Power supply requirements Unit 5: SCADA Systems Definition, evolution, and architecture of SCADA; SCADA communication networks & protocols; HMI development, alarms, trending & reporting; Applications: power systems, manufacturing, water treatment, petroleum, process industries; Integration of PLC with SCADA",
      "Pre-requisites": "EcEg 1052 - Computer Programming, McEng 3041 - Analog & digital electronics",
      "Co-Requisite": "",
      "Textbook": [
        "“PLC and Industrial application”, MadhuchhandanGupts and SamarjitSen Gupta, pernram international pub. (Indian) Pvt. Ltd.,201",
        "Ronald L Krutz, “Securing SCADA System”, Wiley Publication."
      ],
      "References": [
        "Gary Dunning,” Introduction to Programmable Logic Controllers”, Thomson,2nd Edition. John W Webb, Ronald A Reis, “Programmable Logic Controllers: Principles and Application”, PHI Learning, New Delhi, 5th Edition Stuart A Boyer, “SCADA Supervisory Control and Data Acquisition”, ISA, 4th Revised edition."
      ],
      "Teaching Methods": "Lectures supported by tutorials, Laboratory exercises and Assignments.",
      "Laboratory Exercises": "Interfacing lamps, switches, and sensors with PLC Timers and counters implementation Set/Reset operations Motor control: DOL & star-delta starter using PLC Temperature sensing using RTD Thermal ON/OFF automation PLC–SCADA communication (read/write operations) SCADA parameter monitoring & control Alarm annunciation Real-time trending and reporting Temperature monitoring and control via SCADA.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours, and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps",
      "Evaluation": "Assignments 10%, Laboratory 20%, Mid-semester Examination 30%, and Final Exam 40%",
      "Hours per-semester": ""
    }
  },
  {
    "year": 4,
    "semester": 2,
    "code": "McEng 4062",
    "title": "Research Methods and Presentation",
    "lecture": "2",
    "tutorial": "0",
    "lab": "0",
    "hours": "3",
    "credit": "2",
    "ects": "3",
    "prerequisite": "None",
    "category": "Mechatronics",
    "slug": "mceng-4062-research-methods-and-presentation",
    "detail": {
      "detailCode": "McEng 4062",
      "detailTitle": "Research Methods and Presentation",
      "Course Objectives": "The course is intended to impart knowledge and skills required for research:",
      "Course Outline": "Research formulation and design: Motivation and objectives – Research methods vs. Methodology. Types of research – Descriptive vs Analytical, Applied vs Fundamental, Quantitative vs Qualitative, Conceptual vs Empirical, concept of applied and basic research process, criteria of good research. Defining and formulating the research problem: selecting the problem, necessity of defining the problem, importance of literature review in defining a problem, literature review-primary and secondary sources, reviews, monograph, patents, research databases, web as a source, searching the web, critical literature review, identifying gap areas from literature and research database, development of working hypothesis. Data collection and analysis: Accepts of method validation, observation and collection of data, methods of data collection, sampling methods, data processing and analysis strategies and tools, data analysis with statically package (Sigma STAT, SPSS for student t-test, ANOVA, etc.), hypothesis testing. Activities on writing Skills – Structure and presentation of different types of writing – technical report writing/ different Steps in writing report, layout of the research report, types of reports, – planning for writing – mechanics of writing a research report, precautions for writing and improving one’s writing, research reports, Conclusions. Activities on Presentation Skills: Oral presentations (individual and group) through JAM sessions /seminars/ PPTs and written presentations through posters /projects/ reports /e-mails/ assignments etc.",
      "Pre-requisites": "None",
      "Co-Requisite": "",
      "Textbook": [
        "Garg, B.L., Karadia, R., Agarwal, F. and Agarwal, U.K.,200",
        "An introduction to Research Methodology, RBSA Publishers. Kothari, C.R.,199",
        "Research Methodology: Methods and Techniques. New Age International. 418p. Effective Technical Communication by M Asharaf Rizvi. McGraw Hill Education (India) Pvt. Ltd. 2nd Edition Academic Writing: A Handbook for International Students by Stephen Bailey, Routledge, 5th Edition."
      ],
      "References": [
        "Sinha, S.C. and Dhiman, A.K.,200",
        "Research Methodology, Ess Ess Publications. 2 volumes. Trochim, W.M.K.,200",
        "Research Methods: the concise knowledge base, Atomic Dog Publishing. 270p. Wadehra, B.L.200",
        "Law relating to patents, trademarks, copyright designs and geographical indications. Universal Law Publishing. Technical Communication by Paul V. Anderson.200",
        "Cengage Learning pvt. Ltd. New Delhi. Professional Communication by Aruna Koneru, McGraw Hill Education (India) Pvt. Ltd, 2016."
      ],
      "Teaching Methods": "Lectures; Demonstrations; Individual presentation.",
      "Evaluation": "Continuous Evaluation systems 50% Final exam 50%",
      "Hours per-semester": ""
    }
  },
  {
    "year": 4,
    "semester": 2,
    "code": "McEng 4052",
    "title": "Introduction to Artificial Intelligence and Machine learning",
    "lecture": "2",
    "tutorial": "1",
    "lab": "2",
    "hours": "4",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Object oriented programming with python, Probability and Statistics",
    "category": "Automatic Control and Robotics",
    "slug": "mceng-4052-introduction-to-artificial-intelligence-and-machine-learning",
    "detail": {
      "detailCode": "McEng 4052",
      "detailTitle": "Introduction to Artificial Intelligence and Machine Learning",
      "Course Objectives": "Upon successful completion, students will be able to: Explain the principles of AI and intelligent agents in the context of robotics and automation. Apply classical and heuristic search algorithms to robotic navigation and problem-solving tasks. Represent and reason with knowledge for intelligent decision-making in mechatronic systems. Use probabilistic reasoning and Bayesian networks for sensor fusion and uncertainty handling. Implement basic machine learning algorithms for classification, prediction, and control. Apply AI techniques to robotics, machine vision, intelligent machines, and industrial automation.",
      "Course Description": "This course provides an applied introduction to Artificial Intelligence (AI) with a strong focus on robotics, automation, intelligent control, and real-time decision-making in mechatronic systems. Students learn AI search algorithms, knowledge representation, reasoning under uncertainty, machine learning fundamentals, and intelligent agent design. Emphasis is placed on practical applications such as robotic path planning, autonomous decision-making, machine vision, predictive maintenance, and intelligent manufacturing systems. Laboratory sessions use Python, MATLAB, and simulation tools to implement AI algorithms in real-world mechatronics scenarios.",
      "Course Outline": "Chapter 1: Foundations of AI for Mechatronics AI concepts, intelligent agents, and environments Structure of agents for robotics and automation Problem-solving agents and real-time decision-making Applications in robotics, manufacturing, smart systems Chapter 2: Search Algorithms for Robotics & Automation Problem spaces and state representation Uninformed search: BFS, DFS, iterative deepening Heuristic search: hill climbing, best-first, A* Constraint satisfaction and local search Robotic path planning and navigation algorithms Chapter 3: Knowledge Representation & Reasoning for Intelligent Systems Propositional and first-order logic Forward and backward chaining Knowledge bases for automation and diagnostics Reasoning under uncertainty Bayesian networks for sensor fusion and fault detection Chapter 4: Machine Learning Fundamentals for Mechatronics What is learning? Types of learning Learning from examples, decision trees Supervised and unsupervised learning Introduction to neural networks Applications: predictive maintenance, quality inspection, anomaly detection Chapter 5: Intelligent Systems, Expert Systems & Industrial AI Expert systems and rule-based reasoning Knowledge acquisition and explanation Intelligent agents and autonomous machines AI in industrial automation, testing systems, and smart manufacturing Chapter 6: Advanced AI Applications in Robotics & Machine Vision Robotic path planning using AI algorithms Computer vision for real-time systems Object detection, face recognition, fingerprint recognition Genetic algorithms for optimization AI-enabled robotic manipulation and inspection",
      "Pre-requisites": "McEng 3062 - Introduction to Mechatronics Systems, EcEg 1052 - Computer programming",
      "Co-Requisite": "",
      "Textbook": [
        "Mishkoff, H C. “Understanding Artificial Intelligence”, Sams Understanding Series, Howard W. Sams & Co Inc., USA,200",
        "Charniak, E & Mcdermott, D. “Introduction to Artificial Intelligence”, Addison- Wesley Longman Inc., USA, 2nd ed.199",
        "Rafael Gonzalez and Richard Woods “Digital Signal Processing”, Prentice Hall, ISBN: 0201180758, 2nd edition, 2002."
      ],
      "References": [
        "Elaine Rich, “Artificial Intelligence”, McGraw-Hill, Third edition,200",
        "M.W.Richaugh, “Artificial Intelligence, A knowledge based approach”, PWS Rent Publishing Boston,199",
        "Nils J.Nilsson, “Artificial Intelligence”, Morgan Kaufman publishers, 2007."
      ],
      "Teaching Methods": "Lectures supported by tutorials, Laboratory exercises and Assignments.",
      "Laboratory Exercises": "Implementing searching sorting techniques by programming and experiencing intelligent searching and optimization techniques by MATLAB Toolboxes. Case study of real time machine vision applications by Lab VIEW / MATLAB.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours, and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Assignments 10%, Laboratory 10%, Mid-semester Examination 30%, and Final Examination 50%.",
      "Hours per-semester": "64 hours"
    }
  },
  {
    "year": 4,
    "semester": 2,
    "code": "McEng 4060",
    "title": "Applied Embedded System",
    "lecture": "2",
    "tutorial": "1",
    "lab": "2",
    "hours": "4",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Sensors and Actuator, Instrumentation and Measurement, Computer programming",
    "category": "",
    "slug": "mceng-4060-applied-embedded-system",
    "detail": {
      "detailCode": "McEng 4060",
      "detailTitle": "Applied Embedded system",
      "Course Objectives": "This course is designed to provide Mechatronics Engineering students with a comprehensive and applied understanding of embedded system design, integrating the principles of microprocessors, microcontrollers, and real-time embedded applications. The course emphasizes system-level thinking, hardware–software co-design, and hands-on implementation. By the end of the course, students will be able to: Understand the architecture, operation, and programming of modern microcontrollers and embedded processors. Integrate sensors, actuators, and communication peripherals in embedded control systems. Apply programming skills in C and embedded C using industry-standard development tools and IDEs. Design real-time embedded applications incorporating multitasking, interrupts, and real-time operating systems. Analyze, debug, and optimize embedded systems for performance, power, and reliability. Develop complete embedded projects that combine hardware and software for real-world applications in robotics, IoT, and automation.",
      "Course Description": "This course introduces the fundamentals and practical applications of embedded system design. It covers processor architectures, peripheral interfacing, real-time systems, and hardware–software integration. Students learn to design, program, and test embedded applications using microcontrollers such as ARM Cortex, PIC, and Arduino-based systems. The course blends theoretical foundations with project-based learning, ensuring graduates can implement complete embedded solutions for mechatronic systems.",
      "Course Outline": "Unit I: Introduction to Embedded Systems and Architecture Functional blocks of embedded systems; Processor types: CISC, RISC, ARM Cortex; Embedded design flow and life cycle; Embedded hardware units and development environments (Keil, STM32CubeIDE, Arduino IDE); Hardware–software co-design concepts Unit II: Microcontrollers and Programming Fundamentals Overview of 8051, PIC, and ARM architectures; Memory organization, instruction sets, addressing modes; Programming in Assembly and C; Interfacing digital I/O, timers, and interrupts; Debugging and simulation tools Unit III: Peripheral Interfacing and Communication Systems Analog and digital interfaces (ADC, DAC); Interfacing sensors and actuators; Communication protocols: UART, SPI, I²C, CAN; Wireless communication: Bluetooth, Wi-Fi, and IoT basics; Practical applications in data acquisition and motor control Unit IV: Real-Time Systems and RTOS Fundamentals Multitasking and context switching; Interrupt service routines and latency management; RTOS components and scheduling models (FreeRTOS); Inter-task communication: semaphores and queues; Case studies: automotive control, industrial automation Unit V: Embedded System Design and Integration Hardware/software partitioning; PCB design basics and prototyping; Power management, safety, and reliability; Debugging and system verification; Documentation and testing standards Unit VI: Capstone Project and Documentation Group-based design of a complete embedded project; Integration of sensors, actuators, and wireless communication; Project documentation, report writing, and presentation",
      "Pre-requisites": "McEng3041 - Analog and Digital Electronics",
      "Co-Requisite": "",
      "Textbook": [
        "Daniel w.lewis,”Embedded system design”, John Wiley,200",
        "Frank Vahid, Tony givargis, “Embedded system design- A unified hardware & software introduction”, wiley India pvt ltd.,201",
        "P.Rajkamal, “Embedded system- Architecture, programming and design”, Tata McGraw Hill Publishing Co. Ltd., 2012."
      ],
      "References": [
        "Daniel D Galsi, Frank vahid, sanju narayan, jie gong, “specification and design of embedded system”, pearson education,201",
        "Heath steve, “Embedded systemsdesign”, newness,200",
        "Grhan Moore and cyliax, “Real Time programming: A guide to 32 bit Embedded Devlopment”, Addison Wesley – longman, 1998."
      ],
      "Teaching Methods": "Lectures with multimedia presentations Laboratory demonstrations using microcontroller kits (STM32, Arduino, ESP32) Simulation and debugging sessions Mini-projects and case studies Continuous assessment through design reviews and quizzes",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours, and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Assignments 10%, Project work 10%, Mid-semester Examination 30%, and Final Examination 50%.",
      "Hours per-semester": "64 hours"
    }
  },
  {
    "year": 4,
    "semester": 2,
    "code": "McEng 4066",
    "title": "Mechatronics Lab-III",
    "lecture": "0",
    "tutorial": "0",
    "lab": "6",
    "hours": "2",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Mechatronics Lab-II",
    "category": "Mechatronics",
    "slug": "mceng-4066-mechatronics-lab-iii"
  },
  {
    "year": 4,
    "semester": 2,
    "code": "McEng 4032",
    "title": "Mechatronic Systems Reliability &Maintenance",
    "lecture": "2",
    "tutorial": "2",
    "lab": "0",
    "hours": "2",
    "credit": "2",
    "ects": "3",
    "prerequisite": "Mechatronics Lab-II",
    "category": "Mechanics",
    "slug": "mceng-4032-mechatronic-systems-reliability-maintenance"
  },
  {
    "year": 4,
    "semester": 2,
    "code": "McEng 4068",
    "title": "Mechatronics System Design Project",
    "lecture": "2",
    "tutorial": "1",
    "lab": "2",
    "hours": "5",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Mechatronics System Design",
    "category": "",
    "slug": "mceng-4068-mechatronics-system-design-project"
  },
  {
    "year": 4,
    "semester": 2,
    "code": "McEng 4054",
    "title": "Introduction to Robotics",
    "lecture": "2",
    "tutorial": "1",
    "lab": "2",
    "hours": "4",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Mechatronics System Design",
    "category": "Automatic Control and Robotics",
    "slug": "mceng-4054-introduction-to-robotics",
    "detail": {
      "detailCode": "McEng 4054",
      "detailTitle": "Introduction to Robotics",
      "Course Objectives": "Upon successful completion, students will be able to: Explain the fundamental concepts, applications, and industrial relevance of robotics. Identify and describe mechanical, electrical, and electronic components of robotic systems. Model and analyze robot motion using coordinate frames, transformations, and kinematics. Integrate sensors and actuators into functional robotic subsystems. Implement introductory robot control and programming using microcontrollers or PLCs. Apply basic machine vision techniques for robotic perception and automation tasks.",
      "Course Description": "This course provides an applied, industry-oriented introduction to robotics for Mechatronics Engineering. Students learn the structure, operation, and control of robotic systems with a strong emphasis on hands-on experimentation, simulation, and real-world industrial applications. Topics include robot anatomy, actuation, sensing, spatial transformations, forward and inverse kinematics, introductory robot control, and microcontroller/PLC-based actuation. The course concludes with an applied introduction to machine vision for robotic perception and automation. Students gain practical skills relevant to manufacturing, automation, robotics integration, and Industry 4.0 environments.",
      "Pre-requisites": "McEng 4031 - Machine Elements, McEng 3062 - Introduction to Mechatronics Systems",
      "Co-Requisite": "",
      "Textbook": [
        "Sathya Ranjan Deb, robotics Technology & flexible Automation Sixth edition, Tata Mcgraw-Hill Publication,200",
        "Gorden M.Dair, Industrial Robotics, PHI198",
        "K.S.Fu, R.C.Gonzalez, C.S.G.Lee, Robotics: Sensing, Vision& Intelligence, Tata Mcgraw-Hill Publication,198",
        "John.J.Craig, Introduction to Robotics: Mechanics & control, Second edition-200",
        "M.P.Groover, Industrial robotics- Technology, programming and Applications, McGraw- Hill,1986."
      ],
      "References": [
        "Introduction to Robotics, by O. Khatib and K. Kolarov, Latest edition. Robot dynamics and Control, by M. W. Spong and M. Vidyasagar, Wiley & Sons, Latest Edition. Robotics and Automation: An introduction to Cams, Mechanisms, and Robotics, by D. Tesar and S. Todunoglu. Robot Analysis: The Mechanics of Serial and Parallel Manipulators, by Lung-Wen Tsai, John Wiley & Sons."
      ],
      "Teaching Methods": "Application-oriented lectures Hands-on laboratory sessions (mandatory) Tutorials and problem-solving Mini-projects and case studies",
      "Laboratory Exercises": "Robot kinematics verification using simulation tools (MATLAB / Python / RoboDK). Programming a robotic arm for pick-and-place. Sensor integration exercises (encoder reading, IR/ultrasonic distance measurement). Image acquisition and processing using OpenCV or MATLAB. Object detection and simple visual-servoing demo. Mini-project: Complete a small industrial task using robotics + vision.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours, and 100% attendance during practical laboratory sessions, except for some unprecedented mishaps.",
      "Evaluation": "Assignments: 10% Laboratory work: 20% Mid-semester exam: 20% Final exam: 50%",
      "Hours per-semester": "64 hours"
    }
  },
  {
    "year": 5,
    "semester": 1,
    "code": "McEng 5061",
    "title": "Industrial Internship",
    "lecture": "0",
    "tutorial": "0",
    "lab": "45",
    "hours": "15",
    "credit": "15",
    "ects": "30",
    "prerequisite": "Senior standing",
    "category": "",
    "slug": "mceng-5061-industrial-internship"
  },
  {
    "year": 5,
    "semester": 2,
    "code": "McEng 5062",
    "title": "Principle of innovation & Entrepreneurship",
    "lecture": "2",
    "tutorial": "0",
    "lab": "2",
    "hours": "2",
    "credit": "2",
    "ects": "3",
    "prerequisite": "None",
    "category": "",
    "slug": "mceng-5062-principle-of-innovation-entrepreneurship",
    "detail": {
      "detailCode": "McEng 5062",
      "detailTitle": "Principle of innovation & entrepreneurship",
      "Course Objectives": "The course is intended to equip the student with Entrepreneurial skills, the setting up of SSI’s, market evaluation; Knowledge and skill for the description of manufacturing processes, machinery requirements, system design of SSI; Ability for identification of small industry and product market.",
      "Course Description": "Introduction to entrepreneurship; Innovation; Entrepreneurial process; Creativity in recognizing business opportunities, characteristics of exceptional business opportunities; Packaging up business opportunities; Overview of the business plan; The entrepreneurial mind; The entrepreneurial team; Resource issues for entrepreneurs; Being entrepreneurial in larger organizations; Introduction to financing of entrepreneurial ventures: selecting type of business, planning and organizing capital, requirements and sources, basic accounting, location and layout, employee relations.",
      "Course Outline": "Introduction to Entrepreneurship: Local and global business environments. Key Aspects of Launching Entrepreneurial Business Ventures: Marketing research; Human resources; Sales and revenue projections; Business plan; Financing options; Marketing; Legal issues. Managing an Ongoing Business Venture: Sales and revenue projections; Marketing; Information technology; Financial analysis; Human relations management; Social and ethical aspects. Alternative Approaches to Starting a New Business Venture: Startup from scratch; Buy-outs; Franchises; Advantages and disadvantages of alternatives. Preparation of a Business Plan. Sources of Start-up and Growth Debt and Equity Capital",
      "Pre-requisites": "None",
      "Co-requisites": "",
      "References": [
        "Allen, Kathleen R., Growing and Managing an Entrepreneurial Business, 1st Edition. Houghton-Mifflin Company,199",
        "Adams, Paul E., Fail Proof Your Business: Beat the Odds and be Successful, (Available at Amazon.Com)"
      ],
      "Teaching Methods": "Lectures, and Case study presentations. Industrial visits",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during project presentation sessions, except for some unprecedented mishaps.",
      "Evaluation": "Projects 30%, Mid-semester Examination 30%, and Final Examination 40%."
    }
  },
  {
    "year": 5,
    "semester": 2,
    "code": "McEng 5032",
    "title": "Industrial Management & Engineering Economics",
    "lecture": "2",
    "tutorial": "3",
    "lab": "0",
    "hours": "4",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Economics",
    "category": "Mechanics",
    "slug": "mceng-5032-industrial-management-engineering-economics",
    "detail": {
      "detailCode": "McEng 5034",
      "detailTitle": "Industrial management and engineering economics",
      "Course Objectives": "The course enables students to understand basic principles/concepts of: Industrial management and organization; Industrial plant design; Effective material management; Management and resource allocation; and Engineering economy.",
      "Course Description": "Basic management concepts and industrial organization; Work environment; Plant design; Materials management; Forecasting techniques; Basics of accounting principles; Project management; Financial evaluation.",
      "Course Outline": "Basic Management Concepts and Industrial Organization: Introduction to management; Functions of management; Organizational structure; Basics of productivity. Plant Design: Basics of plant Layout; Study of Plant Layout; Ergonomics and Industrial Safety. Forecasting: Meaning and use of forecasting; Forecasting techniques. Materials Management: Purchasing; Inventory control. Project Management and Resource Allocation: Work breakdown structure; Project organization, Network scheduling; Projects crashing; Resource allocation, Project risks. Investment Evaluation: Total investment costs; Projects financing; Financial evaluations. Basic Accounting Principles & Budgeting Fundamentals: Classification of accounts; Accounting concepts; Accounting statements; Budgets and budgetary control.",
      "Pre-requisites": "Ecob-1011 Economics",
      "Co-Requisite": "",
      "Textbook": [
        "Daniel Kitaw, Industrial Management and Engineering Economy"
      ],
      "References": [
        "Riggs James L. Production Systems: Planning, Analysis & Control, New York: John Wiley & Sons Inc.197",
        "Mikell P. Groover, Automation, Production systems, and Computer-Integrated Manufacturing , 2nd Edition, Asia, Pearson Education, 2001 Moore, James M. Plant Layout and Design, New York ; Macmillan Company, 1962 Muther , Richard Systematic Layout Planning, London, Industrial International Limited, 1962 Turner, Joe H. Mize, Kenneth E. Case, Introduction to Industrial and System Engineering, Prentice Hall Inc., Englewood Cliffs, New Jersey,1978 Kurtz, Max P.E., Hand Book of Industrial Management, New York: McGraw Hill Inc., 1984, 19 Peter Atrill & Eddie McLaney, Accounting and Finance for Non –specialist, New Delhi:, Prentice Hall of India, 2001"
      ],
      "Teaching Methods": "Lectures supported by tutorials, Assignments, and Industrial visits.",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; 100% attendance during practical work sessions, except for some unprecedented mishaps; and Presence during industrial visit/ visits.",
      "Evaluation": "Continuous Evaluation systems 50% Final exam 50%"
    }
  },
  {
    "year": 5,
    "semester": 2,
    "code": "McEng 507x",
    "title": "Elective",
    "lecture": "2",
    "tutorial": "0",
    "lab": "1",
    "hours": "4",
    "credit": "2",
    "ects": "3",
    "prerequisite": "",
    "category": "",
    "slug": "mceng-507x-elective"
  },
  {
    "year": 5,
    "semester": 2,
    "code": "McEng 5060",
    "title": "Mechatronics Lab IV",
    "lecture": "0",
    "tutorial": "0",
    "lab": "6",
    "hours": "2",
    "credit": "3",
    "ects": "5",
    "prerequisite": "Applied pneumatic and Hydraulic, Mechatronics Lab III",
    "category": "Mechatronics",
    "slug": "mceng-5060-mechatronics-lab-iv"
  },
  {
    "year": 5,
    "semester": 2,
    "code": "McEng 5064",
    "title": "Mechatronics Lab V",
    "lecture": "0",
    "tutorial": "0",
    "lab": "6",
    "hours": "2",
    "credit": "3",
    "ects": "5",
    "prerequisite": "PLC & SCADA, Introduction robotics, Mechatronics Lab III",
    "category": "Mechatronics",
    "slug": "mceng-5064-mechatronics-lab-v",
    "detail": {
      "detailCode": "McEng 4066",
      "detailTitle": "Mechatronics Lab V:",
      "Course Objectives": "Students will be able to: Implement robotic arm control and kinematics. Develop machine vision applications for automation. Apply AI/ML algorithms to mechatronic data. Integrate IoT and cloud-based monitoring. Build intelligent automation prototypes. Demonstrate system-level integration of robotics, AI, and embedded systems.",
      "Course Description": "This advanced laboratory course introduces students to robotics, machine vision, AI/ML, and smart automation. Each lab unit includes simple, small-scale projects tailored for BSc-level students, ensuring practical exposure without overwhelming complexity. The course culminates in a capstone project integrating robotics, vision, AI, and IoT for Industry 4.0 readiness.",
      "Pre-requisites": "McEng 4064 – Mechatronics Laboratory I, McEng 4064 – Mechatronics Laboratory II",
      "Co-Requisite": "",
      "Teaching Methods": "Robotics labs with kinematics and trajectory planning Vision experiments with simple detection tasks AI/ML tutorials with small datasets Embedded systems labs with microcontrollers and TinyML demos Capstone projects integrating robotics, AI, vision, and IoT",
      "Attendance Requirement": "Minimum of 75% attendance during lecture hours; and 100% attendance during project work sessions, except for some unprecedented mishaps.",
      "Evaluation": "Each Laboratory Exercise 10%. Final grade 100% (Lab exercise grades converted to 100%)",
      "Hours per-semester": "112 hrs"
    }
  },
  {
    "year": 5,
    "semester": 2,
    "code": "McEng 5066",
    "title": "Bachelor Thesis",
    "lecture": "0",
    "tutorial": "3",
    "lab": "15",
    "hours": "6",
    "credit": "6",
    "ects": "12",
    "prerequisite": "Senior standing",
    "category": "",
    "slug": "mceng-5066-bachelor-thesis"
  }
];

export function getCourse(slug: string) {
  return curriculumCourses.find((course) => course.slug === slug);
}
