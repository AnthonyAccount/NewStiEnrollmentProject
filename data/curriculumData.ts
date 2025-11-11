import { Curriculum } from '../types';

export const curriculumData: Curriculum[] = [
  {
    courseId: 'BSIT',
    courseName: 'Bachelor of Science in Information Technology',
    courseCode: 'BSIT',
    totalUnits: 166,
    years: [
      {
        name: 'First Year',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'CITE1004', description: 'Introduction to Computing', units: 3, lec: 2, lab: 1, preRequisites: [] },
              { code: 'CITE1003', description: 'Computer Programming 1 (LEC)', units: 3, lec: 2, lab: 1, preRequisites: [] },
              { code: 'GEDC1002', description: 'The Contemporary World', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'STIC1002', description: 'Euthenics 1', units: 1, lec: 1, lab: 0, preRequisites: [] },
              { code: 'GEDC1016', description: 'Purposive Communication', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'NSTP1008', description: 'National Service Training Program 1', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'PHED1005', description: 'P.E./PATHFIT 1: Movement Competency Training', units: 2, lec: 2, lab: 0, preRequisites: [] },
              { code: 'GEDC1041', description: 'Philippine Popular Culture', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1008', description: 'Understanding the Self', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'CITE1006', description: 'Computer Programming 2', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1003'] },
              { code: 'COSC1002', description: 'Discrete Structures 1 (Discrete Mathematics)', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1010', description: 'Art Appreciation', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'NSTP1010', description: 'National Service Training Program 2', units: 3, lec: 3, lab: 0, preRequisites: ['NSTP1008'] },
              { code: 'PHED1006', description: 'PE/PATHFIT 2: Exercise-based Fitness Activities', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005'] },
              { code: 'GEDC1005', description: 'Mathematics in the Modern World', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1013', description: 'Science, Technology, and Society', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1009', description: 'Ethics', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'INTE1006', description: 'Systems Administration and Maintenance', units: 3, lec: 2, lab: 1, preRequisites: [] },
            ],
          },
        ],
      },
      {
        name: 'Second Year',
        semesters: [
           {
            name: 'First Semester',
            subjects: [
              { code: 'COSC1003', description: 'Data Structures and Algorithms', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1006'] },
              { code: 'GEDC1006', description: 'Readings in Philippine History', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'PHED1007', description: 'P.E./PATHFIT 3: Individual-Dual Sports', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005', 'PHED1006'] },
              { code: 'GEDC1014', description: 'Rizal\'s Life and Works', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'COSC1007', description: 'Human-Computer Interaction', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1004'] },
              { code: 'INTE1015', description: 'IT Elective 1', units: 3, lec: 2, lab: 1, preRequisites: [] },
              { code: 'COSC1001', description: 'Principles of Communication', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'COSC1008', description: 'Platform Technology (Operating Systems)', units: 3, lec: 2, lab: 1, preRequisites: [] },
            ]
           },
           {
            name: 'Second Semester',
            subjects: [
                { code: 'CITE1011', description: 'Information Management', units: 3, lec: 2, lab: 1, preRequisites: ['COSC1003'] },
                { code: 'GEDC1003', description: 'The Entrepreneurial Mind', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'PHED1008', description: 'P.E./PATHFIT 4: Team Sports', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005', 'PHED1006'] },
                { code: 'INTE1005', description: 'Network Technology 1', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1004'] },
                { code: 'INTE1020', description: 'Quantitative Methods', units: 3, lec: 3, lab: 0, preRequisites: ['COSC1002'] },
                { code: 'BUSS1013', description: 'Technopreneurship', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'INTE1021', description: 'Systems Integration and Architecture', units: 3, lec: 2, lab: 1, preRequisites: [] },
                { code: 'INTE1010', description: 'Integrative Programming', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1006'] },
            ]
           }
        ]
      },
       {
        name: 'Third Year',
        semesters: [
           {
            name: 'First Semester',
            subjects: [
                { code: 'CITE1008', description: 'Application Development and Emerging Technologies', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1006'] },
                { code: 'INSY1011', description: 'Advanced Database Systems', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1011'] },
                { code: 'INTE1024', description: 'Event-Driven Programming', units: 3, lec: 2, lab: 1, preRequisites: ['INTE1010'] },
                { code: 'INTE1025', description: 'Data and Digital Communications', units: 3, lec: 3, lab: 0, preRequisites: ['CITE1004'] },
                { code: 'INSY1003', description: 'Professional Issues in Information Systems and Technology', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'INTE1019', description: 'IT Elective 2', units: 3, lec: 2, lab: 1, preRequisites: [] },
                { code: 'INTE1056', description: 'Advanced Systems Integration and Architecture', units: 3, lec: 2, lab: 1, preRequisites: ['INTE1021'] },
            ]
           },
           {
            name: 'Second Semester',
            subjects: [
                { code: 'INTE1083', description: 'Web Systems and Technologies', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1008'] },
                { code: 'INSY1007', description: 'Management Information Systems', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'INTE1031', description: 'IT Capstone Project 1', units: 3, lec: 3, lab: 0, preRequisites: ['INSY1011'] },
                { code: 'INTE1027', description: 'IT Elective 3', units: 3, lec: 2, lab: 1, preRequisites: [] },
                { code: 'GEDC1045', description: 'Great Books', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'INTE1084', description: 'Mobile Systems and Technologies', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1008'] },
                { code: 'INSY1010', description: 'Information Assurance and Security (Cybersecurity)', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1011'] },
            ]
           }
        ]
      },
       {
        name: 'Fourth Year',
        semesters: [
           {
            name: 'First Semester',
            subjects: [
                { code: 'STIC1007', description: 'Euthenics 2', units: 1, lec: 1, lab: 0, preRequisites: ['STIC1002'] },
                { code: 'INTE1039', description: 'IT Capstone Project 2', units: 3, lec: 3, lab: 0, preRequisites: ['INTE1031'] },
                { code: 'INTE1040', description: 'IT ELECTIVE 4', units: 3, lec: 2, lab: 1, preRequisites: [] },
                { code: 'INTE1041', description: 'Computer Graphics Programming', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1006'] },
                { code: 'INTE1013', description: 'IT Service Management', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'INSY1005', description: 'Information Assurance and Security (Data Privacy)', units: 3, lec: 3, lab: 0, preRequisites: ['INSY1010'] },
                { code: 'INTE1030', description: 'Network Technology 2', units: 3, lec: 2, lab: 1, preRequisites: ['INTE1005'] },
            ]
           },
           {
            name: 'Second Semester',
            subjects: [
                { code: 'INTE1043', description: 'IT Practicum (486 hours)', units: 9, lec: 0, lab: 9, preRequisites: [] },
            ]
           }
        ]
      }
    ],
  },
  {
    courseId: 'BSCS',
    courseName: 'Bachelor of Science in Computer Science',
    courseCode: 'BSCS',
    totalUnits: 168,
    years: [
      { name: 'First Year', semesters: [
        { name: 'First Semester', subjects: [
          { code: 'CS110', description: 'Introduction to Computer Science', units: 3, lec: 2, lab: 1, preRequisites: [] },
          { code: 'CS111', description: 'Programming Fundamentals', units: 3, lec: 2, lab: 1, preRequisites: [] },
          { code: 'MATH110', description: 'Calculus I', units: 4, lec: 4, lab: 0, preRequisites: [] },
          { code: 'GED101', description: 'Understanding the Self', units: 3, lec: 3, lab: 0, preRequisites: [] },
          { code: 'GED102', description: 'Purposive Communication', units: 3, lec: 3, lab: 0, preRequisites: [] },
          { code: 'NSTP1', description: 'NSTP 1', units: 3, lec: 3, lab: 0, preRequisites: [] },
          { code: 'PE1', description: 'Physical Education 1', units: 2, lec: 2, lab: 0, preRequisites: [] },
          { code: 'ST101', description: 'Euthenics 1', units: 1, lec: 1, lab: 0, preRequisites: [] },
        ]},
        { name: 'Second Semester', subjects: [
          { code: 'CS120', description: 'Intermediate Programming', units: 3, lec: 2, lab: 1, preRequisites: ['CS111'] },
          { code: 'CS121', description: 'Discrete Structures', units: 3, lec: 3, lab: 0, preRequisites: [] },
          { code: 'MATH120', description: 'Calculus II', units: 4, lec: 4, lab: 0, preRequisites: ['MATH110'] },
          { code: 'GED103', description: 'The Contemporary World', units: 3, lec: 3, lab: 0, preRequisites: [] },
          { code: 'GED104', description: 'Art Appreciation', units: 3, lec: 3, lab: 0, preRequisites: [] },
          { code: 'NSTP2', description: 'NSTP 2', units: 3, lec: 3, lab: 0, preRequisites: ['NSTP1'] },
          { code: 'PE2', description: 'Physical Education 2', units: 2, lec: 2, lab: 0, preRequisites: ['PE1'] },
        ]}
      ]},
      { name: 'Second Year', semesters: [
        { name: 'First Semester', subjects: [
          { code: 'CS210', description: 'Data Structures and Algorithms', units: 3, lec: 2, lab: 1, preRequisites: ['CS120'] },
          { code: 'CS211', description: 'Object-Oriented Programming', units: 3, lec: 2, lab: 1, preRequisites: ['CS120'] },
          { code: 'CS212', description: 'Computer Organization and Architecture', units: 3, lec: 2, lab: 1, preRequisites: ['CS110'] },
          { code: 'MATH210', description: 'Linear Algebra', units: 3, lec: 3, lab: 0, preRequisites: ['MATH120'] },
          { code: 'GED105', description: 'Readings in Philippine History', units: 3, lec: 3, lab: 0, preRequisites: [] },
          { code: 'PE3', description: 'Physical Education 3', units: 2, lec: 2, lab: 0, preRequisites: ['PE2'] },
        ]},
        { name: 'Second Semester', subjects: [
          { code: 'CS220', description: 'Algorithms and Complexity', units: 3, lec: 3, lab: 0, preRequisites: ['CS210'] },
          { code: 'CS221', description: 'Information Management', units: 3, lec: 2, lab: 1, preRequisites: ['CS210'] },
          { code: 'CS222', description: 'Programming Languages', units: 3, lec: 3, lab: 0, preRequisites: ['CS211'] },
          { code: 'GED106', description: 'Ethics', units: 3, lec: 3, lab: 0, preRequisites: [] },
          { code: 'GED107', description: 'Science, Technology, and Society', units: 3, lec: 3, lab: 0, preRequisites: [] },
          { code: 'PE4', description: 'Physical Education 4', units: 2, lec: 2, lab: 0, preRequisites: ['PE3'] },
        ]}
      ]},
      { name: 'Third Year', semesters: [
        { name: 'First Semester', subjects: [
          { code: 'CS310', description: 'Automata Theory and Formal Languages', units: 3, lec: 3, lab: 0, preRequisites: ['CS121'] },
          { code: 'CS311', description: 'Software Engineering 1', units: 3, lec: 2, lab: 1, preRequisites: ['CS221'] },
          { code: 'CS312', description: 'Operating Systems', units: 3, lec: 2, lab: 1, preRequisites: ['CS212'] },
          { code: 'CS313', description: 'Networks and Communications', units: 3, lec: 2, lab: 1, preRequisites: ['CS212'] },
          { code: 'CS-ELEC1', description: 'CS Elective 1', units: 3, lec: 2, lab: 1, preRequisites: [] },
          { code: 'GED108', description: 'Rizal\'s Life and Works', units: 3, lec: 3, lab: 0, preRequisites: [] },
        ]},
        { name: 'Second Semester', subjects: [
          { code: 'CS320', description: 'CS Thesis 1', units: 3, lec: 3, lab: 0, preRequisites: ['CS311'] },
          { code: 'CS321', description: 'Artificial Intelligence', units: 3, lec: 2, lab: 1, preRequisites: ['CS220'] },
          { code: 'CS322', description: 'Software Engineering 2', units: 3, lec: 2, lab: 1, preRequisites: ['CS311'] },
          { code: 'CS-ELEC2', description: 'CS Elective 2', units: 3, lec: 2, lab: 1, preRequisites: [] },
          { code: 'FREE-ELEC1', description: 'Free Elective 1', units: 3, lec: 3, lab: 0, preRequisites: [] },
        ]}
      ]},
      { name: 'Fourth Year', semesters: [
        { name: 'First Semester', subjects: [
          { code: 'CS410', description: 'CS Thesis 2', units: 3, lec: 3, lab: 0, preRequisites: ['CS320'] },
          { code: 'CS411', description: 'Professional Ethics', units: 3, lec: 3, lab: 0, preRequisites: [] },
          { code: 'CS-ELEC3', description: 'CS Elective 3', units: 3, lec: 2, lab: 1, preRequisites: [] },
          { code: 'CS-ELEC4', description: 'CS Elective 4', units: 3, lec: 2, lab: 1, preRequisites: [] },
          { code: 'ST102', description: 'Euthenics 2', units: 1, lec: 1, lab: 0, preRequisites: ['ST101'] },
        ]},
        { name: 'Second Semester', subjects: [
          { code: 'CS420', description: 'Practicum (486 hours)', units: 9, lec: 0, lab: 9, preRequisites: [] },
        ]}
      ]},
    ]
  },
  {
    courseId: 'BSCpE',
    courseName: 'Bachelor of Science in Computer Engineering',
    courseCode: 'BSCpE',
    totalUnits: 180,
    years: [
        { name: 'First Year', semesters: [
            { name: 'First Semester', subjects: [
                { code: 'ENGR1001', description: 'Programming Logic and Design', units: 3, lec: 2, lab: 1, preRequisites: [] },
                { code: 'STIC1002', description: 'Euthenics 1', units: 1, lec: 1, lab: 0, preRequisites: [] },
                { code: 'GEDC1008', description: 'Understanding the Self', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'NSTP1008', description: 'NSTP 1', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'PHED1005', description: 'P.E. 1', units: 2, lec: 2, lab: 0, preRequisites: [] },
                { code: 'ENGR1002', description: 'Calculus 1 (Differential)', units: 4, lec: 4, lab: 0, preRequisites: [] },
                { code: 'ENGR1003', description: 'Chemistry for Engineers', units: 4, lec: 3, lab: 1, preRequisites: [] },
                { code: 'DRWG1001', description: 'Engineering Drawing as a Discipline', units: 2, lec: 1, lab: 1, preRequisites: [] },
            ]},
            { name: 'Second Semester', subjects: [
                { code: 'ENTR1001', description: 'Object-Oriented Programming', units: 3, lec: 2, lab: 1, preRequisites: ['ENGR1001'] },
                { code: 'COSC1002', description: 'Discrete Mathematics', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'GEDC1010', description: 'Art Appreciation', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'NSTP1010', description: 'NSTP 2', units: 3, lec: 3, lab: 0, preRequisites: ['NSTP1008'] },
                { code: 'PHED1006', description: 'P.E. 2', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005'] },
                { code: 'GEDC1016', description: 'Purposive Communication', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'ENGR1006', description: 'Calculus 2 (Integral)', units: 4, lec: 4, lab: 0, preRequisites: ['ENGR1002'] },
                { code: 'ENGR1007', description: 'Physics for Engineers', units: 4, lec: 3, lab: 1, preRequisites: [] },
            ]}
        ]},
        { name: 'Second Year', semesters: [
            { name: 'First Semester', subjects: [
                { code: 'ENGR1008', description: 'Fundamentals of Electrical Circuits', units: 4, lec: 3, lab: 1, preRequisites: ['ENGR1007'] },
                { code: 'CPEC1002', description: 'Digital Logic Design', units: 4, lec: 3, lab: 1, preRequisites: [] },
                { code: 'GEDC1006', description: 'Readings in Philippine History', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'GEDC1014', description: 'Rizal\'s Life and Works', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'PHED1007', description: 'P.E. 3', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1006'] },
                { code: 'CPEC1001', description: 'Differential Equations', units: 3, lec: 3, lab: 0, preRequisites: ['ENGR1006'] },
            ]},
            { name: 'Second Semester', subjects: [
                { code: 'ENGR1012', description: 'Numerical Methods', units: 3, lec: 2, lab: 1, preRequisites: ['CPEC1001'] },
                { code: 'ENGR1013', description: 'Fundamentals of Electronic Circuits', units: 4, lec: 3, lab: 1, preRequisites: ['ENGR1008'] },
                { code: 'ENGR1014', description: 'Data Structures and Algorithms', units: 4, lec: 3, lab: 1, preRequisites: ['ENTR1001'] },
                { code: 'GEDC1003', description: 'The Entrepreneurial Mind', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'PHED1008', description: 'P.E. 4', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1007'] },
                { code: 'BUSS1013', description: 'Technopreneurship', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ]}
        ]},
        { name: 'Third Year', semesters: [
            { name: 'First Semester', subjects: [
                { code: 'CPEC1020', description: 'Computer Architecture and Organization', units: 4, lec: 3, lab: 1, preRequisites: ['CPEC1002'] },
                { code: 'CPEC1021', description: 'Microprocessors', units: 4, lec: 3, lab: 1, preRequisites: ['CPEC1020'] },
                { code: 'ENTR1026', description: 'Data and Digital Communications', units: 4, lec: 3, lab: 1, preRequisites: ['ENGR1013'] },
                { code: 'ENGR1030', description: 'CpE Elective 1', units: 3, lec: 2, lab: 1, preRequisites: [] },
                { code: 'ENGR1031', description: 'Engineering Economics', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ]},
            { name: 'Second Semester', subjects: [
                { code: 'CPEC1022', description: 'Basic Occupational Health and Safety', units: 1, lec: 1, lab: 0, preRequisites: [] },
                { code: 'CNE1010', description: 'CpE Elective 2', units: 3, lec: 2, lab: 1, preRequisites: [] },
                { code: 'CPEC1023', description: 'Introduction to HDL', units: 3, lec: 2, lab: 1, preRequisites: ['CPEC1002'] },
                { code: 'CPEC1024', description: 'CpE Capstone Design 1', units: 2, lec: 2, lab: 0, preRequisites: [] },
                { code: 'CPEC1025', description: 'Methods of Research', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ]}
        ]},
        { name: 'Fourth Year', semesters: [
            { name: 'First Semester', subjects: [
                { code: 'CPEC1030', description: 'Computer Networks and Security', units: 4, lec: 3, lab: 1, preRequisites: ['ENTR1026'] },
                { code: 'CPEC1031', description: 'Operating Systems', units: 3, lec: 2, lab: 1, preRequisites: ['CPEC1020'] },
                { code: 'CPEC1032', description: 'CpE Elective 3', units: 3, lec: 2, lab: 1, preRequisites: [] },
                { code: 'CPEC1033', description: 'Embedded Systems', units: 4, lec: 3, lab: 1, preRequisites: ['CPEC1021'] },
                { code: 'STIC1007', description: 'Euthenics 2', units: 1, lec: 1, lab: 0, preRequisites: ['STIC1002'] },
                { code: 'CPEC1034', description: 'Capstone Design 2', units: 2, lec: 2, lab: 0, preRequisites: ['CPEC1024'] },
            ]},
            { name: 'Second Semester', subjects: [
                { code: 'CPEC1027', description: 'Practicum (240 hours)', units: 6, lec: 0, lab: 6, preRequisites: [] },
            ]}
        ]}
    ]
  },
  {
    courseId: 'ACT',
    courseName: 'Associate in Computer Technology',
    courseCode: 'ACT',
    totalUnits: 88,
    years: [
      {
        name: 'First Year',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'CITE1004', description: 'Introduction to Computing', units: 3, lec: 2, lab: 1, preRequisites: [] },
              { code: 'CITE1003', description: 'Computer Programming 1', units: 3, lec: 2, lab: 1, preRequisites: [] },
              { code: 'STIC1002', description: 'Euthenics 1', units: 1, lec: 1, lab: 0, preRequisites: [] },
              { code: 'GEDC1002', description: 'The Contemporary World', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1005', description: 'Mathematics in the Modern World', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'NSTP1008', description: 'National Service Training Program 1', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'PHED1005', description: 'P.E./PATHFIT 1: Movement Competency Training', units: 2, lec: 2, lab: 0, preRequisites: [] },
              { code: 'GEDC1008', description: 'Understanding the Self', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1003', description: 'The Entrepreneurial Mind', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'CITE1006', description: 'Computer Programming 2', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1003'] },
              { code: 'COSC1002', description: 'Discrete Structures 1 (Discrete Mathematics)', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1009', description: 'Ethics', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'NSTP1010', description: 'National Service Training Program 2', units: 3, lec: 3, lab: 0, preRequisites: ['NSTP1008'] },
              { code: 'PHED1006', description: 'P.E./PATHFIT 2: Exercise-based Fitness Activities', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005'] },
              { code: 'GEDC1016', description: 'Purposive Communication', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1013', description: 'Science, Technology, and Society', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'ACTE001', description: 'ACT Elective 1 (Object-Oriented Programming)', units: 3, lec: 2, lab: 1, preRequisites: [] },
              { code: 'ACTE002', description: 'ACT Elective 2 (Integrative Programming)', units: 3, lec: 2, lab: 1, preRequisites: [] },
            ],
          },
        ],
      },
      {
        name: 'Second Year',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'COSC1003', description: 'Data Structures and Algorithms', units: 3, lec: 2, lab: 1, preRequisites: ['CITE1006'] },
              { code: 'CITE1011', description: 'Information Management', units: 3, lec: 2, lab: 1, preRequisites: [] },
              { code: 'GEDC1010', description: 'Art Appreciation', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'PHED1007', description: 'P.E./PATHFIT 3: Individual-Dual Sports', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005'] },
              { code: 'GEDC1014', description: 'Rizal\'s Life and Works', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'STIC1007', description: 'Euthenics 2', units: 1, lec: 1, lab: 0, preRequisites: ['STIC1002'] },
              { code: 'ACTP1001', description: 'Professional Issues in Computing', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'ACTE003', description: 'ACT Elective 3 (Event-Driven Programming)', units: 3, lec: 2, lab: 1, preRequisites: [] },
              { code: 'ACTE004', description: 'ACT Elective 4 (Web Systems and Technologies)', units: 3, lec: 2, lab: 1, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'ACTPRACT', description: 'ACT Practicum (320 hours)', units: 6, lec: 0, lab: 6, preRequisites: [] },
              { code: 'ACTE005', description: 'ACT Elective 5 (Mobile Systems and Technologies)', units: 3, lec: 2, lab: 1, preRequisites: [] },
              { code: 'ACTE006', description: 'ACT Elective 6 (Game Development)', units: 3, lec: 2, lab: 1, preRequisites: [] },
              { code: 'PHED1008', description: 'P.E./PATHFIT 4: Team Sports', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005'] },
            ],
          },
        ],
      },
    ],
  },
  {
    courseId: 'BSBA',
    courseName: 'Bachelor of Science in Business Administration',
    courseCode: 'BSBA',
    totalUnits: 150,
    years: [ { name: 'First Year', semesters: [ { name: 'First Semester', subjects: [ { code: 'BA101', description: 'Principles of Management', units: 3, lec: 3, lab: 0, preRequisites: [] }, { code: 'MKTG101', description: 'Principles of Marketing', units: 3, lec: 3, lab: 0, preRequisites: [] }, ] }, { name: 'Second Semester', subjects: [ { code: 'FIN101', description: 'Basic Finance', units: 3, lec: 3, lab: 0, preRequisites: [] } ] } ] } ],
  },
  {
    courseId: 'BSA',
    courseName: 'Bachelor of Science in Accountancy',
    courseCode: 'BSA',
    totalUnits: 177,
    years: [ { name: 'First Year', semesters: [ { name: 'First Semester', subjects: [ { code: 'ACC101', description: 'Financial Accounting and Reporting', units: 6, lec: 6, lab: 0, preRequisites: [] } ] } ] } ],
  },
  {
    courseId: 'BSHM',
    courseName: 'Bachelor of Science in Hospitality Management',
    courseCode: 'BSHM',
    totalUnits: 140,
    years: [
      {
        name: 'First Year',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'STIC1002', description: 'Euthenics 1', units: 1, lec: 1, lab: 0, preRequisites: [] },
              { code: 'GEDC1005', description: 'Mathematics in the Modern World', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'NSTP1008', description: 'National Service Training Program 1', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'PHED1005', description: 'P.E./PATHFIT 1: Movement Competency Training', units: 2, lec: 2, lab: 0, preRequisites: [] },
              { code: 'GEDC1006', description: 'Readings in Philippine History', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1008', description: 'Understanding the Self', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'CTHC1003', description: 'Macro Perspective of Tourism and Hospitality', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'CTHC1004', description: 'Risk Management as Applied to Safety, Security, and Sanitation', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'NSTP1010', description: 'National Service Training Program 2', units: 3, lec: 3, lab: 0, preRequisites: ['NSTP1008'] },
              { code: 'PHED1006', description: 'P.E./PATHFIT 2: Exercise-based Fitness Activities', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005'] },
              { code: 'GEDC1016', description: 'Purposive Communication', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'HOSP1002', description: 'Kitchen Essentials and Basic Food Preparation', units: 3, lec: 2, lab: 1, preRequisites: ['CTHC1004'] },
              { code: 'STIC1003', description: 'Computer Productivity Tools', units: 1, lec: 1, lab: 0, preRequisites: [] },
              { code: 'CTHC1006', description: 'Philippine Culture and Tourism Geography', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1003'] },
              { code: 'CTHC1007', description: 'Micro Perspective of Tourism and Hospitality', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1003'] },
            ],
          },
        ],
      },
      {
        name: 'Second Year',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'GEDC1010', description: 'Art Appreciation', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'PHED1007', description: 'P.E./PATHFIT 3: Individual-Dual Sports', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005'] },
              { code: 'HOSP1007', description: 'Hotel Front Office Operations Management', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1007'] },
              { code: 'HOSP1005', description: 'Philippine Regional Cuisines with Food Styling and Design', units: 2, lec: 1, lab: 1, preRequisites: ['HOSP1002'] },
              { code: 'HOSP1008', description: 'Fundamentals in Lodging Operations', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1007'] },
              { code: 'CTHC1010', description: 'Foreign Language 1', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'CTHC1008', description: 'Quality Service Management in Tourism and Hospitality', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'GEDC1009', description: 'Ethics', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'PHED1008', description: 'P.E./PATHFIT 4: Team Sports', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005'] },
              { code: 'GEDC1013', description: 'Science, Technology, and Society', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'HOSP1009', description: 'International Cuisines with Food Styling and Design', units: 2, lec: 1, lab: 1, preRequisites: ['HOSP1002'] },
              { code: 'HOSP1013', description: 'Supply Chain Management in Hospitality Industry', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'HOSP1014', description: 'Fundamentals in Food Service Operations', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1004'] },
              { code: 'CTHC1011', description: 'Introduction to Meetings Incentives, Conferences, and Events Management', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'CTHC1012', description: 'Foreign Language 2', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1010'] },
            ],
          },
        ],
      },
      {
        name: 'Third Year',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'CBMC1001', description: 'Operations Management (TQM)', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1003', description: 'The Entrepreneurial Mind', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1045', description: 'Great Books', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'HOSP1016', description: 'Pastry Arts and Bakery Management', units: 2, lec: 1, lab: 1, preRequisites: ['HOSP1002'] },
              { code: 'HOSP1019', description: 'Applied Business Tools and Technologies in Hospitality', units: 3, lec: 2, lab: 1, preRequisites: ['STIC1003'] },
              { code: 'CTHC1013', description: 'Professional Development and Applied Ethics', units: 3, lec: 3, lab: 0, preRequisites: ['GEDC1009'] },
              { code: 'CTHC1014', description: 'Tourism and Hospitality Marketing', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1003', 'CTHC1007'] },
              { code: 'CTHC1015', description: 'Multicultural Diversity in Workplace for the Tourism Professional', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'CBMC1003', description: 'Strategic Management', units: 3, lec: 3, lab: 0, preRequisites: ['CBMC1001'] },
              { code: 'GEDC1041', description: 'Philippine Popular Culture', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'HOSP1021', description: 'Catering Operations Management', units: 2, lec: 2, lab: 0, preRequisites: [] },
              { code: 'HOSP1022', description: 'Modern Gastronomy with Fusion of Cuisines', units: 2, lec: 2, lab: 0, preRequisites: [] },
              { code: 'HOSP1023', description: 'Ergonomics and Facilities Planning for the Hospitality', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'CTHC1016', description: 'Legal Aspects in Tourism and Hospitality', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'CTHC1017', description: 'Entrepreneurship in Tourism and Hospitality', units: 3, lec: 3, lab: 0, preRequisites: ['GEDC1003'] },
            ],
          },
        ],
      },
      {
        name: 'Fourth Year',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'GEDC1002', description: 'The Contemporary World', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'STIC1007', description: 'Euthenics 2', units: 1, lec: 1, lab: 0, preRequisites: ['STIC1002'] },
              { code: 'GEDC1014', description: 'Rizal\'s Life and Works', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'HOSP1024', description: 'Specialty Cuisine with Food Exhibit', units: 2, lec: 1, lab: 1, preRequisites: [] },
              { code: 'HOSP1025', description: 'Research in Hospitality', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'OJTC1003', description: 'BSHM Practicum (600 hours)', units: 6, lec: 0, lab: 6, preRequisites: [] },
            ],
          },
        ],
      },
    ],
  },
  {
    courseId: 'BSTM',
    courseName: 'Bachelor of Science in Tourism Management',
    courseCode: 'BSTM',
    totalUnits: 140,
    years: [
      {
        name: 'First Year',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'STIC1002', description: 'Euthenics 1', units: 1, lec: 1, lab: 0, preRequisites: [] },
              { code: 'GEDC1005', description: 'Mathematics in the Modern World', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'NSTP1008', description: 'National Service Training Program 1', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'PHED1005', description: 'P.E./PATHFIT 1: Movement Competency Training', units: 2, lec: 2, lab: 0, preRequisites: [] },
              { code: 'GEDC1006', description: 'Readings in Philippine History', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'GEDC1008', description: 'Understanding the Self', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'CTHC1003', description: 'Macro Perspective of Tourism and Hospitality', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'CTHC1004', description: 'Risk Management as Applied to Safety, Security', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'NSTP1010', description: 'National Service Training Program 2', units: 3, lec: 3, lab: 0, preRequisites: ['NSTP1008'] },
              { code: 'PHED1006', description: 'P.E./PATHFIT 2: Exercise-based Fitness Activities', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005'] },
              { code: 'GEDC1016', description: 'Purposive Communication', units: 3, lec: 3, lab: 0, preRequisites: [] },
              { code: 'STIC1003', description: 'Computer Productivity Tools', units: 1, lec: 1, lab: 0, preRequisites: [] },
              { code: 'CTHC1006', description: 'Philippine Culture and Tourism Geography', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1003'] },
              { code: 'CTHC1007', description: 'Micro Perspective of Tourism and Hospitality', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1003'] },
              { code: 'TOUR1003', description: 'Global Culture and Tourism Geography', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ],
          },
        ],
      },
      {
        name: 'Second Year',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
                { code: 'GEDC1010', description: 'Art Appreciation', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'PHED1007', description: 'P.E./PATHFIT 3: Individual-Dual Sports', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005'] },
                { code: 'CTHC1008', description: 'Quality Service Management in Tourism and Hospitality', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'TOUR1007', description: 'Accommodation Operations and Management', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1003', 'CTHC1004'] },
                { code: 'TOUR1008', description: 'Tour and Travel Management', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'CTHC1010', description: 'Foreign Language 1', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'TOUR1009', description: 'Sustainable Tourism', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
                { code: 'GEDC1009', description: 'Ethics', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'PHED1008', description: 'P.E./PATHFIT 4: Team Sports', units: 2, lec: 2, lab: 0, preRequisites: ['PHED1005'] },
                { code: 'GEDC1013', description: 'Science, Technology, and Society', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'TOUR1012', description: 'Tour Planning, Packaging, and Pricing', units: 3, lec: 3, lab: 0, preRequisites: ['TOUR1008'] },
                { code: 'TOUR1014', description: 'Tourism Policy Planning and Development', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'CTHC1011', description: 'Introduction to Meetings Incentives, Conferences, and Events', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'CTHC1012', description: 'Foreign Language 2', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1010'] },
            ],
          },
        ],
      },
      {
        name: 'Third Year',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
                { code: 'CBMC1001', description: 'Operations Management (TQM)', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'GEDC1003', description: 'The Entrepreneurial Mind', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'GEDC1045', description: 'Great Books', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'CTHC1013', description: 'Professional Development and Applied Ethics', units: 3, lec: 3, lab: 0, preRequisites: ['GEDC1009'] },
                { code: 'CTHC1014', description: 'Tourism and Hospitality Marketing', units: 3, lec: 3, lab: 0, preRequisites: ['CTHC1003', 'CTHC1007'] },
                { code: 'CTHC1015', description: 'Multicultural Diversity in Workplace for the Tourism Professional', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'TOUR1016', description: 'Applied Business Tools and Technologies in Tourism', units: 3, lec: 3, lab: 0, preRequisites: ['STIC1003'] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
                { code: 'CBMC1003', description: 'Strategic Management', units: 3, lec: 3, lab: 0, preRequisites: ['CBMC1001'] },
                { code: 'GEDC1041', description: 'Philippine Popular Culture', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'CTHC1016', description: 'Legal Aspects in Tourism and Hospitality', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'CTHC1017', description: 'Entrepreneurship in Tourism and Hospitality', units: 3, lec: 3, lab: 0, preRequisites: ['GEDC1003'] },
                { code: 'TOUR1022', description: 'Travel Writing and Photography', units: 3, lec: 3, lab: 0, preRequisites: ['GEDC1016'] },
                { code: 'TOUR1018', description: 'Professional Tour Guiding', units: 3, lec: 3, lab: 0, preRequisites: ['TOUR1003'] },
                { code: 'TOUR1019', description: 'Transportation Management', units: 3, lec: 3, lab: 0, preRequisites: ['TOUR1008'] },
            ],
          },
        ],
      },
      {
        name: 'Fourth Year',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
                { code: 'GEDC1002', description: 'The Contemporary World', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'STIC1007', description: 'Euthenics 2', units: 1, lec: 1, lab: 0, preRequisites: ['STIC1002'] },
                { code: 'GEDC1014', description: 'Rizal\'s Life and Works', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'TOUR1020', description: 'Airline/Flight Operations Management', units: 3, lec: 3, lab: 0, preRequisites: [] },
                { code: 'TOUR1021', description: 'Research in Tourism', units: 3, lec: 3, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
                { code: 'OJTC1004', description: 'BSTM Practicum (600 hours)', units: 6, lec: 0, lab: 6, preRequisites: [] },
            ],
          },
        ],
      },
    ],
  },
  {
    courseId: 'BACOMM',
    courseName: 'Bachelor of Arts in Communication',
    courseCode: 'BACOMM',
    totalUnits: 142,
    years: [ { name: 'First Year', semesters: [ { name: 'First Semester', subjects: [ { code: 'COMM101', description: 'Introduction to Communication', units: 3, lec: 3, lab: 0, preRequisites: [] } ] } ] } ],
  },
  {
    courseId: 'BMMA',
    courseName: 'Bachelor of Multimedia Arts',
    courseCode: 'BMMA',
    totalUnits: 158,
    years: [ { name: 'First Year', semesters: [ { name: 'First Semester', subjects: [ { code: 'MMA101', description: 'Fundamentals of Multimedia', units: 3, lec: 2, lab: 1, preRequisites: [] } ] } ] } ],
  },
  {
    courseId: 'BSMT',
    courseName: 'Bachelor of Science in Marine Transportation',
    courseCode: 'BSMT',
    totalUnits: 200,
    years: [ { name: 'First Year', semesters: [ { name: 'First Semester', subjects: [ { code: 'NAV101', description: 'Terrestrial Navigation 1', units: 4, lec: 3, lab: 1, preRequisites: [] } ] } ] } ],
  },
  {
    courseId: 'BSCrim',
    courseName: 'Bachelor of Science in Criminology',
    courseCode: 'BSCrim',
    totalUnits: 165,
    years: [ { name: 'First Year', semesters: [ { name: 'First Semester', subjects: [ { code: 'CRIM101', description: 'Introduction to Criminology', units: 3, lec: 3, lab: 0, preRequisites: [] } ] } ] } ],
  },
  {
    courseId: 'TVL-ICT',
    courseName: 'Technical-Vocational-Livelihood - ICT',
    courseCode: 'TVL-ICT',
    totalUnits: 0, // SHS typically doesn't use the 'units' system in the same way
    years: [
      {
        name: 'Grade 11',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'TVL111', description: 'Computer Systems Servicing NC II (Part 1)', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'TVL112', description: 'Empowerment Technologies', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'TVL113', description: 'Oral Communication', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'TVL114', description: 'Komunikasyon at Pananaliksik', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'TVL121', description: 'Computer Systems Servicing NC II (Part 2)', units: 0, lec: 4, lab: 0, preRequisites: ['TVL111'] },
              { code: 'TVL122', description: 'Programming (.NET Technology)', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'TVL123', description: 'Reading and Writing Skills', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'TVL124', description: 'General Mathematics', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
        ],
      },
       {
        name: 'Grade 12',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'TVL211', description: 'Practical Research 1', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'TVL212', description: 'Animation NC II (Part 1)', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'TVL213', description: 'Entrepreneurship', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
                { code: 'TVL221', description: 'Practical Research 2', units: 0, lec: 4, lab: 0, preRequisites: ['TVL211'] },
                { code: 'TVL222', description: 'Animation NC II (Part 2)', units: 0, lec: 4, lab: 0, preRequisites: ['TVL212'] },
                { code: 'TVL223', description: 'Work Immersion/Career Readiness', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
        ],
      },
    ],
  },
  {
    courseId: 'STEM',
    courseName: 'Science, Technology, Engineering, and Mathematics',
    courseCode: 'STEM',
    totalUnits: 0,
    years: [
      {
        name: 'Grade 11',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'STEM111', description: 'Pre-Calculus', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'STEM112', description: 'Basic Calculus', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'STEM113', description: 'General Chemistry 1', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'STEM114', description: 'General Physics 1', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'STEM121', description: 'General Chemistry 2', units: 0, lec: 4, lab: 0, preRequisites: ['STEM113'] },
              { code: 'STEM122', description: 'General Physics 2', units: 0, lec: 4, lab: 0, preRequisites: ['STEM114'] },
              { code: 'STEM123', description: 'General Biology 1', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'STEM124', description: 'Practical Research 1', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
        ],
      },
      {
        name: 'Grade 12',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'STEM211', description: 'General Biology 2', units: 0, lec: 4, lab: 0, preRequisites: ['STEM123'] },
              { code: 'STEM212', description: 'Practical Research 2', units: 0, lec: 4, lab: 0, preRequisites: ['STEM124'] },
              { code: 'STEM213', description: 'Research/Capstone Project', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
           {
            name: 'Second Semester',
            subjects: [
                { code: 'STEM221', description: 'Work Immersion/Career Readiness', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
        ],
      },
    ],
  },
  {
    courseId: 'HUMMS',
    courseName: 'Humanities and Social Sciences',
    courseCode: 'HUMMS',
    totalUnits: 0,
    years: [
      {
        name: 'Grade 11',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'HUMMS111', description: 'Creative Writing', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'HUMMS112', description: 'Introduction to World Religions', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'HUMMS121', description: 'Creative Nonfiction', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'HUMMS122', description: 'Trends, Networks, and Critical Thinking', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
        ],
      },
      {
        name: 'Grade 12',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
               { code: 'HUMMS211', description: 'Community Engagement', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
           {
            name: 'Second Semester',
            subjects: [
                { code: 'HUMMS221', description: 'Work Immersion', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
        ],
      },
    ],
  },
  {
    courseId: 'GAS',
    courseName: 'General Academic Strand',
    courseCode: 'GAS',
    totalUnits: 0,
    years: [
      {
        name: 'Grade 11',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'GAS111', description: 'Humanities 1', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'GAS112', description: 'Social Science 1', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'GAS121', description: 'Applied Economics', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'GAS122', description: 'Organization and Management', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
        ],
      },
      {
        name: 'Grade 12',
        semesters: [
          { name: 'First Semester', subjects: [ { code: 'GAS211', description: 'Disaster Readiness', units: 0, lec: 4, lab: 0, preRequisites: [] } ] },
          { name: 'Second Semester', subjects: [ { code: 'GAS221', description: 'Work Immersion', units: 0, lec: 4, lab: 0, preRequisites: [] } ] },
        ],
      },
    ],
  },
  {
    courseId: 'ABM',
    courseName: 'Accountancy, Business and Management',
    courseCode: 'ABM',
    totalUnits: 0,
    years: [
      {
        name: 'Grade 11',
        semesters: [
          {
            name: 'First Semester',
            subjects: [
              { code: 'ABM111', description: 'Organization and Management', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'ABM112', description: 'Business Math', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
          {
            name: 'Second Semester',
            subjects: [
              { code: 'ABM121', description: 'Principles of Marketing', units: 0, lec: 4, lab: 0, preRequisites: [] },
              { code: 'ABM122', description: 'Fundamentals of Accountancy, Business and Management 1', units: 0, lec: 4, lab: 0, preRequisites: [] },
            ],
          },
        ],
      },
      {
        name: 'Grade 12',
        semesters: [
          { name: 'First Semester', subjects: [ { code: 'ABM211', description: 'Fundamentals of Accountancy, Business and Management 2', units: 0, lec: 4, lab: 0, preRequisites: [] } ] },
          { name: 'Second Semester', subjects: [ { code: 'ABM221', description: 'Work Immersion', units: 0, lec: 4, lab: 0, preRequisites: [] } ] },
        ],
      },
    ],
  },
];