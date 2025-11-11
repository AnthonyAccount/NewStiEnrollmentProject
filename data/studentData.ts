import { Student, StudentStatus } from '../types';

// This data is used once to seed the database
export const initialStudentDataForSeed: any[] = [
  // 1st Year BSIT Section 101 -> sectionId: 1
  { id: 1, studentIdNo: '2000446911', name: 'Wilfred Ike Ju Agustin', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 2, studentIdNo: '2000459201', name: 'Jasmen Jade Corcoro Alcano', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 3, studentIdNo: '2000472139', name: 'Zerk Clyde Sy Camporedondo', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 4, studentIdNo: '2000470535', name: 'Brylle Andrei Balagat Castro', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 5, studentIdNo: '2000348633', name: 'James Carter Bongguyanicatahum', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 6, studentIdNo: '2000368396', name: 'Jhon Carl Cebrian', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 7, studentIdNo: '2000462345', name: 'Joven Mark Largosa Dayag', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 8, studentIdNo: '2000452538', name: 'Lenard Jade Blanco Galaura', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 9, studentIdNo: '2000466768', name: 'Kenlloyd Debalos Laojare', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 10, studentIdNo: '2000458582', name: 'Raymond David Te Laurente', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 11, studentIdNo: '2000449545', name: 'Eric Busano Ligaya', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 12, studentIdNo: '2000446804', name: 'Faustino Delima Madagmit', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 13, studentIdNo: '2000467186', name: 'Ronen Uzziel Labesores Magdadaro', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 14, studentIdNo: '2000467920', name: 'Kyzl Esparcia Manacio', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 15, studentIdNo: '2000466563', name: 'Noel Bedua Necesario', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 16, studentIdNo: '2000470528', name: 'Noel Shin Sacedor Nuyles', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 17, studentIdNo: '2000460902', name: 'Julius Excel Ypanto Oro', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 18, studentIdNo: '2000437240', name: 'Arian Jomari Bernales Relano', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 19, studentIdNo: '2000459930', name: 'Kathrina Juaban Remo', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 20, studentIdNo: '2000447792', name: 'Edcel Mac Rodilla Serrano', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 21, studentIdNo: '2000448886', name: 'Marlouie Tano Sularta', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 22, studentIdNo: '2000454774', name: 'Jay Canoy Sumalinog', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 23, studentIdNo: '2000345769', name: 'Renzo David Montecino Tajo', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 24, studentIdNo: '2000469343', name: 'Joshua Bryan Patayan Talledo', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 25, studentIdNo: '2000468809', name: 'Ameer Jad Tanghal Tando', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  
  // 1st Year BSIT Section 102 -> sectionId: 2
  { id: 26, studentIdNo: '2000465538', name: 'Liej Llamas Alba', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 27, studentIdNo: '2000469655', name: 'Anavel Villasencio Bayato', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 28, studentIdNo: '2000450234', name: 'Rudy John Jala Belec', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 29, studentIdNo: '2000472424', name: 'Edrianne James Espinosa Bucog', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 30, studentIdNo: '2000472509', name: 'Andrei Bryant Balagat Castro', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 31, studentIdNo: '2000471949', name: 'Nash Hugo Darantinao', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 32, studentIdNo: '2000337450', name: 'Jonas Cañada Fernandez', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 33, studentIdNo: '2000471800', name: 'Lieur Zechariah Cadiz Jamillarin', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 34, studentIdNo: '2000471819', name: 'James Patrick Griengo Pie', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 35, studentIdNo: '2000473312', name: 'Francis Felix Operiano Uy', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 36, studentIdNo: '2000475812', name: 'Angelo Mendoza Gutierrez', courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },

  // 1st Year BSCS Section 101 -> sectionId: 3
  { id: 37, studentIdNo: '2000444086', name: 'Crystal Amor Balios Sirilan', courseId: 'BSCS', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 3 },
  { id: 38, studentIdNo: '2000459602', name: 'John Carlo Magusara Miral', courseId: 'BSCS', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 3 },
  { id: 39, studentIdNo: '2000465413', name: 'Cyroe Zuñiga Cagas', courseId: 'BSCS', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 3 },
  
  // 1st Year ACT Section 101 -> sectionId: 5
  { id: 40, studentIdNo: '2000459147', name: 'Kathlyn Miezl Boco Persigas', courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 5 },
  { id: 41, studentIdNo: '2000466528', name: 'Mary Rose Teves Tongcayadan', courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 5 },
  { id: 42, studentIdNo: '2000400714', name: 'Trasha Anne Gutierrez Ondez', courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 5 },
  { id: 43, studentIdNo: '2000459541', name: 'Acmad Macatipon Pamlian', courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 5 },
  { id: 44, studentIdNo: '2000449708', name: 'Joshua Flores Alaba', courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 5 },

  // 2nd Year BSIT Section 201 -> sectionId: 4
  { id: 45, studentIdNo: '2000248181', name: 'Larr Antoine Dalangin Baldecañas', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 46, studentIdNo: '2000389793', name: 'Jan Marco Balazuela Barebe', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 47, studentIdNo: '2000402201', name: 'Ivan Mae Dellosa Barrios', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 48, studentIdNo: '2000414527', name: 'Franz Endrina Batiancila', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 49, studentIdNo: '2000390748', name: 'James Matthew Monterde Bohol', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 50, studentIdNo: '2000401282', name: 'Benjamin Ii Sayud Cabrera', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 51, studentIdNo: '2000414236', name: 'Raisen Versoza Cadavez', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 52, studentIdNo: '2000412695', name: 'Christian Bryle Navarro Casia', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 53, studentIdNo: '2000401331', name: 'Jessa Mae Canoy Casinginan', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 54, studentIdNo: '2000411164', name: 'Christian Bantiling Cuesta', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 55, studentIdNo: '2000393155', name: 'Jerald Arbuso Dasillo', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 56, studentIdNo: '2000413920', name: 'James Kurt Calunsag Dimacali', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 57, studentIdNo: '2000403746', name: 'Zedrick Amuan Dullano', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 58, studentIdNo: '2000420069', name: 'Robrace Ladura Dumapias', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 59, studentIdNo: '2000411626', name: 'Yance Oliver Margate Ermac', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 60, studentIdNo: '2000406635', name: 'Vince Clark Dubria Gamale', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 61, studentIdNo: '2000419990', name: 'James Michael Angalan Gaña', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 101, studentIdNo: '2020-00101', name: 'Althea Garcia', courseId: 'BSIT', yearLevel: 4, status: StudentStatus.Graduated, grades: {}, enrolledSubjects: [], isActive: false, enrollmentDetails: null, graduationDetails: { schoolYear: '2023-2024', semester: 'Second Semester' } },
  { id: 102, studentIdNo: '2020-00102', name: 'Brandon Lee', courseId: 'BSCS', yearLevel: 4, status: StudentStatus.Graduated, grades: {}, enrolledSubjects: [], isActive: false, enrollmentDetails: null, graduationDetails: { schoolYear: '2023-2024', semester: 'Second Semester' } },
  { id: 103, studentIdNo: '2022-00103', name: 'Catherine Dizon', courseId: 'ACT', yearLevel: 2, status: StudentStatus.Graduated, grades: {}, enrolledSubjects: [], isActive: false, enrollmentDetails: null, graduationDetails: { schoolYear: '2024-2025', semester: 'First Semester' } },
  { id: 104, studentIdNo: '2019-00104', name: 'David Santos', courseId: 'BSIT', yearLevel: 4, status: StudentStatus.Graduated, grades: {}, enrolledSubjects: [], isActive: false, enrollmentDetails: null, graduationDetails: { schoolYear: '2022-2023', semester: 'Summer' } },
  { id: 105, studentIdNo: '2020-00105', name: 'Elaine Gomez', courseId: 'BSCpE', yearLevel: 4, status: StudentStatus.Graduated, grades: {}, enrolledSubjects: [], isActive: false, enrollmentDetails: null, graduationDetails: { schoolYear: '2023-2024', semester: 'First Semester' } },
  
  // Sample Returnee Students from past years
  { id: 106, studentIdNo: '2018-00106', name: 'Frank Miller', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: { 'CITE1004': 2.0, 'CITE1003': 1.5, 'GEDC1002': 2.5, 'CITE1006': 3.0, 'COSC1002': 2.75 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2018-2019', semester: 'Second Semester' }, sectionId: null },
  { id: 107, studentIdNo: '2019-00107', name: 'Grace Hopper', courseId: 'BSCS', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: { 'CS110': 1.0, 'CS111': 1.25, 'MATH110': 2.0 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2019-2020', semester: 'First Semester' }, sectionId: null },
  { id: 108, studentIdNo: '2020-00108', name: 'Ivy Chen', courseId: 'BSHM', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: { 'CTHC1003': 1.5, 'CTHC1004': 2.0 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2020-2021', semester: 'Second Semester' }, sectionId: null },
  { id: 109, studentIdNo: '2021-00109', name: 'Jack Daniels', courseId: 'BSTM', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: { 'CTHC1003': 2.25, 'CTHC1007': 3.0, 'TOUR1003': 1.75 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2021-2022', semester: 'First Semester' }, sectionId: null },
  { id: 110, studentIdNo: '2018-00110', name: 'Karen White', courseId: 'BSIT', yearLevel: 3, status: StudentStatus.NotEnrolled, grades: { 'CITE1004': 1.0, 'CITE1003': 1.0, 'CITE1006': 1.5, 'COSC1003': 2.0, 'CITE1011': 2.5 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2018-2019', semester: 'First Semester' }, sectionId: null },
  { id: 111, studentIdNo: '2022-00111', name: 'Leo King', courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: { 'CITE1004': 1.75, 'CITE1003': 2.0 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2022-2023', semester: 'Second Semester' }, sectionId: null },
];

// This is now empty, as data will be fetched from Firebase.
export const studentData: Student[] = [];
