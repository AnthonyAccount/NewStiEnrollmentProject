import React, { useState, useMemo, useEffect } from 'react';
import { Student, Curriculum, Subject, StudentStatus, StudentGrade, YearLevel, Semester } from '../types';
import { curriculumData } from '../data/curriculumData';
import { ChevronDownIcon, AlertIcon } from '../components/icons';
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

interface EnrollmentTrialFormProps {
  student: Student;
  onBack: () => void;
  onSave: (updatedStudent: Student) => void;
}

const EnrollmentTrialForm: React.FC<EnrollmentTrialFormProps> = ({ student, onBack, onSave }) => {
  const [grades, setGrades] = useState<StudentGrade>(student.grades || {});
  const [enrolledSubjects, setEnrolledSubjects] = useState<string[]>(
      student.status === StudentStatus.Evaluated ? student.enrolledSubjects : []
  );

  const determineNextTerm = useMemo(() => {
    if (student.enrollmentDetails) {
        if (student.enrollmentDetails.semester === 'First Semester') {
            return { sy: student.enrollmentDetails.schoolYear, sem: 'Second Semester' as const };
        } else {
            const [startYear] = student.enrollmentDetails.schoolYear.split('-').map(Number);
            return { sy: `${startYear + 1}-${startYear + 2}`, sem: 'First Semester' as const };
        }
    }
    return { sy: '2025-2026', sem: 'First Semester' as const };
  }, [student.enrollmentDetails]);

  const [schoolYear, setSchoolYear] = useState(determineNextTerm.sy);
  const [semester, setSemester] = useState<'First Semester' | 'Second Semester'>(determineNextTerm.sem);
  const [lockedTerm, setLockedTerm] = useState<'First Semester' | 'Second Semester' | null>(
    student.status === StudentStatus.Evaluated && student.enrollmentDetails ? student.enrollmentDetails.semester as 'First Semester' | 'Second Semester' : null
  );

  const [isReviewModalOpen, setReviewModalOpen] = useState(false);
  const [isPrintPreviewOpen, setPrintPreviewOpen] = useState(false);
  
  const isIrregular = useMemo(() => {
      return Object.values(grades).some(grade => typeof grade === 'number' && grade > 3.0);
  }, [grades]);

  useEffect(() => {
    setGrades(student.grades || {});
    const nextTerm = determineNextTerm;
    setSchoolYear(nextTerm.sy);
    setSemester(nextTerm.sem);
    if (student.status === StudentStatus.Evaluated && student.enrollmentDetails) {
        setEnrolledSubjects(student.enrolledSubjects);
        setLockedTerm(student.enrollmentDetails.semester as 'First Semester' | 'Second Semester');
    } else {
        setEnrolledSubjects([]);
        setLockedTerm(null);
    }
  }, [student, determineNextTerm]);

  const curriculum = useMemo(() => curriculumData.find(c => c.courseId === student.courseId), [student.courseId]);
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

        const { subject, semester: subjectSemester } = details;
        const semesterTerm = subjectSemester.name as 'First Semester' | 'Second Semester';

        if (!checkPrerequisites(subject)) {
            alert(`Cannot enroll. Prerequisites not met: ${subject.preRequisites.join(', ')}`);
            return;
        }

        if (lockedTerm && lockedTerm !== semesterTerm) {
            alert(`You can only enroll subjects from the ${lockedTerm}. Please clear your current selection if you wish to switch semesters.`);
            return;
        }

        const newTotalUnits = totalEnrolledUnits + subject.units;
        const unitLimit = curriculum?.courseCode.startsWith('TVL') || curriculum?.courseCode.startsWith('SHS') ? 99 : 24;
        
        if (newTotalUnits > unitLimit) {
            alert(`Enrolling in this subject would exceed the ${unitLimit}-unit limit for the term. Current units: ${totalEnrolledUnits}. Limit: ${unitLimit}.`);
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
            if (newEnrolled.length === 0) setLockedTerm(null);
            return newEnrolled;
        });
    }
  };

  const handleReviewAndSave = () => setReviewModalOpen(true);
  
  const handleConfirmSave = () => {
    const finalSemester = lockedTerm || semester;
    const updatedStudent: Student = {
        ...student,
        status: enrolledSubjects.length > 0 ? StudentStatus.Evaluated : student.status,
        grades,
        enrolledSubjects,
        enrollmentDetails: enrolledSubjects.length > 0 ? { schoolYear, semester: finalSemester } : student.enrollmentDetails,
    };
    onSave(updatedStudent);
    setReviewModalOpen(false);
  };

  const handlePrint = () => setPrintPreviewOpen(true);

  if (!curriculum) return <div className="p-6 text-red-500">Curriculum not found for course: {student.courseId}</div>;

  return (
    <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
            <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                Back to List
            </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
            <h2 className="text-2xl font-bold text-blue-900">Student Evaluation Record (SER)</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4 text-sm">
                <div><p className="text-gray-500">Name</p><p className="font-semibold text-gray-800">{student.name}</p></div>
                <div><p className="text-gray-500">Student No.</p><p className="font-semibold text-gray-800">{student.studentIdNo}</p></div>
                <div><p className="text-gray-500">Course</p><p className="font-semibold text-gray-800">{student.courseId}</p></div>
                <div><p className="text-gray-500">Year Level</p><p className="font-semibold text-gray-800">{student.yearLevel}</p></div>
            </div>
            {isIrregular && (
                <div className="mt-4 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-r-lg" role="alert">
                    <div className="flex">
                        <div className="py-1"><AlertIcon className="h-6 w-6 mr-3" /></div>
                        <div>
                            <p className="font-bold">Irregular Student</p>
                            <p className="text-sm">This student has failing grades in one or more subjects. Subjects with unmet prerequisites will be unavailable for enrollment.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
      
        <div className="flex flex-col md:flex-row justify-between md:items-start mb-6">
            <div className="flex items-center gap-4">
                <button onClick={handleReviewAndSave} className="px-6 py-2 bg-yellow-400 text-blue-900 font-bold rounded-lg hover:bg-yellow-500 transition shadow-md">
                    Review & Save Evaluation
                </button>
                <button onClick={handlePrint} className="px-6 py-2 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-md">
                    Print SER
                </button>
            </div>
            <div className="w-full md:w-1/2 mt-4 md:mt-0">
                <EnrollmentSummary enrolledSubjects={enrolledSubjectsDetails} totalUnits={totalEnrolledUnits} />
            </div>
        </div>

      <div className="space-y-8">
        {curriculum.years.map(year => (
          <div key={year.name}>
            <h3 className="text-xl font-bold text-blue-800 mb-2 border-b-2 border-yellow-400 pb-1">{year.name}</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {year.semesters.map(currentSemester => {
                  const semesterTerm = currentSemester.name as 'First Semester' | 'Second Semester';
                  const isSemesterLockedOut = lockedTerm && lockedTerm !== semesterTerm;
                  return (
                    <div key={currentSemester.name} className={`bg-white p-4 rounded-lg shadow-md border transition-all duration-300 ${isSemesterLockedOut ? 'opacity-50 bg-gray-100' : ''}`}>
                        <h4 className="text-lg font-semibold text-blue-900 mb-3">{currentSemester.name}</h4>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b bg-gray-50 text-gray-600">
                                    <th className="p-2 text-left font-semibold">Description</th>
                                    <th className="p-2 text-center font-semibold w-24">Grade</th>
                                    <th className="p-2 text-center font-semibold w-20">Enroll</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-800">
                                {currentSemester.subjects.map(subject => {
                                    const isPassed = hasPassed(subject.code);
                                    const canEnroll = checkPrerequisites(subject);
                                    const isEnrolled = enrolledSubjects.includes(subject.code);
                                    const isCheckboxDisabled = isPassed || !canEnroll || isSemesterLockedOut;

                                    return (
                                        <tr key={subject.code} className={`border-t ${isPassed ? 'bg-green-50 text-gray-500' : ''} ${!canEnroll && !isPassed ? 'bg-red-50' : ''}`} title={!canEnroll ? `Prerequisites not met: ${subject.preRequisites.join(', ')}` : ''}>
                                            <td className="p-2"><span className="font-mono text-xs block text-gray-500">{subject.code}</span>{subject.description}</td>
                                            <td className="p-1 align-middle">
                                                <input
                                                    type="text"
                                                    value={grades[subject.code] ?? ''}
                                                    onChange={(e) => handleGradeChange(subject.code, e.target.value)}
                                                    className="w-full text-center p-1 border rounded-md shadow-sm"
                                                    placeholder="1.0-5.0"
                                                />
                                            </td>
                                            <td className="p-2 text-center align-middle">
                                                {isPassed ? (
                                                    <span className="font-bold text-green-600">&#10004;</span>
                                                ) : (
                                                    <input
                                                        type="checkbox"
                                                        checked={isEnrolled}
                                                        onChange={(e) => handleEnrollToggle(subject.code, e.target.checked)}
                                                        disabled={isCheckboxDisabled}
                                                        className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                                    />
                                                )}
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
        studentName={student.name}
        courseId={student.courseId}
        yearLevel={student.yearLevel}
        schoolYear={schoolYear}
        semester={lockedTerm || semester}
        enrolledSubjects={enrolledSubjectsDetails}
        totalUnits={totalEnrolledUnits}
      />
      <PrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setPrintPreviewOpen(false)}
        student={student}
        enrolledSubjects={enrolledSubjectsDetails}
        deficiencies={[]}
        remarks={""}
        schoolYear={schoolYear}
        semester={lockedTerm || semester}
      />
    </div>
  );
};

export default EnrollmentTrialForm;
