import { ClassSchedule } from '../types';

// Used for one-time database seeding
export const initialClassScheduleDataForSeed: any[] = [
  // Schedule for BSIT-101 (Section ID: 1), 1st Semester, SY 2025-2026
  {
    id: 1,
    sectionId: 1,
    subjectCode: 'CITE1004', // Introduction to Computing
    instructorName: 'Ms. A. Dela Cruz',
    day: 'Monday',
    startTime: '07:30',
    endTime: '09:00',
    roomId: 5, // ComLab 1
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  {
    id: 2,
    sectionId: 1,
    subjectCode: 'CITE1003', // Computer Programming 1
    instructorName: 'Mr. B. Reyes',
    day: 'Monday',
    startTime: '10:30',
    endTime: '12:00',
    roomId: 6, // ComLab 2
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  {
    id: 3,
    sectionId: 1,
    subjectCode: 'GEDC1002', // The Contemporary World
    instructorName: 'Mrs. C. Santos',
    day: 'Tuesday',
    startTime: '09:00',
    endTime: '10:30',
    roomId: 1, // Room 101
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
   {
    id: 4,
    sectionId: 1,
    subjectCode: 'PHED1005', // P.E./PATHFIT 1
    instructorName: 'Mr. D. Garcia',
    day: 'Friday',
    startTime: '13:00',
    endTime: '14:00',
    roomId: 15, // AVR Room
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
   {
    id: 5,
    sectionId: 1,
    subjectCode: 'GEDC1016', // Purposive Communication
    instructorName: 'Ms. E. Lim',
    day: 'Wednesday',
    startTime: '08:00',
    endTime: '09:30',
    roomId: 2, // Room 102
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },

  // Schedule for BSCS-101 (Section ID: 3), 1st Semester, SY 2025-2026
  {
    id: 6,
    sectionId: 3,
    subjectCode: 'CS111', // Programming Fundamentals
    instructorName: 'Mr. B. Reyes',
    day: 'Wednesday',
    startTime: '13:00',
    endTime: '14:30',
    roomId: 7, // ComLab 3
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  {
    id: 7,
    sectionId: 3,
    subjectCode: 'MATH110', // Calculus I
    instructorName: 'Mr. F. Mendoza',
    day: 'Thursday',
    startTime: '10:00',
    endTime: '12:00',
    roomId: 3, // Room 103
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
   // Schedule for BSIT-201 (Section ID: 4), 1st Semester, SY 2025-2026
  {
    id: 8,
    sectionId: 4,
    subjectCode: 'COSC1003', // Data Structures and Algorithms
    instructorName: 'Mr. B. Reyes',
    day: 'Tuesday',
    startTime: '13:00',
    endTime: '14:30',
    roomId: 8, // ComLab 4
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
   {
    id: 9,
    sectionId: 4,
    subjectCode: 'COSC1008', // Platform Technology (Operating Systems)
    instructorName: 'Ms. A. Dela Cruz',
    day: 'Friday',
    startTime: '09:00',
    endTime: '10:30',
    roomId: 8, // ComLab 4
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
];

// This is now empty, as data will be fetched from Firebase.
export const initialClassScheduleData: ClassSchedule[] = [];
