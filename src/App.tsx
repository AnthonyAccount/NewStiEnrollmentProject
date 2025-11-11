import React, { useState, useCallback, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './views/Dashboard';
import BaccalaureatePrograms from './views/StudentsList';
import StudentDetail from './views/StudentDetail';
import Welcome from './views/Welcome';
import LandingPage from './views/LandingPage';
import Prospectus from './views/Prospectus';
import StudentGradesView from './views/StudentGradesView';
import EditStudentModal from './components/EditStudentModal';
import EnrollmentStatusModal from './components/EnrollmentStatusModal';
import SeniorHighSchool from './views/SeniorHighSchool';
import IrregularStudentsList from './views/IrregularStudentsList';
import Admissions from './views/Admissions';
import StudentGrades from './views/StudentGrades';
import SchedulingManagement from './views/SchedulingManagement';
import ClassScheduleView from './views/ClassSchedule';
import ArchivedItems from './views/ArchivedItems';
import RAFViewer from './views/RAFViewer';
import RAFViewerSHS from './views/RAFViewerSHS';
import Reports from './views/Reports';
import GradeUploadModal from './components/GradeUploadModal';
import FacultyScheduleList from './views/FacultyScheduleList';
import FacultyDetailView from './views/FacultyDetailView';
import UserManagement from './views/UserManagement';
import { studentData as initialStudentData } from './data/studentData';
import { initialUserData } from './data/userData';
import { initialSectionData, initialRoomData } from './data/schedulingData';
import { initialClassScheduleData } from './data/classScheduleData';
import { Student, StudentStatus, EnrollmentDetails, Section, Room, ClassSchedule, Subject, StudentGrade, User } from './types';
import { curriculumData } from './data/curriculumData';
import { PrintIcon } from './components/icons';

interface RAFModalProps {
    isOpen: boolean;
    onClose: () => void;
    student: Student | null;
}

const RAFModal: React.FC<RAFModalProps> = ({ isOpen, onClose, student }) => {
    if (!isOpen || !student) return null;

    const enrolledSubjectsDetails: Subject[] = [];
    const curriculum = curriculumData.find(c => c.courseId === student.courseId);
    if (curriculum) {
        for (const code of student.enrolledSubjects) {
            for (const year of curriculum.years) {
                for (const semester of year.semesters) {
                    const subject = semester.subjects.find(s => s.code === code);
                    if (subject) {
                        enrolledSubjectsDetails.push(subject);
                        break;
                    }
                }
            }
        }
    }

    const totalUnits = enrolledSubjectsDetails.reduce((sum, subject) => sum + subject.units, 0);
    const tuitionFee = totalUnits * 1500;
    const miscFees = 5000;
    const otherFees = 2500;
    const totalAssessment = tuitionFee + miscFees + otherFees;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
            <div id="enrolled-subjects-printable" className="bg-white rounded-lg shadow-xl w-full max-w-2xl flex flex-col max-h-[90vh]">
                <div className="p-6 border-b print:hidden">
                    <h2 className="text-2xl font-bold text-blue-900">Registration and Assessment Form (RAF)</h2>
                    <p className="text-sm text-gray-600">Viewing RAF for {student.name}</p>
                </div>

                <div className="p-6 flex-grow overflow-y-auto">
                    <div className="print-header hidden print:block text-center mb-4">
                        <h1 className="text-xl font-bold">STI College Davao</h1>
                        <h2 className="text-lg">Registration and Assessment Form (RAF)</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                            <span className="font-semibold text-gray-600">Student: </span>
                            <span className="text-gray-900">{student.name}</span>
                        </div>
                        <div>
                            <span className="font-semibold text-gray-600">Student ID: </span>
                            <span className="text-gray-900">{student.studentIdNo}</span>
                        </div>
                        <div>
                            <span className="font-semibold text-gray-600">Program: </span>
                            <span className="text-gray-900">{student.courseId} - Year {student.yearLevel}</span>
                        </div>
                        <div>
                            <span className="font-semibold text-gray-600">Term: </span>
                            <span className="text-gray-900">
                                {student.enrollmentDetails?.semester}, S.Y. {student.enrollmentDetails?.schoolYear}
                            </span>
                        </div>
                    </div>

                    <div className="border rounded-lg overflow-hidden mt-4">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                                <tr>
                                    <th className="px-4 py-3 font-semibold tracking-wider">Code</th>
                                    <th className="px-4 py-3 font-semibold tracking-wider">Description</th>
                                    <th className="px-4 py-3 font-semibold tracking-wider text-center">Units</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {enrolledSubjectsDetails.map(subject => (
                                    <tr key={subject.code}>
                                        <td className="px-4 py-3 font-mono">{subject.code}</td>
                                        <td className="px-4 py-3">{subject.description}</td>
                                        <td className="px-4 py-3 text-center font-semibold">{subject.units}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-gray-100 font-bold">
                                <tr>
                                    <td colSpan={2} className="px-4 py-3 text-right text-gray-800">Total Units</td>
                                    <td className="px-4 py-3 text-center text-gray-800">{totalUnits}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                     <div className="mt-6">
                        <h3 className="text-lg font-bold text-gray-800 mb-2">Assessment of Fees</h3>
                        <div className="border rounded-lg overflow-hidden">
                            <table className="w-full text-sm">
                                <tbody className="divide-y divide-gray-200">
                                    <tr className="bg-white"><td className="px-4 py-2">Tuition Fee ({totalUnits} units @ ₱1,500.00)</td><td className="px-4 py-2 text-right font-mono">₱{tuitionFee.toFixed(2)}</td></tr>
                                    <tr className="bg-gray-50"><td className="px-4 py-2">Miscellaneous Fees</td><td className="px-4 py-2 text-right font-mono">₱{miscFees.toFixed(2)}</td></tr>
                                    <tr className="bg-white"><td className="px-4 py-2">Other Fees</td><td className="px-4 py-2 text-right font-mono">₱{otherFees.toFixed(2)}</td></tr>
                                </tbody>
                                <tfoot className="bg-gray-100 font-bold text-gray-800">
                                    <tr><td className="px-4 py-3 text-right">Total Assessment</td><td className="px-4 py-3 text-right font-mono text-base">₱{totalAssessment.toFixed(2)}</td></tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-gray-50 border-t rounded-b-lg flex justify-end items-center space-x-3 print:hidden">
                    <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 font-semibold rounded-lg hover:bg-blue-200 transition text-sm">
                        <PrintIcon className="w-4 h-4" />
                        Print
                    </button>
                    <button onClick={onClose} className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition text-sm">
                        Close
                    </button>
                </div>
            </div>
            <style>{`
                @media print {
                    body > *:not(#enrolled-subjects-printable) {
                        display: none;
                    }
                    #enrolled-subjects-printable, #enrolled-subjects-printable * {
                        visibility: visible;
                    }
                    #enrolled-subjects-printable {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        box-shadow: none !important;
                        border: none !important;
                        max-height: none;
                    }
                }
            `}</style>
        </div>
    );
};

const generateUniqueStudentId = (existingStudents: Student[]): string => {
    let newId: string;
    let isUnique = false;
    const existingIds = new Set(existingStudents.map(s => s.studentIdNo));

    while (!isUnique) {
        const randomPart1 = String(Math.floor(100 + Math.random() * 900)).padStart(3, '0');
        const randomPart2 = String(Math.floor(100 + Math.random() * 900)).padStart(3, '0');
        newId = `20000-${randomPart1}-${randomPart2}`;
        if (!existingIds.has(newId)) {
            isUnique = true;
        }
    }
    return newId;
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [view, setView] = useState('welcome');
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [students, setStudents] = useState<Student[]>(initialStudentData);
  const [users, setUsers] = useState<User[]>(initialUserData);
  const [sections, setSections] = useState<Section[]>(initialSectionData);
  const [rooms, setRooms] = useState<Room[]>(initialRoomData);
  const [schedules, setSchedules] = useState<ClassSchedule[]>(initialClassScheduleData);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedInstructor, setSelectedInstructor] = useState<{name: string, schoolYear: string, semester: string} | null>(null);
  const [studentToEdit, setStudentToEdit] = useState<Student | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [studentToEnroll, setStudentToEnroll] = useState<Student | null>(null);
  const [isEnrollmentModalOpen, setIsEnrollmentModalOpen] = useState(false);
  const [studentToViewRAF, setStudentToViewRAF] = useState<Student | null>(null);
  const [isRAFModalOpen, setIsRAFModalOpen] = useState(false);
  const [isGradeUploadModalOpen, setIsGradeUploadModalOpen] = useState(false);
  const [headerTitle, setHeaderTitle] = useState('');
  
  useEffect(() => {
    setHeaderTitle('');
  }, [view]);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setView('dashboard');
  }

  const handleLogout = () => {
    setIsAuthenticated(false);
    setView('welcome');
    setSelectedStudent(null);
    setSelectedCourse(null);
  }

  const handleEvaluateStudent = useCallback((student: Student) => {
    setSelectedStudent(student);
    setView('studentDetail');
  }, []);

  const handleViewStudentGrades = useCallback((student: Student) => {
    setSelectedStudent(student);
    setView('studentGradesView');
  }, []);

  const handleViewFacultyDetail = useCallback((instructorName: string, schoolYear: string, semester: string) => {
    setSelectedInstructor({ name: instructorName, schoolYear, semester });
    setView('facultyDetail');
  }, []);
  
  const handleBackToFacultyList = useCallback(() => {
    setSelectedInstructor(null);
    setView('facultyLoad');
  }, []);

  const handleViewRAF = useCallback((student: Student) => {
    setStudentToViewRAF(student);
    setIsRAFModalOpen(true);
  }, []);

  const handleBackToList = useCallback(() => {
    const studentCourse = selectedStudent?.courseId;
    setSelectedStudent(null);
    
    const baccalaureateCourses = ['BSIT', 'BSCS', 'BSCpE', 'ACT', 'BSBA', 'BSA', 'BSTM', 'BSHM', 'BACOMM', 'BMMA', 'BSMT', 'BSCrim'];
    const shsCourses = ['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'];

    if (baccalaureateCourses.includes(studentCourse || '')) {
      setView('students'); // 'students' now routes to the BaccalaureatePrograms view
      return;
    }
    
    if (shsCourses.includes(studentCourse || '')) {
      setView('seniorHigh');
      return;
    }

    setView('dashboard'); // fallback
  }, [selectedStudent]);
  
  const handleSaveStudent = useCallback((updatedStudent: Student) => {
    setStudents(prevStudents => 
      prevStudents.map(s => s.id === updatedStudent.id ? updatedStudent : s)
    );

    // Determine the correct list view to return to
    const studentCourse = updatedStudent.courseId;
    const baccalaureateCourses = ['BSIT', 'BSCS', 'BSCpE', 'ACT', 'BSBA', 'BSA', 'BSTM', 'BSHM', 'BACOMM', 'BMMA', 'BSMT', 'BSCrim'];
    const shsCourses = ['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'];
    let targetView = 'dashboard';

    if (baccalaureateCourses.includes(studentCourse)) {
      targetView = 'students';
    } else if (shsCourses.includes(studentCourse)) {
      targetView = 'seniorHigh';
    }

    // Always navigate back to the list view and close the detail view
    setSelectedStudent(null);
    setView(targetView);

    // If student was evaluated (has selected subjects), proceed to the enrollment modal
    if (updatedStudent.status === StudentStatus.Evaluated) {
        setStudentToEnroll(updatedStudent);
        setIsEnrollmentModalOpen(true);
    }
  }, []);
  
  const handleUpdateStudent = useCallback((student: Student) => {
      setStudentToEdit(student);
      setIsEditModalOpen(true);
  }, []);

  const handleSaveEditedStudent = useCallback((updatedStudent: Student) => {
    setStudents(prev => 
        prev.map(s => s.id === updatedStudent.id ? updatedStudent : s)
    );
    setIsEditModalOpen(false);
    setStudentToEdit(null);
    alert("Success! The student's information has been updated.");
  }, []);

  const handleOpenEnrollmentModal = useCallback((student: Student) => {
    setStudentToEnroll(student);
    setIsEnrollmentModalOpen(true);
  }, []);

  const handleSaveEnrollmentStatus = useCallback((studentId: number, status: string, details: EnrollmentDetails | null) => {
    setStudents(prev => 
        prev.map(s => {
            if (s.id === studentId) {
                return { ...s, status: status as StudentStatus, enrollmentDetails: details };
            }
            return s;
        })
    );
    setIsEnrollmentModalOpen(false);
    setStudentToEnroll(null);
    alert('Student enrollment status has been updated.');
  }, []);

  const handleSaveNewStudent = useCallback((newStudentData: Omit<Student, 'id'>) => {
    setStudents(prev => {
        const newId = Math.max(...prev.map(s => s.id)) + 1;
        const studentIdNo = generateUniqueStudentId(prev);
        const newStudent = { ...newStudentData, id: newId, studentIdNo };
        return [...prev, newStudent];
    });
    alert(`Student ${newStudentData.name} has been added to the system.`);
    
    const baccalaureateCourses = ['BSIT', 'BSCS', 'BSCpE', 'ACT', 'BSBA', 'BSA', 'BSTM', 'BSHM', 'BACOMM', 'BMMA', 'BSMT', 'BSCrim'];
    const shsCourses = ['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'];

    if (baccalaureateCourses.includes(newStudentData.courseId)) {
        setView('students');
    } else if (shsCourses.includes(newStudentData.courseId)) {
        setView('seniorHigh');
    }
  }, []);

  const handleReEnrollStudent = useCallback((updatedStudent: Student) => {
    setStudents(prevStudents =>
      prevStudents.map(s => (s.id === updatedStudent.id ? updatedStudent : s))
    );
    alert(`Student ${updatedStudent.name} has been re-evaluated and is ready for enrollment.`);
    if (updatedStudent.status === StudentStatus.Evaluated) {
      setStudentToEnroll(updatedStudent);
      setIsEnrollmentModalOpen(true);
    }
  }, []);
  
  const handleAddSection = useCallback((newSection: Omit<Section, 'id'>) => {
    setSections(prev => {
        const newId = prev.length > 0 ? Math.max(...prev.map(s => s.id)) + 1 : 1;
        return [...prev, { ...newSection, id: newId, isArchived: false }];
    });
  }, []);

  const handleUpdateSection = useCallback((updatedSection: Section) => {
    setSections(prev => prev.map(s => s.id === updatedSection.id ? updatedSection : s));
  }, []);
  
  const handleArchiveSection = useCallback((sectionId: number) => {
    setSections(prev => prev.map(s => s.id === sectionId ? { ...s, isArchived: true } : s));
  }, []);

  const handleRestoreSection = useCallback((sectionId: number) => {
    setSections(prev => prev.map(s => s.id === sectionId ? { ...s, isArchived: false } : s));
  }, []);

  const handleAddRoom = useCallback((newRoom: Omit<Room, 'id'>) => {
    setRooms(prev => {
        const newId = prev.length > 0 ? Math.max(...prev.map(r => r.id)) + 1 : 1;
        return [...prev, { ...newRoom, id: newId, isArchived: false }];
    });
    alert(`Room "${newRoom.name}" is added successfully!`);
  }, []);

  const handleUpdateRoom = useCallback((updatedRoom: Room) => {
    setRooms(prev => prev.map(r => r.id === updatedRoom.id ? updatedRoom : r));
  }, []);
  
  const handleArchiveRoom = useCallback((roomId: number) => {
    setRooms(prev => prev.map(r => r.id === roomId ? { ...r, isArchived: true } : r));
  }, []);

  const handleRestoreRoom = useCallback((roomId: number) => {
    setRooms(prev => prev.map(r => r.id === roomId ? { ...r, isArchived: false } : r));
  }, []);

  const handleAddSchedule = useCallback((newSchedule: Omit<ClassSchedule, 'id'>) => {
    setSchedules(prev => {
        const newId = prev.length > 0 ? Math.max(...prev.map(s => s.id)) + 1 : 1;
        return [...prev, { ...newSchedule, id: newId }];
    });
  }, []);

  const handleUpdateSchedule = useCallback((updatedSchedule: ClassSchedule) => {
      setSchedules(prev => prev.map(s => s.id === updatedSchedule.id ? updatedSchedule : s));
  }, []);

  const handleDeleteSchedule = useCallback((scheduleId: number) => {
      setSchedules(prev => prev.filter(s => s.id !== scheduleId));
  }, []);

  const handleUpdateGrades = useCallback((gradesToUpdate: { studentId: number; subjectCode: string; grade: number | null }[]) => {
    setStudents(prevStudents => {
        const studentsCopy = [...prevStudents];
        gradesToUpdate.forEach(({ studentId, subjectCode, grade }) => {
            const studentIndex = studentsCopy.findIndex(s => s.id === studentId);
            if (studentIndex !== -1) {
                const studentToUpdate = { ...studentsCopy[studentIndex] };
                const newGrades: StudentGrade = { ...studentToUpdate.grades };

                if (grade === null) {
                    delete newGrades[subjectCode];
                } else {
                    newGrades[subjectCode] = grade;
                }

                studentsCopy[studentIndex] = {
                    ...studentToUpdate,
                    grades: newGrades,
                };
            }
        });
        return studentsCopy;
    });
  }, []);

  const handleAddUser = useCallback((newUser: Omit<User, 'id'>) => {
    setUsers(prev => {
        const newId = Math.max(...prev.map(u => u.id)) + 1;
        return [...prev, { ...newUser, id: newId }];
    });
  }, []);

  const handleUpdateUser = useCallback((updatedUser: User) => {
      setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
  }, []);

  const renderView = () => {
    if(selectedStudent && view === 'studentDetail') {
        return <StudentDetail student={selectedStudent} onBack={handleBackToList} onSave={handleSaveStudent} />;
    }
    if (selectedStudent && view === 'studentGradesView') {
        return <StudentGradesView student={selectedStudent} onBack={handleBackToList} />;
    }
    if (selectedInstructor && view === 'facultyDetail') {
        return <FacultyDetailView 
                  instructorName={selectedInstructor.name}
                  schoolYear={selectedInstructor.schoolYear}
                  semester={selectedInstructor.semester}
                  schedules={schedules}
                  sections={sections}
                  rooms={rooms}
                  onBack={handleBackToFacultyList} 
                />;
    }
    
    const commonProps: any = {
      students: students,
      onViewStudentGrades: handleViewStudentGrades,
      onEvaluateStudent: handleEvaluateStudent,
      onUpdateStudent: handleUpdateStudent,
      onUpdateEnrollmentStatus: handleOpenEnrollmentModal,
      onViewRAF: handleViewRAF,
    };

    switch (view) {
      case 'dashboard':
        return <Dashboard students={students} setView={setView} />;
      case 'admissions':
        return <Admissions onSetTitle={setHeaderTitle} onSave={handleSaveNewStudent} onUpdate={handleReEnrollStudent} students={students} />;
      case 'students':
        return <BaccalaureatePrograms {...commonProps} />;
      case 'seniorHigh':
        return <SeniorHighSchool {...commonProps} />;
      case 'irregular':
        return <IrregularStudentsList {...commonProps} />;
      case 'studentGrades':
        return <StudentGrades 
                  students={students} 
                  handleUpdateGrades={handleUpdateGrades}
                  onOpenGradeUploadModal={() => setIsGradeUploadModalOpen(true)}
                />;
      case 'reports':
        return <Reports students={students} />;
      case 'scheduling':
        return <SchedulingManagement 
                  sections={sections.filter(s => !s.isArchived)} 
                  rooms={rooms.filter(r => !r.isArchived)} 
                  students={students}
                  onAddSection={handleAddSection}
                  onUpdateSection={handleUpdateSection}
                  onArchiveSection={handleArchiveSection}
                  onAddRoom={handleAddRoom}
                  onUpdateRoom={handleUpdateRoom}
                  onArchiveRoom={handleArchiveRoom}
                />;
      case 'classSchedule':
        return <ClassScheduleView
                  sections={sections}
                  rooms={rooms}
                  schedules={schedules}
                  onAddSchedule={handleAddSchedule}
                  onUpdateSchedule={handleUpdateSchedule}
                  onDeleteSchedule={handleDeleteSchedule}
                />;
      case 'facultyLoad':
        return <FacultyScheduleList
                  schedules={schedules}
                  onViewFaculty={handleViewFacultyDetail}
                />;
      case 'archivedItems':
        return <ArchivedItems
                  archivedSections={sections.filter(s => s.isArchived)}
                  archivedRooms={rooms.filter(r => r.isArchived)}
                  onRestoreSection={handleRestoreSection}
                  onRestoreRoom={handleRestoreRoom}
                />;
      case 'userManagement':
          return <UserManagement users={users} onAddUser={handleAddUser} onUpdateUser={handleUpdateUser} />;
      case 'rafViewer':
        return <RAFViewer 
                  students={students}
                  sections={sections}
                  rooms={rooms}
                  schedules={schedules}
               />;
      case 'rafViewerSHS':
        return <RAFViewerSHS 
                  students={students}
                  sections={sections}
                  rooms={rooms}
                  schedules={schedules}
               />;
      case 'prospectus':
        return <Prospectus />;
      default:
        return <Dashboard students={students} setView={setView} />;
    }
  };

  const getHeaderTitle = () => {
    if (headerTitle) {
        return headerTitle;
    }
    if(selectedStudent && view === 'studentDetail') {
        return `Evaluation: ${selectedStudent.name}`;
    }
     if(selectedStudent && view === 'studentGradesView') {
        return `Grades: ${selectedStudent.name}`;
    }
    if(selectedInstructor && view === 'facultyDetail') {
        return `Instructor Profile: ${selectedInstructor.name}`;
    }
     switch (view) {
      case 'dashboard':
        return 'Dashboard';
      case 'admissions':
        return 'Admissions: New Student Evaluation';
      case 'students':
        return 'Baccalaureate Programs';
      case 'seniorHigh':
        return 'Senior High School';
       case 'irregular':
        return 'Irregular Students (ICT)';
      case 'studentGrades':
        return 'Student Grades Management';
      case 'reports':
        return 'Academic Reports';
      case 'scheduling':
        return 'Scheduling Management';
      case 'classSchedule':
        return 'Class Scheduling';
      case 'facultyLoad':
        return 'Faculty Load & Schedule';
      case 'archivedItems':
        return 'Archived Items';
      case 'userManagement':
          return 'User Management';
      case 'rafViewer':
        return 'Registration Assessment Form - Tertiary';
      case 'rafViewerSHS':
        return 'Registration Assessment Form - SHS';
      case 'prospectus':
        return 'Course Prospectus';
      default:
        return 'STI Enrollment System';
    }
  }

  if (!isAuthenticated) {
    if (view === 'landingPage') {
        return <LandingPage onGoToLogin={() => setView('welcome')} />;
    }
    return <Welcome users={users} onLoginSuccess={handleLoginSuccess} onGoToLandingPage={() => setView('landingPage')} />;
  }


  return (
    <div className="flex h-screen font-sans">
      <Sidebar 
        currentView={view} 
        setView={setView}
        selectedCourse={selectedCourse}
        setSelectedCourse={setSelectedCourse}
        onLogout={handleLogout}
      />
      <main className="flex-1 ml-80 flex flex-col print:ml-0">
        <Header title={getHeaderTitle()} />
        <div className="flex-1 overflow-y-auto bg-blue-50">
          {renderView()}
        </div>
      </main>
      {isEditModalOpen && studentToEdit && (
        <EditStudentModal
          student={studentToEdit}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSaveEditedStudent}
        />
      )}
      {isEnrollmentModalOpen && studentToEnroll && (
        <EnrollmentStatusModal
            student={studentToEnroll}
            isOpen={isEnrollmentModalOpen}
            onClose={() => setIsEnrollmentModalOpen(false)}
            onSave={handleSaveEnrollmentStatus}
        />
      )}
      {isRAFModalOpen && studentToViewRAF && (
        <RAFModal
            student={studentToViewRAF}
            isOpen={isRAFModalOpen}
            onClose={() => setIsRAFModalOpen(false)}
        />
      )}
      {isGradeUploadModalOpen && (
        <GradeUploadModal
            isOpen={isGradeUploadModalOpen}
            onClose={() => setIsGradeUploadModalOpen(false)}
            onSave={handleUpdateGrades}
            students={students}
            sections={sections}
        />
      )}
    </div>
  );
};

export default App;