import { Section, Room } from '../types';

export const initialSectionDataForSeed: any[] = [
    { id: 1, name: 'BSIT-101', courseId: 'BSIT', yearLevel: 1, capacity: 30, roomId: 1 },
    { id: 2, name: 'BSIT-102', courseId: 'BSIT', yearLevel: 1, capacity: 30, roomId: 2 },
    { id: 3, name: 'BSCS-101', courseId: 'BSCS', yearLevel: 1, capacity: 30, roomId: 3 },
    { id: 4, name: 'BSIT-201', courseId: 'BSIT', yearLevel: 2, capacity: 40, roomId: 9 },
    { id: 5, name: 'ACT-101', courseId: 'ACT', yearLevel: 1, capacity: 30, roomId: 5 },
    { id: 6, name: 'BSCpE-401', courseId: 'BSCpE', yearLevel: 4, capacity: 35, roomId: 10 },
    { id: 7, name: 'TVL-ICT-11A', courseId: 'TVL-ICT', yearLevel: 11, capacity: 30, roomId: 6 },
];

export const initialRoomDataForSeed: any[] = [
    // 1st Floor
    { id: 1, name: 'Room 101', type: 'Lecture', capacity: 45 },
    { id: 2, name: 'Room 102', type: 'Lecture', capacity: 45 },
    { id: 3, name: 'Room 103', type: 'Lecture', capacity: 45 },
    { id: 4, name: 'Room 104', type: 'Lecture', capacity: 45 },
    // 2nd Floor
    { id: 5, name: 'ComLab 1', type: 'Laboratory', capacity: 30 },
    { id: 6, name: 'ComLab 2', type: 'Laboratory', capacity: 30 },
    { id: 7, name: 'ComLab 3', type: 'Laboratory', capacity: 35 },
    { id: 8, name: 'ComLab 4', type: 'Laboratory', capacity: 30 },
    // 3rd Floor
    { id: 9, name: 'Room 301', type: 'Lecture', capacity: 45 },
    { id: 10, name: 'Room 302', type: 'Lecture', capacity: 45 },
    { id: 11, name: 'Room 303', type: 'Lecture', capacity: 45 },
    { id: 12, name: 'Room 304', type: 'Lecture', capacity: 45 },
    { id: 13, name: 'Physics Laboratory', type: 'Laboratory', capacity: 30 },
    { id: 14, name: 'Chemistry Laboratory', type: 'Laboratory', capacity: 30 },
    // 4th Floor
    { id: 15, name: 'AVR Room', type: 'Other', capacity: 100 },
    { id: 16, name: 'Room 401', type: 'Lecture', capacity: 45 },
    { id: 17, name: 'Room 402', type: 'Lecture', capacity: 45 },
    { id: 18, name: 'Room 403', type: 'Lecture', capacity: 45 },
    { id: 19, name: 'Room 404', type: 'Lecture', capacity: 45 },
    { id: 20, name: 'Room 405', type: 'Lecture', capacity: 45 },
    // 5th Floor
    { id: 21, name: 'Kitchen Area (HTM)', type: 'Other', capacity: 40 },
    { id: 22, name: 'Dining Area', type: 'Other', capacity: 60 },
];

// These are now empty as data is fetched from Firebase
export const initialSectionData: Section[] = [];
export const initialRoomData: Room[] = [];
