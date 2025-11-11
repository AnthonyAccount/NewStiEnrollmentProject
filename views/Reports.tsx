import React, { useState, useMemo } from 'react';
import { Student, Subject } from '../types';
import { curriculumData } from '../data/curriculumData';
import { PrintIcon, ReportsIcon } from '../components/icons';

// --- UTILITY FUNCTIONS ---

const getSubjectsForTerm = (courseId: string, yearLevel: number, semester: string): Subject[] => {
    const curriculum = curriculumData.find(c => c.courseId === courseId);
    if (!curriculum) return [];
    const isSHS = curriculum.years[0]?.name.startsWith('Grade');
    const yearIndex = isSHS ? (yearLevel === 11 ? 0 : 1) : yearLevel - 1;
    const semIndex = semester === 'First Semester' ? 0 : 1;
    return curriculum.years[yearIndex]?.semesters[semIndex]?.subjects || [];
};

const calculateTermGWA = (student: Student, subjectsForTerm: Subject[]): { gwa: number | null, totalUnits: number, hasFailingGrade: boolean } => {
    let totalWeightedGrade = 0;
    let totalUnits = 0;
    let hasFailingGrade = false;

    for (const subject of subjectsForTerm) {
        const grade = student.grades[subject.code];
        if (typeof grade === 'number' && subject.units > 0) { // Only count subjects with units
            totalWeightedGrade += grade * subject.units;
            totalUnits += subject.units;
            if (grade > 3.0) {
                hasFailingGrade = true;
            }
        }
    }
    const gwa = totalUnits > 0 ? totalWeightedGrade / totalUnits : null;
    return { gwa, totalUnits, hasFailingGrade };
};

const calculateCumulativeGWA = (student: Student): { gwa: number | null, unitsPassed: number, failedSubjects: Subject[] } => {
    const curriculum = curriculumData.find(c => c.courseId === student.courseId);
    if (!curriculum) return { gwa: null, unitsPassed: 0, failedSubjects: [] };

    let totalWeightedGrade = 0;
    let totalUnitsForGWA = 0;
    let unitsPassed = 0;
    const failedSubjects: Subject[] = [];

    const allSubjects = curriculum.years.flatMap(y => y.semesters.flatMap(s => s.subjects));

    for (const subject of allSubjects) {
        const grade = student.grades[subject.code];
        if (typeof grade === 'number') {
            if (subject.units > 0) { // Only include subjects with units in GWA calculation
                totalWeightedGrade += grade * subject.units;
                totalUnitsForGWA += subject.units;
            }
            if (grade <= 3.0) {
                unitsPassed += subject.units;
            } else {
                failedSubjects.push(subject);
            }
        }
    }

    const gwa = totalUnitsForGWA > 0 ? totalWeightedGrade / totalUnitsForGWA : null;
    return { gwa, unitsPassed, failedSubjects };
};


// --- REPORT COMPONENTS ---

const DeansListReport: React.FC<{ students: Student[], filters: any }> = ({ students, filters }) => {
    const deansListers = useMemo(() => {
        return students
            .filter(s => s.enrollmentDetails?.schoolYear === filters.schoolYear && s.enrollmentDetails?.semester === filters.term)
            .map(student => {
                const subjectsForTerm = getSubjectsForTerm(student.courseId, student.yearLevel, filters.term);
                const { gwa, totalUnits, hasFailingGrade } = calculateTermGWA(student, subjectsForTerm);
                
                const meetsCriteria = gwa !== null && gwa <= 1.75 && !hasFailingGrade && totalUnits >= 15;
                
                return meetsCriteria ? { ...student, gwa } : null;
            })
            .filter((s): s is Student & { gwa: number } => s !== null)
            .sort((a, b) => (a.gwa || 5) - (b.gwa || 5));
    }, [students, filters]);

    return (
        <ReportWrapper title="Dean's List" printId="deans-list-printable">
            <table className="w-full text-sm text-left">
                <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                    <tr>
                        <th className="px-4 py-3 font-semibold">Student ID</th>
                        <th className="px-4 py-3 font-semibold">Name</th>
                        <th className="px-4 py-3 font-semibold">Program</th>
                        <th className="px-4 py-3 font-semibold text-center">GWA</th>
                    </tr>
                </thead>
                <tbody>
                    {deansListers.map(student => (
                        <tr key={student.id} className="border-b hover:bg-blue-50">
                            <td className="px-4 py-3 font-mono">{student.studentIdNo}</td>
                            <td className="px-4 py-3 font-semibold text-gray-900">{student.name}</td>
                            <td className="px-4 py-3">{student.courseId}</td>
                            <td className="px-4 py-3 text-center font-bold text-blue-800">{student.gwa?.toFixed(3)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {deansListers.length === 0 && <p className="text-center p-8 text-gray-500">No students met the Dean's List criteria for the selected term.</p>}
        </ReportWrapper>
    );
};

const TopPerformersReport: React.FC<{ students: Student[], filters: any }> = ({ students, filters }) => {
    const topPerformers = useMemo(() => {
        return students
            .filter(s => s.enrollmentDetails?.schoolYear === filters.schoolYear && s.enrollmentDetails?.semester === filters.term && (filters.program === 'ALL' || s.courseId === filters.program))
            .map(student => {
                const subjectsForTerm = getSubjectsForTerm(student.courseId, student.yearLevel, filters.term);
                const { gwa } = calculateTermGWA(student, subjectsForTerm);
                return gwa !== null ? { ...student, gwa } : null;
            })
            .filter((s): s is Student & { gwa: number } => s !== null)
            .sort((a, b) => (a.gwa || 5) - (b.gwa || 5))
            .slice(0, 10);
    }, [students, filters]);

    return (
        <ReportWrapper title="Top Performing Students" printId="top-performers-printable">
            <table className="w-full text-sm text-left">
                <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                    <tr>
                        <th className="px-4 py-3 font-semibold text-center">Rank</th>
                        <th className="px-4 py-3 font-semibold">Name</th>
                        <th className="px-4 py-3 font-semibold">Program</th>
                        <th className="px-4 py-3 font-semibold text-center">GWA</th>
                    </tr>
                </thead>
                <tbody>
                    {topPerformers.map((student, index) => (
                        <tr key={student.id} className="border-b hover:bg-blue-50">
                            <td className="px-4 py-3 font-bold text-center">{index + 1}</td>
                            <td className="px-4 py-3 font-semibold text-gray-900">{student.name}</td>
                            <td className="px-4 py-3">{student.courseId}</td>
                            <td className="px-4 py-3 text-center font-bold text-blue-800">{student.gwa?.toFixed(3)}</td>
                        </tr>
                    ))}
                </tbody>
             {topPerformers.length === 0 && <p className="text-center p-8 text-gray-500">No student data available for the selected criteria.</p>}
        </ReportWrapper>
    );
};

const SubjectPerformanceReport: React.FC<{ students: Student[], filters: any }> = ({ students, filters }) => {
    const subjectPerformance = useMemo(() => {
        const curriculum = curriculumData.find(c => c.courseId === filters.program);
        if (!curriculum) return [];

        const studentsInProgram = students.filter(s => s.courseId === filters.program && s.enrollmentDetails?.schoolYear === filters.schoolYear && s.enrollmentDetails?.semester === filters.term);
        
        const allSubjectsForProgram = curriculum.years.flatMap(y => y.semesters)
            .filter(s => s.name === filters.term)
            .flatMap(s => s.subjects);
            
        return allSubjectsForProgram.map(subject => {
            let enrollees = 0;
            let passers = 0;
            let failures = 0;
            let totalGwa = 0;

            for(const student of studentsInProgram) {
                 const grade = student.grades[subject.code];
                 if (typeof grade === 'number') {
                     enrollees++;
                     totalGwa += grade;
                     if(grade <= 3.0) passers++;
                     else failures++;
                 }
            }

            return {
                ...subject,
                enrollees,
                passers,
                failures,
                passingRate: enrollees > 0 ? (passers / enrollees) * 100 : 0,
                averageGwa: enrollees > 0 ? totalGwa / enrollees : null
            };
        });

    }, [students, filters]);
    
    return (
        <ReportWrapper title="Academic Performance Summary by Subject" printId="subject-perf-printable">
             <table className="w-full text-sm text-left">
                <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                    <tr>
                        <th className="px-4 py-3 font-semibold">Subject</th>
                        <th className="px-4 py-3 font-semibold text-center">Enrollees</th>
                        <th className="px-4 py-3 font-semibold text-center">Passers</th>
                        <th className="px-4 py-3 font-semibold text-center">Failures</th>
                        <th className="px-4 py-3 font-semibold text-center">Passing Rate</th>
                        <th className="px-4 py-3 font-semibold text-center">Average GWA</th>
                    </tr>
                </thead>
                <tbody>
                    {subjectPerformance.map(subject => (
                        <tr key={subject.code} className="border-b hover:bg-blue-50">
                            <td className="px-4 py-3 font-semibold text-gray-900">{subject.code} - {subject.description}</td>
                            <td className="px-4 py-3 text-center">{subject.enrollees}</td>
                            <td className="px-4 py-3 text-center text-green-700 font-bold">{subject.passers}</td>
                            <td className="px-4 py-3 text-center text-red-700 font-bold">{subject.failures}</td>
                            <td className="px-4 py-3 text-center font-semibold">{subject.passingRate.toFixed(2)}%</td>
                            <td className="px-4 py-3 text-center font-bold text-blue-800">{subject.averageGwa?.toFixed(3) || 'N/A'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
             {subjectPerformance.length === 0 && <p className="text-center p-8 text-gray-500">Please select a program to see the subject performance summary.</p>}
        </ReportWrapper>
    );
};

const StudentRecordReport: React.FC<{ students: Student[], studentId: string }> = ({ students, studentId }) => {
    const student = students.find(s => s.id === studentId);
    const curriculum = student ? curriculumData.find(c => c.courseId === student.courseId) : null;
    
    if (!student || !curriculum) {
        return <p className="text-center p-8 text-gray-500">Could not find student or curriculum data.</p>;
    }

    const { gwa, unitsPassed, failedSubjects } = calculateCumulativeGWA(student);

    return (
        <ReportWrapper title="Student Academic Record" printId="student-record-printable">
            {/* Student Info Header */}
            <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                <h4 className="text-lg font-bold text-blue-900">{student.name}</h4>
                <div className="grid grid-cols-3 gap-4 text-sm mt-2">
                    <p><span className="font-semibold text-gray-600">Student No:</span> {student.studentIdNo}</p>
                    <p><span className="font-semibold text-gray-600">Program:</span> {student.courseId}</p>
                    <p><span className="font-semibold text-gray-600">Year Level:</span> {student.yearLevel}</p>
                </div>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <p className="text-sm font-semibold text-blue-800">Cumulative GWA</p>
                    <p className="text-3xl font-bold text-blue-900">{gwa ? gwa.toFixed(3) : 'N/A'}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center">
                    <p className="text-sm font-semibold text-green-800">Total Units Passed</p>
                    <p className="text-3xl font-bold text-green-900">{unitsPassed} / {curriculum.totalUnits}</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-red-800 text-center">Failed Subjects</p>
                    {failedSubjects.length > 0 ? (
                        <ul className="text-xs text-red-900 mt-1 text-center font-semibold">
                            {failedSubjects.map(s => <li key={s.code}>{s.code}</li>)}
                        </ul>
                    ) : (
                        <p className="text-center font-bold text-red-900 mt-2">None</p>
                    )}
                </div>
            </div>

            {/* Grades per Term */}
            <div className="space-y-6">
                {curriculum.years.map(year => (
                    <div key={year.name}>
                        <h4 className="text-xl font-bold text-blue-800 mb-2">{year.name}</h4>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {year.semesters.map(semester => (
                                <div key={semester.name} className="border rounded-lg overflow-hidden">
                                    <h5 className="font-bold bg-gray-100 p-3 text-gray-800">{semester.name}</h5>
                                    <table className="w-full text-xs">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="p-2 text-left font-semibold">Subject</th>
                                                <th className="p-2 text-center font-semibold">Units</th>
                                                <th className="p-2 text-center font-semibold">Grade</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {semester.subjects.map(subject => {
                                                const grade = student.grades[subject.code];
                                                const gradeColor = typeof grade === 'number' ? (grade > 3.0 ? 'text-red-600' : 'text-green-700') : 'text-gray-400';
                                                return (
                                                    <tr key={subject.code} className="border-t">
                                                        <td className="p-2">{subject.code}</td>
                                                        <td className="p-2 text-center">{subject.units}</td>
                                                        <td className={`p-2 text-center font-bold ${gradeColor}`}>
                                                            {typeof grade === 'number' ? grade.toFixed(2) : '---'}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </ReportWrapper>
    );
};

const ReportWrapper: React.FC<{ title: string, printId: string, children: React.ReactNode }> = ({ title, printId, children }) => {
    const handlePrint = () => {
        const printContents = document.getElementById(printId)?.innerHTML;
        const originalContents = document.body.innerHTML;
        if (printContents) {
            document.body.innerHTML = printContents;
            window.print();
            document.body.innerHTML = originalContents;
            window.location.reload(); // Simple way to restore event listeners
        }
    };
    return (
        <div id={printId} className="bg-white rounded-xl shadow-lg mt-6">
            <div className="p-5 flex justify-between items-center border-b print:border-none">
                <h3 className="text-xl font-bold text-blue-900 print:text-black">{title}</h3>
                <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 font-bold rounded-lg hover:bg-blue-200 transition text-sm print:hidden">
                    <PrintIcon className="w-5 h-5" />
                    Print
                </button>
            </div>
            <div className="p-5 overflow-x-auto">
                {children}
            </div>
        </div>
    );
};

// --- MAIN COMPONENT ---

const tabConfig: Record<string, string> = {
    deansList: "Dean's List",
    topPerformers: "Top Performers",
    subjectPerformance: "Subject Performance",
    studentRecord: "Student Record"
};

const Reports: React.FC<{ students: Student[] }> = ({ students }) => {
    const [activeTab, setActiveTab] = useState('deansList');
    const [filters, setFilters] = useState({
        schoolYear: '2023-2024',
        term: 'First Semester',
        program: 'ALL',
        studentId: '',
    });
    const [showReport, setShowReport] = useState(false);

    const handleGenerate = () => {
        if (activeTab === 'studentRecord' && !filters.studentId) {
            alert('Please select a student to generate a record.');
            return;
        }
        setShowReport(true);
    };

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setShowReport(false);
    };
    
    const handleTabChange = (tab: string) => {
        setActiveTab(tab);
        if(tab === 'subjectPerformance' && filters.program === 'ALL') {
            setFilters(prev => ({...prev, program: programOptions.find(p => p !== 'ALL') || 'ALL'}));
        }
        if (tab !== 'studentRecord') {
            setFilters(prev => ({...prev, studentId: ''}));
        }
        setShowReport(false);
    };

    const programOptions = useMemo(() => {
        return ['ALL', ...Array.from(new Set(students.map(s => s.courseId)))];
    }, [students]);

    const studentOptions = useMemo(() => {
        return students.slice().sort((a,b) => a.name.localeCompare(b.name));
    }, [students]);


    return (
        <div className="p-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4">
                    <div>
                        <h2 className="text-2xl font-bold text-blue-900">Academic Reports</h2>
                        <p className="text-sm text-gray-500 mt-1">Generate and view academic performance reports.</p>
                    </div>
                </div>

                <div className="mb-6">
                    <div className="bg-blue-50 p-1.5 rounded-xl flex items-center justify-start space-x-1 sm:space-x-2 overflow-x-auto">
                        {Object.entries(tabConfig).map(([key, name]) => (
                            <button
                                key={key}
                                onClick={() => handleTabChange(key)}
                                className={`px-4 sm:px-5 py-2 text-sm font-bold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400 whitespace-nowrap ${
                                    activeTab === key
                                    ? 'bg-white text-blue-800 shadow-md'
                                    : 'text-gray-600 hover:bg-blue-100 hover:text-blue-800'
                                }`}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </div>

                {activeTab === 'studentRecord' ? (
                     <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div className="md:col-span-3">
                           <label className="block text-sm font-medium text-gray-700 mb-1">Select Student</label>
                           <select name="studentId" value={filters.studentId} onChange={handleFilterChange} className="w-full py-2.5 px-4 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors">
                               <option value="">-- Choose a student --</option>
                               {studentOptions.map(s => <option key={s.id} value={s.id}>{s.name} ({s.studentIdNo})</option>)}
                           </select>
                        </div>
                        <div className="md:col-span-1">
                           <button onClick={handleGenerate} className="w-full px-4 py-2.5 bg-yellow-400 text-blue-900 font-bold rounded-lg hover:bg-yellow-500 transition-transform transform hover:scale-105 shadow-md">
                               Generate Report
                           </button>
                        </div>
                     </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">School Year</label>
                            <select name="schoolYear" value={filters.schoolYear} onChange={handleFilterChange} className="w-full py-2.5 px-4 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors">
                                <option>2025-2026</option>
                                <option>2024-2025</option>
                                <option>2023-2024</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Term</label>
                            <select name="term" value={filters.term} onChange={handleFilterChange} className="w-full py-2.5 px-4 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors">
                                <option>First Semester</option>
                                <option>Second Semester</option>
                            </select>
                        </div>
                        {(activeTab === 'topPerformers' || activeTab === 'subjectPerformance') && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Program</label>
                                <select name="program" value={filters.program} onChange={handleFilterChange} className="w-full py-2.5 px-4 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors">
                                    {programOptions.map(p => (
                                        <option key={p} value={p} disabled={activeTab === 'subjectPerformance' && p === 'ALL'}>{p}</option>
                                    ))}
                                </select>
                            </div>
                        )}
                        <div className={ (activeTab === 'topPerformers' || activeTab === 'subjectPerformance') ? 'md:col-span-1' : 'md:col-span-1 md:col-start-4'}>
                            <button onClick={handleGenerate} className="w-full px-4 py-2.5 bg-yellow-400 text-blue-900 font-bold rounded-lg hover:bg-yellow-500 transition-transform transform hover:scale-105 shadow-md">
                                Generate Report
                            </button>
                        </div>
                    </div>
                )}
            </div>
            
            {!showReport && (
                 <div className="text-center py-16 bg-white rounded-xl shadow-lg mt-6">
                    <ReportsIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-lg font-semibold text-gray-900">Generate a Report</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        {activeTab === 'studentRecord'
                            ? 'Select a student and click "Generate Report" to view their full academic record.'
                            : 'Select a report type, apply filters, and click "Generate Report" to view data.'
                        }
                    </p>
                </div>
            )}
            
            {showReport && (
                <>
                    {activeTab === 'deansList' && <DeansListReport students={students} filters={filters} />}
                    {activeTab === 'topPerformers' && <TopPerformersReport students={students} filters={filters} />}
                    {activeTab === 'subjectPerformance' && <SubjectPerformanceReport students={students} filters={filters} />}
                    {activeTab === 'studentRecord' && filters.studentId && <StudentRecordReport students={students} studentId={filters.studentId} />}
                </>
            )}
        </div>
    );
};

export default Reports;
