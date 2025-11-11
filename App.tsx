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
// FIX: Changed import to a named import to resolve module resolution error.
import { GradeUploadModal } from './components/GradeUploadModal';
import FacultyScheduleList from './views/FacultyScheduleList';
import FacultyDetailView from './views/FacultyDetailView';
import UserManagement from './views/UserManagement';
import { onAuthStateChangedListener, signOutUser } from './firebase/authService';
import { seedDatabase, getCollection, addData, updateData, deleteData } from './firebase/firestoreService';
import { Student, StudentStatus, EnrollmentDetails, Section, Room, ClassSchedule, Subject, StudentGrade, User } from './types';
import { curriculumData } from './data/curriculumData';
import { PrintIcon } from './components/icons';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [view, setView] = useState('welcome');
    const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
    const [students, setStudents] = useState<Student[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [sections, setSections] = useState<Section[]>([]);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [schedules, setSchedules] = useState<ClassSchedule[]>([]);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    const [selectedInstructor, setSelectedInstructor] = useState<{ name: string, schoolYear: string, semester: string } | null>(null);
    const [studentToEdit, setStudentToEdit] = useState<Student | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [studentToEnroll, setStudentToEnroll] = useState<Student | null>(null);
    const [isEnrollmentModalOpen, setIsEnrollmentModalOpen] = useState(false);
    const [studentToViewRAF, setStudentToViewRAF] = useState<Student | null>(null);
    const [isRAFModalOpen, setIsRAFModalOpen] = useState(false);
    const [isGradeUploadModalOpen, setIsGradeUploadModalOpen] = useState(false);
    const [headerTitle, setHeaderTitle] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Seed database on first load if collections are empty
        seedDatabase();

        const unsubscribeAuth = onAuthStateChangedListener((user) => {
            setIsAuthenticated(!!user);
            if (!user) {
                setIsLoading(false);
                setView('welcome');
            }
        });

        const unsubscribeStudents = getCollection('students', (data) => setStudents(data as Student[]));
        const unsubscribeUsers = getCollection('users', (data) => setUsers(data as User[]));
        const unsubscribeSections = getCollection('sections', (data) => setSections(data as Section[]));
        const unsubscribeRooms = getCollection('rooms', (data) => setRooms(data as Room[]));
        const unsubscribeSchedules = getCollection('schedules', (data) => setSchedules(data as ClassSchedule[]));

        // Simulate initial loading time
        setTimeout(() => setIsLoading(false), 1500);

        return () => {
            unsubscribeAuth();
            unsubscribeStudents();
            unsubscribeUsers();
            unsubscribeSections();
            unsubscribeRooms();
            unsubscribeSchedules();
        };
    }, []);

    useEffect(() => {
        setHeaderTitle('');
    }, [view]);

    const handleLoginSuccess = () => {
        setIsAuthenticated(true);
        setView('dashboard');
    }

    const handleLogout = async () => {
        await signOutUser();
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
        // This can now directly render the RAF view component for better integration
        setSelectedStudent(student);
        if (['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'].includes(student.courseId)) {
            setView('rafViewerSHS');
        } else {
            setView('rafViewer');
        }
    }, []);


    const handleBackToList = useCallback(() => {
        const studentCourse = selectedStudent?.courseId;
        setSelectedStudent(null);
        const baccalaureateCourses = curriculumData.filter(c => !c.courseCode.startsWith('TVL') && !c.courseCode.startsWith('SHS')).map(c => c.courseId);
        const shsCourses = ['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'];

        if (baccalaureateCourses.includes(studentCourse || '')) {
            setView('students');
        } else if (shsCourses.includes(studentCourse || '')) {
            setView('seniorHigh');
        } else {
            setView('dashboard');
        }
    }, [selectedStudent]);

    const handleSaveStudent = useCallback(async (updatedStudentData: Student) => {
        const { id, ...dataToSave } = updatedStudentData;
        await updateData('students', id, dataToSave);
        
        setSelectedStudent(null);
        const baccalaureateCourses = curriculumData.filter(c => !c.courseCode.startsWith('TVL') && !c.courseCode.startsWith('SHS')).map(c => c.courseId);
        setView(baccalaureateCourses.includes(dataToSave.courseId) ? 'students' : 'seniorHigh');

        if (dataToSave.status === StudentStatus.Evaluated) {
            setStudentToEnroll(updatedStudentData);
            setIsEnrollmentModalOpen(true);
        }
    }, []);
    
    const handleUpdateStudent = useCallback((student: Student) => {
        setStudentToEdit(student);
        setIsEditModalOpen(true);
    }, []);

    const handleSaveEditedStudent = useCallback(async (updatedStudent: Student) => {
        const { id, ...data } = updatedStudent;
        await updateData('students', id, data);
        setIsEditModalOpen(false);
        setStudentToEdit(null);
        alert("Success! The student's information has been updated.");
    }, []);

    const handleOpenEnrollmentModal = useCallback((student: Student) => {
        setStudentToEnroll(student);
        setIsEnrollmentModalOpen(true);
    }, []);

    const handleSaveEnrollmentStatus = useCallback(async (studentId: string, status: string, details: EnrollmentDetails | null) => {
        await updateData('students', studentId, { status, enrollmentDetails: details });
        setIsEnrollmentModalOpen(false);
        setStudentToEnroll(null);
        alert('Student enrollment status has been updated.');
    }, []);

    const handleSaveNewStudent = useCallback(async (newStudentData: Omit<Student, 'id'>) => {
        const newStudent = await addData('students', newStudentData);
        alert(`Student ${newStudent.name} has been added to the system.`);
        
        const baccalaureateCourses = curriculumData.filter(c => !c.courseCode.startsWith('TVL') && !c.courseCode.startsWith('SHS')).map(c => c.courseId);
        setView(baccalaureateCourses.includes(newStudent.courseId) ? 'students' : 'seniorHigh');
    }, []);

    const handleReEnrollStudent = useCallback(async (updatedStudent: Student) => {
        const { id, ...data } = updatedStudent;
        await updateData('students', id, data);
        alert(`Student ${updatedStudent.name} has been re-evaluated and is ready for enrollment.`);
        if (updatedStudent.status === StudentStatus.Evaluated) {
            setStudentToEnroll(updatedStudent);
            setIsEnrollmentModalOpen(true);
        }
    }, []);

    const handleAddSection = async (newSection: Omit<Section, 'id'>) => await addData('sections', { ...newSection, isArchived: false });
    const handleUpdateSection = async (updatedSection: Section) => await updateData('sections', updatedSection.id, updatedSection);
    const handleArchiveSection = async (sectionId: string) => await updateData('sections', sectionId, { isArchived: true });
    const handleRestoreSection = async (sectionId: string) => await updateData('sections', sectionId, { isArchived: false });

    const handleAddRoom = async (newRoom: Omit<Room, 'id'>) => {
        await addData('rooms', { ...newRoom, isArchived: false });
        alert(`Room "${newRoom.name}" is added successfully!`);
    };
    const handleUpdateRoom = async (updatedRoom: Room) => await updateData('rooms', updatedRoom.id, updatedRoom);
    const handleArchiveRoom = async (roomId: string) => await updateData('rooms', roomId, { isArchived: true });
    const handleRestoreRoom = async (roomId: string) => await updateData('rooms', roomId, { isArchived: false });

    const handleAddSchedule = async (newSchedule: Omit<ClassSchedule, 'id'>) => await addData('schedules', newSchedule);
    const handleUpdateSchedule = async (updatedSchedule: ClassSchedule) => await updateData('schedules', updatedSchedule.id, updatedSchedule);
    const handleDeleteSchedule = async (scheduleId: string) => await deleteData('schedules', scheduleId);

    const handleUpdateGrades = useCallback(async (gradesToUpdate: { studentId: string; subjectCode: string; grade: number | null }[]) => {
        const studentGradeUpdates: { [studentId: string]: StudentGrade } = {};

        // Group updates by student
        gradesToUpdate.forEach(({ studentId, subjectCode, grade }) => {
            if (!studentGradeUpdates[studentId]) {
                const currentStudent = students.find(s => s.id === studentId);
                studentGradeUpdates[studentId] = { ...(currentStudent?.grades || {}) };
            }
            if (grade === null) {
                delete studentGradeUpdates[studentId][subjectCode];
            } else {
                studentGradeUpdates[studentId][subjectCode] = grade;
            }
        });

        // Create a batch update
        const updatePromises = Object.entries(studentGradeUpdates).map(([studentId, newGrades]) => {
            return updateData('students', studentId, { grades: newGrades });
        });

        await Promise.all(updatePromises);
        alert('Grades have been successfully updated.');
    }, [students]);

    const handleAddUser = async (newUser: Omit<User, 'id'>) => await addData('users', newUser);
    const handleUpdateUser = async (updatedUser: User) => await updateData('users', updatedUser.id, updatedUser);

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
        if (headerTitle) return headerTitle;
        if(selectedStudent) {
            if(view === 'studentDetail') return `Evaluation: ${selectedStudent.name}`;
            if(view === 'studentGradesView') return `Grades: ${selectedStudent.name}`;
            if(view === 'rafViewer' || view === 'rafViewerSHS') return `RAF: ${selectedStudent.name}`;
        }
        if(selectedInstructor && view === 'facultyDetail') return `Instructor Profile: ${selectedInstructor.name}`;
        
        const viewTitles: Record<string, string> = {
            dashboard: 'Dashboard',
            admissions: 'Admissions: New Student Evaluation',
            students: 'Baccalaureate Programs',
            seniorHigh: 'Senior High School',
            irregular: 'Irregular Students (ICT)',
            studentGrades: 'Student Grades Management',
            reports: 'Academic Reports',
            scheduling: 'Scheduling Management',
            classSchedule: 'Class Scheduling',
            facultyLoad: 'Faculty Load & Schedule',
            archivedItems: 'Archived Items',
            userManagement: 'User Management',
            rafViewer: 'Registration Assessment Form - Tertiary',
            rafViewerSHS: 'Registration Assessment Form - SHS',
            prospectus: 'Course Prospectus',
        };
        return viewTitles[view] || 'STI Enrollment System';
    }

    if (isLoading && view !== 'welcome' && view !== 'landingPage') {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-blue-50">
                <div className="text-center">
                    <svg className="animate-spin h-10 w-10 text-blue-800 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="mt-4 text-lg font-semibold text-blue-900">Loading Application...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        if (view === 'landingPage') {
            return <LandingPage onGoToLogin={() => setView('welcome')} />;
        }
        return <Welcome onLoginSuccess={handleLoginSuccess} onGoToLandingPage={() => setView('landingPage')} />;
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