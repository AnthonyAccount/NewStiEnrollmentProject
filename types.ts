// FIX: Removed self-import of `Subject` which caused a name conflict.

export interface Subject {
  code: string;
  description: string;
  units: number;
  lec: number;
  lab: number;
  preRequisites: string[];
}

export interface Semester {
  name: string;
  subjects: Subject[];
}

export interface YearLevel {
  name: string;
  semesters: Semester[];
}

export interface Curriculum {
  courseId: string;
  courseName: string;
  courseCode: string;
  totalUnits: number;
  years: YearLevel[];
}

export interface StudentGrade {
  [subjectCode: string]: number | null;
}

export enum StudentStatus {
  Enrolled = "Enrolled",
  Evaluated = "Evaluated",
  Graduating = "Graduating",
  NotEnrolled = "Not Enrolled",
  Graduated = "Graduated",
}

export interface EnrollmentDetails {
  schoolYear: string;
  semester: string;
}

export interface Student {
  id: string; // Changed to string for Firestore ID
  studentIdNo: string;
  name: string;
  courseId: string;
  yearLevel: number;
  sectionId?: string | null; // Changed to string

  status: StudentStatus;
  grades: StudentGrade;
  enrolledSubjects: string[]; // List of subject codes
  isActive: boolean;
  enrollmentDetails?: EnrollmentDetails | null;
  graduationDetails?: EnrollmentDetails | null;
}

export interface Section {
  id: string; // Changed to string
  name: string;
  courseId: string;
  yearLevel: number;
  capacity: number;
  roomId?: string | null; // Changed to string
  isArchived?: boolean;
}

export interface Room {
  id: string; // Changed to string
  name:string;
  type: 'Lecture' | 'Laboratory' | 'Other';
  capacity: number;
  isArchived?: boolean;
}

export interface ClassSchedule {
  id: string; // Changed to string
  sectionId: string; // Changed to string
  subjectCode: string;
  instructorName: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  startTime: string; // "HH:MM" 24-hour format
  endTime: string;   // "HH:MM" 24-hour format
  roomId: string; // Changed to string
  schoolYear: string;
  semester: 'First Semester' | 'Second Semester';
}

export enum UserRole {
  ProgramHead = 'Program Head',
  AdminAssistant = 'Admin Assistant',
  Registrar = 'Registrar',
  SuperAdmin = 'Super Admin',
}

export interface User {
  id: string; // Changed to string
  email: string; // Changed from username
  password?: string; // Should be hashed in a real app
  role: UserRole;
  isActive: boolean;
}
