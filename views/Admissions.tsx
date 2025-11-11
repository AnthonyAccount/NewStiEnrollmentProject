import React, { useState, useMemo, useEffect } from 'react';
import { Student, Curriculum, Subject, StudentStatus, StudentGrade, YearLevel, Semester } from '../types';
import { curriculumData } from '../data/curriculumData';
import { ChevronDownIcon } from '../components/icons';
import EnrollmentReviewModal from '../components/EnrollmentReviewModal';
import PrintPreviewModal from '../components/PrintPreviewModal';

const EnrollmentSummary: React.FC<{
    enrolledSubjects: Subject[];
    totalUnits: number;
}> = ({ enrolledSubjects, totalUnits }) => {
    return (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg shadow-md">
            <h3 className="font-bold text-blue-900 text-lg mb-2">Subjects for Enrollment</h3>
            {enrolledSubjects.length === 0 ? (
                <p className="text-gray-600">No subjects selected.</p>
            ) : (
                <div className="space-y-1 text-sm max-h-48 overflow-y-auto">
                    {enrolledSubjects.map(s => (
                        <div key={s.code} className="flex justify-between">
                            <span className="text-gray-800">{s.code} - {s.description}</span>
                            <span className="font-semibold text-gray-900">{s.units} units</span>
                        </div>
                    ))}
                </div>
            )}
            <div className="border-t mt-2 pt-2 text-right">
                <span className="font-bold text-blue-800">Total Units: {totalUnits}</span>
            </div>
        </div>
    )
}

const parseName = (fullName: string): { firstName: string; middleName: string; lastName: string; suffix: string; } => {
    if (!fullName) return { firstName: '', middleName: '', lastName: '', suffix: '' };
    const suffixes = ['Jr.', 'Sr.', 'II', 'III', 'IV'];
    const parts = fullName.trim().split(/\s+/);
    let suffix = '';
    if (parts.length > 1 && suffixes.some(s => s.toLowerCase() === parts[parts.length - 1].replace('.', '').toLowerCase())) {
        suffix = parts.pop() || '';
    }
    const lastName = parts.pop() || '';
    const firstName = parts.shift() || '';
    const middleName = parts.join(' ');
    return { firstName, middleName, lastName, suffix };
};


const Admissions: React.FC<{
  onSave: (newStudent: Omit<Student, 'id'>) => void;
  onUpdate: (updatedStudent: Student) => void;
  students: Student[];
  onSetTitle: (title: string) => void;
}> = ({ onSave, onUpdate, students, onSetTitle }) => {
  const [studentType, setStudentType] = useState<'new' | 'transferee' | 'returnee'>('new');
  const [courseId, setCourseId] = useState<string>(curriculumData[0].courseId);
  const [grades, setGrades] = useState<StudentGrade>({});
  const [enrolledSubjects, setEnrolledSubjects] = useState<string[]>([]);
  const [name, setName] = useState({ firstName: '', middleName: '', lastName: '', suffix: '' });
  const [yearLevel, setYearLevel] = useState(1);
  const [schoolYear, setSchoolYear] = useState('2025-2026');
  const [semester, setSemester] = useState<'First Semester' | 'Second Semester'>('First Semester');
  const [showConfirmation, setShowConfirmation] = useState('');
  const [isReviewModalOpen, setReviewModalOpen] = useState(false);
  const [isPrintPreviewOpen, setPrintPreviewOpen] = useState(false);
  const [lockedTerm, setLockedTerm] = useState<'First Semester' | 'Second Semester' | null>(null);

  const [selectedReturnee, setSelectedReturnee] = useState<Student | null>(null);
  const [returneeSearchTerm, setReturneeSearchTerm] = useState('');
  const [selectedSyTerm, setSelectedSyTerm] = useState<string>('');
  
  useEffect(() => {
    if (studentType === 'returnee') {
        onSetTitle('Admissions: Returnee Student');
    } else {
        onSetTitle('Admissions: New Student Evaluation');
    }
  }, [studentType, onSetTitle]);

  const syTermOptions = useMemo(() => {
    const options: { value: string; label: string }[] = [];
    const currentYear = new Date().getFullYear();
    // Generate for a few years in the future and past
    for (let i = currentYear + 2; i >= 2020; i--) {
        const schoolYear = `${i}-${i + 1}`;
        // In reverse chronological order of terms within a year
        options.push({ value: `${schoolYear}_Summer`, label: `${schoolYear}/Summer` });
        options.push({ value: `${schoolYear}_2nd Term`, label: `${schoolYear}/2nd Term` });
        options.push({ value: `${schoolYear}_1st Term`, label: `${schoolYear}/1st Term` });
    }
    return options;
  }, []);

  const resetForm = () => {
    setStudentType('new');
    setCourseId(curriculumData[0].courseId);
    setGrades({});
    setEnrolledSubjects([]);
    setName({ firstName: '', middleName: '', lastName: '', suffix: '' });
    setYearLevel(1);
    setSchoolYear('2025-2026');
    setSemester('First Semester');
    setShowConfirmation('');
    setLockedTerm(null);
    setSelectedReturnee(null);
    setReturneeSearchTerm('');
    setSelectedSyTerm('');
  };

  const returneesForSyTerm = useMemo(() => {
    if (studentType !== 'returnee' || !selectedSyTerm) return [];
    
    const [year, termShort] = selectedSyTerm.split('_');
    const termMap: Record<string, string> = {
        '1st Term': 'First Semester',
        '2nd Term': 'Second Semester',
        'Summer': 'Summer'
    };
    const termLong = termMap[termShort] || termShort;

    return students.filter(student => {
        const isInactiveOrNotEnrolled = !student.isActive || student.status === StudentStatus.NotEnrolled;
        if (!isInactiveOrNotEnrolled) return false;

        const matchesSY = student.enrollmentDetails?.schoolYear === year;
        const matchesTerm = student.enrollmentDetails?.semester === termLong;
        return matchesSY && matchesTerm;
    });
  }, [students, studentType, selectedSyTerm]);

  const returneeSearchResults = useMemo(() => {
      if (returneeSearchTerm.length < 1) return returneesForSyTerm;
      return returneesForSyTerm.filter(student => 
          student.name.toLowerCase().includes(returneeSearchTerm.toLowerCase()) || 
          student.studentIdNo.includes(returneeSearchTerm)
      );
  }, [returneesForSyTerm, returneeSearchTerm]);

  const handleSelectReturnee = (student: Student) => {
    setSelectedReturnee(student);
    const parsedName = parseName(student.name);
    setName(parsedName);
    setCourseId(student.courseId);
    setYearLevel(student.yearLevel);
    setGrades(student.grades);
    setEnrolledSubjects([]);
    setLockedTerm(null);
    setSemester('First Semester'); // Default for new evaluation
  };

  useEffect(() => {
    resetForm();
  }, []);

  useEffect(() => {
    if (studentType === 'new') {
        setYearLevel(1);
        setSemester('First Semester');
    }
    setSelectedReturnee(null); // Reset selected returnee when type changes
    setSelectedSyTerm('');
    setReturneeSearchTerm('');
  }, [studentType]);

  useEffect(() => {
    setEnrolledSubjects([]);
    setLockedTerm(null);
    setGrades({});
    const curriculum = curriculumData.find(c => c.courseId === courseId);
    if (curriculum?.years[0]?.name.includes('Grade')) {
        setYearLevel(11);
    } else {
        setYearLevel(1);
    }
  }, [courseId]);

  const curriculum = useMemo(() => curriculumData.find(c => c.courseId === courseId), [courseId]);
  const allSubjects = useMemo(() => curriculum?.years.flatMap(y => y.semesters).flatMap(s => s.subjects) || [], [curriculum]);

  const findSubjectDetails = (subjectCode: string): { subject: Subject; year: YearLevel; semester: Semester } | null => {
    if (!curriculum) return null;
    for (const year of curriculum.years) {
        for (const semester of year.semesters) {
            const subject = semester.subjects.find(s => s.code === subjectCode);
            if (subject) return { subject, year, semester };
        }
    }
    return null;
  };
  
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setName(prev => ({ ...prev, [name]: value }));
  };

  const handleGradeChange = (subjectCode: string, grade: string) => {
    const newGrade = grade === '' ? null : parseFloat(grade);
    if (grade === '' || (!isNaN(newGrade) && newGrade >= 1.0 && newGrade <= 5.0)) {
      setGrades(prev => ({ ...prev, [subjectCode]: newGrade }));
    }
  };

  const enrolledSubjectsDetails = useMemo(() => allSubjects.filter(subj => enrolledSubjects.includes(subj.code)), [enrolledSubjects, allSubjects]);
  const totalEnrolledUnits = useMemo(() => enrolledSubjectsDetails.reduce((sum, subj) => sum + subj.units, 0), [enrolledSubjectsDetails]);

  const hasPassed = (subjectCode: string) => {
      const grade = grades[subjectCode];
      return grade !== null && grade !== undefined && grade <= 3.0;
  }
  
  const checkPrerequisites = (subject: Subject): boolean => {
    if (!subject.preRequisites || subject.preRequisites.length === 0) return true;
    return subject.preRequisites.every(prereqCode => hasPassed(prereqCode));
  };

  const handleEnrollToggle = (subjectCode: string, isEnrolling: boolean) => {
    if (isEnrolling) {
        const details = findSubjectDetails(subjectCode);
        if (!details) return;
        const { subject, semester } = details;

        if (!checkPrerequisites(subject)) {
            alert(`Cannot enroll. Prerequisites not met for ${subject.code}: ${subject.preRequisites.join(', ')}`);
            return;
        }
        
        const semesterTerm = semester.name as 'First Semester' | 'Second Semester';
        if (lockedTerm && lockedTerm !== semesterTerm) {
            alert(`You can only enroll subjects from the ${lockedTerm}. Please clear selection to switch.`);
            return;
        }
        const newTotalUnits = totalEnrolledUnits + subject.units;
        const unitLimit = curriculum?.courseCode.startsWith('TVL') || curriculum?.courseCode.startsWith('SHS') ? 99 : 24;
        if (newTotalUnits > unitLimit) {
            alert(`Exceeds ${unitLimit}-unit limit.`);
            return;
        }
        setEnrolledSubjects(prev => [...prev, subjectCode]);
        if (!lockedTerm) {
            setLockedTerm(semesterTerm);
            setSemester(semesterTerm);
        }
    } else {
        setEnrolledSubjects(prev => {
            const newEnrolled = prev.filter(code => code !== subjectCode);
            if (newEnrolled.length === 0) {
                setLockedTerm(null);
                 if (studentType === 'new') setSemester('First Semester');
            }
            return newEnrolled;
        });
    }
  };
  
  const handleEnrollAllFirstSem = () => {
    const firstYearFirstSem = curriculum?.years[0]?.semesters[0];
    if (!firstYearFirstSem) return;

    if (lockedTerm && lockedTerm !== 'First Semester') {
        alert("Cannot enroll from First Semester. Other semester subjects are already selected.");
        return;
    }

    const firstSemSubjects = firstYearFirstSem.subjects;
    const firstSemUnits = firstSemSubjects.reduce((sum, s) => sum + s.units, 0);

    const otherEnrolledSubjects = enrolledSubjectsDetails.filter(s => !firstSemSubjects.some(fs => fs.code === s.code));
    const otherUnits = otherEnrolledSubjects.reduce((sum, s) => sum + s.units, 0);

    const newTotalUnits = firstSemUnits + otherUnits;
    const unitLimit = curriculum?.courseCode.startsWith('TVL') || curriculum?.courseCode.startsWith('SHS') ? 99 : 24;
    
    if (newTotalUnits > unitLimit) {
        alert(`Enrolling in all subjects would exceed the ${unitLimit}-unit limit.`);
        return;
    }

    const firstSemCodes = firstSemSubjects.map(s => s.code);
    setEnrolledSubjects(prev => [...new Set([...prev, ...firstSemCodes])]);
    setLockedTerm('First Semester');
    setSemester('First Semester');
  };

  const handleUnenrollAllFirstSem = () => {
    const firstYearFirstSem = curriculum?.years[0]?.semesters[0];
    if (!firstYearFirstSem) return;

    const firstSemCodes = firstYearFirstSem.subjects.map(s => s.code);
    const newEnrolled = enrolledSubjects.filter(code => !firstSemCodes.includes(code));
    
    setEnrolledSubjects(newEnrolled);

    if (newEnrolled.length === 0) {
        setLockedTerm(null);
    }
  };

  const handleReviewAndSave = () => {
    if (!name.lastName.trim() || !name.firstName.trim()) {
        alert("Please enter the student's first and last name.");
        return;
    }
    if (!courseId) {
        alert('Please select a course.');
        return;
    }
    setReviewModalOpen(true);
  }

  const handleConfirmSave = () => {
    const studentFullName = [name.firstName, name.middleName, name.lastName, name.suffix].filter(Boolean).join(' ');
    
    if (studentType === 'returnee' && selectedReturnee) {
        const updatedStudent: Student = {
            ...selectedReturnee,
            yearLevel: Number(yearLevel),
            status: enrolledSubjects.length > 0 ? StudentStatus.Evaluated : StudentStatus.NotEnrolled,
            grades,
            enrolledSubjects,
            isActive: true, // Re-activate student
            enrollmentDetails: enrolledSubjects.length > 0 ? { schoolYear, semester: lockedTerm || semester } : null,
        };
        onUpdate(updatedStudent);
        setShowConfirmation(`Returnee ${studentFullName} has been re-evaluated.`);
    } else {
        const newStudent: Omit<Student, 'id'> = {
            studentIdNo: '',
            name: studentFullName,
            courseId,
            yearLevel: Number(yearLevel),
            status: enrolledSubjects.length > 0 ? StudentStatus.Evaluated : StudentStatus.NotEnrolled,
            grades,
            enrolledSubjects,
            isActive: true,
            enrollmentDetails: enrolledSubjects.length > 0 ? { schoolYear, semester: lockedTerm || semester } : null,
        };
        onSave(newStudent);
        setShowConfirmation(`New student ${studentFullName} has been added.`);
    }
    setReviewModalOpen(false);
    setTimeout(() => resetForm(), 3000);
  }
  
  const handlePrint = () => {
    if (!name.lastName.trim() || !name.firstName.trim()) {
        alert("Please enter student's name to generate the form preview.");
        return;
    }
    setPrintPreviewOpen(true);
  };

  if (!curriculum) return <div className="p-6 text-red-500">Please select a valid curriculum.</div>;
  
  const studentFullName = [name.firstName, name.middleName, name.lastName, name.suffix].filter(Boolean).join(' ');
  const showEvaluationForm = studentType !== 'returnee' || selectedReturnee;
  
  return (
    <div className="p-6">
        {showConfirmation && (
            <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4 rounded-md shadow-md" role="alert">
                <p className="font-bold">Success!</p>
                <p>{showConfirmation}</p>
            </div>
        )}
      
      <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
          <div className="pb-4 mb-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-blue-900">Select Student Type</h2>
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
              {(['new', 'transferee', 'returnee'] as const).map(type => (
                  <button
                      key={type}
                      onClick={() => setStudentType(type)}
                      className={`w-full sm:w-auto flex-1 px-4 py-3 text-sm font-bold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400 ${
                          studentType === type
                          ? 'bg-blue-800 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                      {type.charAt(0).toUpperCase() + type.slice(1)} Student
                  </button>
              ))}
          </div>
      </div>
      
      {studentType === 'returnee' && !selectedReturnee && (
          <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Find Returning Student</h3>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 items-end">
                    <div>
                        <label htmlFor="sy-term-select" className="block text-sm font-medium text-gray-700 mb-1">SY & Term:*</label>
                        <select id="sy-term-select" value={selectedSyTerm} onChange={e => setSelectedSyTerm(e.target.value)} className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900">
                            <option value="">-- Select SY & Term --</option>
                            {syTermOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <label htmlFor="returnee-search" className="block text-sm font-medium text-gray-700 mb-1">Filter by Name or Student No.</label>
                        <input 
                            type="text"
                            id="returnee-search"
                            placeholder="Search students..."
                            value={returneeSearchTerm}
                            onChange={e => setReturneeSearchTerm(e.target.value)}
                            className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                            disabled={!selectedSyTerm}
                        />
                    </div>
               </div>
              {selectedSyTerm && (
                <div className="max-h-72 overflow-y-auto border rounded-lg">
                    <table className="w-full text-sm">
                        <thead className="sticky top-0 bg-gray-100">
                            <tr>
                                <th className="p-3 text-left font-semibold text-gray-600">Student No.</th>
                                <th className="p-3 text-left font-semibold text-gray-600">Name</th>
                                <th className="p-3 text-left font-semibold text-gray-600">Program</th>
                                <th className="p-3 text-left font-semibold text-gray-600">Last Term</th>
                                <th className="p-3 text-center font-semibold text-gray-600">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {returneeSearchResults.map(student => (
                                <tr key={student.id} className="hover:bg-blue-50">
                                    <td className="p-3 font-mono text-gray-800">{student.studentIdNo}</td>
                                    <td className="p-3 font-semibold text-gray-900">{student.name}</td>
                                    <td className="p-3 text-gray-800">{student.courseId}</td>
                                    <td className="p-3 text-gray-800">{student.enrollmentDetails?.semester}</td>
                                    <td className="p-3 text-center">
                                        <button onClick={() => handleSelectReturnee(student)} className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded hover:bg-blue-700">
                                            Select & Evaluate
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {returneeSearchResults.length === 0 && (
                            <p className="text-center p-4 text-gray-500">No inactive students found for the selected term.</p>
                    )}
                </div>
              )}
          </div>
      )}

      {showEvaluationForm && (
          <>
            <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
                <h3 className="text-xl font-bold text-blue-900 mb-4 pb-4 border-b border-gray-200">Student Information</h3>
                {studentType === 'returnee' && selectedReturnee && (
                    <div className="flex justify-between items-center bg-blue-50 p-4 rounded-lg border border-blue-200 mb-6">
                        <div>
                            <p className="text-sm text-blue-800">Now evaluating returnee:</p>
                            <p className="font-bold text-blue-900">{selectedReturnee.name} ({selectedReturnee.studentIdNo})</p>
                        </div>
                        <button onClick={() => setSelectedReturnee(null)} className="text-sm font-semibold text-blue-700 hover:underline">Change Student</button>
                    </div>
                )}
                <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name*</label>
                            <input type="text" name="lastName" id="lastName" placeholder="e.g., Dela Cruz" value={name.lastName} onChange={handleNameChange} disabled={!!selectedReturnee} className="block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed" />
                        </div>
                        <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name*</label>
                            <input type="text" name="firstName" id="firstName" placeholder="e.g., Juan" value={name.firstName} onChange={handleNameChange} disabled={!!selectedReturnee} className="block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed" />
                        </div>
                        <div>
                            <label htmlFor="middleName" className="block text-sm font-medium text-gray-700 mb-1">Middle Name</label>
                            <input type="text" name="middleName" id="middleName" placeholder="e.g., Garcia" value={name.middleName} onChange={handleNameChange} disabled={!!selectedReturnee} className="block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed" />
                        </div>
                        <div>
                            <label htmlFor="suffix" className="block text-sm font-medium text-gray-700 mb-1">Suffix</label>
                            <input type="text" name="suffix" id="suffix" placeholder="e.g., Jr." value={name.suffix} onChange={handleNameChange} disabled={!!selectedReturnee} className="block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                            <label htmlFor="courseId" className="block text-sm font-medium text-gray-700 mb-1">Course/Strand</label>
                            <select id="courseId" value={courseId} onChange={(e) => setCourseId(e.target.value)} disabled={!!selectedReturnee} className="block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed">
                                {curriculumData.map(c => <option key={c.courseId} value={c.courseId}>{c.courseCode}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="yearLevel" className="block text-sm font-medium text-gray-700 mb-1">Year/Grade Level</label>
                            <input type="number" id="yearLevel" value={yearLevel} min={curriculum?.years[0]?.name.includes('Grade') ? 11 : 1} max={curriculum?.years[0]?.name.includes('Grade') ? 12 : 4} onChange={(e) => setYearLevel(Number(e.target.value))} disabled={studentType === 'new'} className="block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed" />
                        </div>
                        <div>
                            <label htmlFor="semester" className="block text-sm font-medium text-gray-700 mb-1">Semester</label>
                            <select id="semester" value={semester} onChange={(e) => setSemester(e.target.value as any)} disabled={studentType === 'new' || !!lockedTerm} className="block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed">
                                <option>First Semester</option><option>Second Semester</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="schoolYear" className="block text-sm font-medium text-gray-700 mb-1">School Year</label>
                            <select id="schoolYear" value={schoolYear} onChange={(e) => setSchoolYear(e.target.value)} className="block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                                <option>2025-2026</option><option>2024-2025</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between md:items-start mb-6">
                <div className="flex items-center gap-4">
                    <button onClick={handleReviewAndSave} className="px-6 py-2 bg-yellow-400 text-blue-900 font-bold rounded-lg hover:bg-yellow-500 transition shadow-md">Review & Save</button>
                    <button onClick={handlePrint} className="px-6 py-2 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-md">Print SER</button>
                </div>
                <div className="w-full md:w-1/2 mt-4 md:mt-0">
                    <EnrollmentSummary enrolledSubjects={enrolledSubjectsDetails} totalUnits={totalEnrolledUnits} />
                </div>
            </div>

            <div className="space-y-8">
                {curriculum.years.map(year => (
                <div key={year.name} className="break-inside-avoid">
                    <h3 className="text-xl font-bold text-blue-800 mb-2 border-b-2 border-yellow-400 pb-1">{year.name}</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {year.semesters.map(semester => {
                        const semesterTerm = semester.name as 'First Semester' | 'Second Semester';
                        const isSemesterLockedOut = lockedTerm && lockedTerm !== semesterTerm;
                        const isFirstYearFirstSem = year.name === 'First Year' && semester.name === 'First Semester';
                        
                        return (
                            <div key={semester.name} className={`bg-white p-4 rounded-lg shadow-md border break-inside-avoid transition-all ${isSemesterLockedOut ? 'opacity-50' : ''}`}>
                                <div className="flex justify-between items-center mb-3">
                                    <h4 className="text-lg font-semibold text-blue-900">{semester.name}</h4>
                                    {isFirstYearFirstSem && (
                                        <div className="flex items-center space-x-3">
                                            <button onClick={handleEnrollAllFirstSem} disabled={isSemesterLockedOut} className="text-xs font-semibold text-blue-600 hover:underline disabled:text-gray-400 disabled:no-underline">Enroll All</button>
                                            <button onClick={handleUnenrollAllFirstSem} className="text-xs font-semibold text-red-500 hover:underline">Unenroll All</button>
                                        </div>
                                    )}
                                </div>
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b bg-gray-100 text-gray-600">
                                            <th className="p-2 text-left font-semibold">Description</th>
                                            <th className="p-2 text-center font-semibold w-24">Grade</th>
                                            <th className="p-2 text-center font-semibold w-20">Enroll</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-gray-800">
                                        {semester.subjects.map(subject => {
                                            const isPassed = hasPassed(subject.code);
                                            const canEnroll = checkPrerequisites(subject);
                                            const isEnrolled = enrolledSubjects.includes(subject.code);
                                            const isCheckboxDisabled = isPassed || isSemesterLockedOut || !canEnroll;
                                            return (
                                                <tr key={subject.code} className={`border-t ${isPassed ? 'bg-green-50 text-gray-500' : ''} ${!canEnroll && !isPassed ? 'bg-red-50 text-red-700/80' : ''}`} title={!canEnroll ? `Prerequisites not met: ${subject.preRequisites.join(', ')}` : ''}>
                                                    <td className="p-2"><span className="font-mono text-xs block text-gray-500">{subject.code}</span>{subject.description}</td>
                                                    <td className="p-1"><input type="text" value={grades[subject.code] ?? ''} onChange={(e) => handleGradeChange(subject.code, e.target.value)} className="w-full text-center p-1 border rounded-md bg-gray-50 border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500" placeholder="1.0-5.0" disabled={studentType === 'new'}/></td>
                                                    <td className="p-2 text-center">
                                                        <input 
                                                            type="checkbox" 
                                                            checked={isEnrolled} 
                                                            onChange={(e) => handleEnrollToggle(subject.code, e.target.checked)} 
                                                            disabled={isCheckboxDisabled} 
                                                            className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                                        />
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        );
                    })}
                    </div>
                </div>
                ))}
            </div>
            
            <EnrollmentReviewModal
                isOpen={isReviewModalOpen}
                onClose={() => setReviewModalOpen(false)}
                onConfirm={handleConfirmSave}
                studentName={studentFullName}
                courseId={courseId}
                yearLevel={yearLevel}
                schoolYear={schoolYear}
                semester={lockedTerm || semester}
                enrolledSubjects={enrolledSubjectsDetails}
                totalUnits={totalEnrolledUnits}
            />

            <PrintPreviewModal
                isOpen={isPrintPreviewOpen}
                onClose={() => setPrintPreviewOpen(false)}
                student={{
                ... (selectedReturnee || {
                    id: '', // FIX: Use empty string for new students
                    studentIdNo: 'N/A (New)',
                    status: StudentStatus.NotEnrolled,
                    grades: {},
                    enrolledSubjects: [],
                    isActive: true,
                }),
                name: studentFullName,
                courseId: courseId,
                yearLevel: yearLevel,
                }}
                enrolledSubjects={enrolledSubjectsDetails}
                deficiencies={[]}
                remarks={""}
                schoolYear={schoolYear}
                semester={lockedTerm || semester}
            />
          </>
      )}
    </div>
  );
};

export default Admissions;