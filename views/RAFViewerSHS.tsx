import React, { useState, useMemo } from 'react';
import { Student, Section, Room, ClassSchedule, Subject, StudentStatus } from '../types';
import { curriculumData } from '../data/curriculumData';
import { STILogo, RefreshIcon, PrintIcon } from '../components/icons';

interface RAFViewerProps {
    students: Student[];
    sections: Section[];
    rooms: Room[];
    schedules: ClassSchedule[];
}

const syTermOptions = [
    { value: '2025-2026_First Semester', label: 'SY 2025-2026 1st Term' },
    { value: '2025-2026_Second Semester', label: 'SY 2025-2026 2nd Term' },
    { value: '2024-2025_First Semester', label: 'SY 2024-2025 1st Term' },
    { value: '2024-2025_Second Semester', label: 'SY 2024-2025 2nd Term' },
];

const formatNameForDropdown = (name: string): string => {
    const parts = name.split(' ');
    if (parts.length <= 1) return name;
    const lastName = parts.pop();
    return `${lastName}, ${parts.join(' ')}`;
};

const shsCourses = ['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'];

const RAFViewerSHS: React.FC<RAFViewerProps> = ({ students, sections, rooms, schedules }) => {
    const [syTerm, setSyTerm] = useState(syTermOptions[0].value);
    const [searchByStudentId, setSearchByStudentId] = useState('');
    const [selectedStudentId, setSelectedStudentId] = useState<string>('');
    const [studentForReport, setStudentForReport] = useState<Student | null>(null);
    const [error, setError] = useState('');
    
    const selectableStudents = useMemo(() => {
        return students.filter(s => 
            shsCourses.includes(s.courseId)
        ).sort((a,b) => formatNameForDropdown(a.name).localeCompare(formatNameForDropdown(b.name)));
    }, [students]);

    const handleViewReport = () => {
        setError('');
        setStudentForReport(null);
        let foundStudent: Student | undefined;
        const [year, term] = syTerm.split('_');

        if (searchByStudentId.trim()) {
            foundStudent = students.find(s => s.studentIdNo === searchByStudentId.trim());
        } else if (selectedStudentId) {
            foundStudent = students.find(s => s.id === selectedStudentId);
        } else {
            setError('Please search by Student No. or select a student name.');
            return;
        }

        if (foundStudent) {
            if (
                shsCourses.includes(foundStudent.courseId) &&
                foundStudent.status === StudentStatus.Enrolled &&
                foundStudent.enrollmentDetails?.schoolYear === year &&
                foundStudent.enrollmentDetails?.semester === term
            ) {
                setStudentForReport(foundStudent);
                setSelectedStudentId(String(foundStudent.id));
                setSearchByStudentId(foundStudent.studentIdNo);
            } else if (!shsCourses.includes(foundStudent.courseId)) {
                setError(`Student ${foundStudent.name} is not a Senior High School student.`);
            } else {
                setError(`Student ${foundStudent.name} is not enrolled for the selected term.`);
            }
        } else {
             setError('Student not found with the provided details.');
        }
    };
    
    const handlePrint = () => window.print();

    const handleRefresh = () => {
        setSyTerm(syTermOptions[0].value);
        setSearchByStudentId('');
        setSelectedStudentId('');
        setStudentForReport(null);
        setError('');
    };

    return (
        <div className="p-6">
            <div className="bg-white p-6 rounded-xl shadow-lg mb-6 print:hidden">
                <div className="pb-4 mb-4 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-blue-900">View Registration Assessment Form - SHS</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                    <div className="lg:col-span-1">
                        <label htmlFor="syTerm" className="block text-sm font-medium text-gray-700 mb-1">SY & Term*</label>
                        <select id="syTerm" value={syTerm} onChange={e => setSyTerm(e.target.value)} className="mt-1 block w-full py-2.5 px-4 text-black bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
                            {syTermOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                        </select>
                    </div>
                    <div className="lg:col-span-1">
                        <label htmlFor="searchById" className="block text-sm font-medium text-gray-700 mb-1">Search by Student No.</label>
                        <input type="text" id="searchById" value={searchByStudentId} onChange={e => setSearchByStudentId(e.target.value)} placeholder="e.g., 2000..." className="mt-1 block w-full py-2.5 px-4 text-black bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" />
                    </div>
                    <div className="lg:col-span-2">
                        <label htmlFor="searchByName" className="block text-sm font-medium text-gray-700 mb-1">Or Select Student Name*</label>
                        <select id="searchByName" value={selectedStudentId} onChange={e => setSelectedStudentId(e.target.value)} className="mt-1 block w-full py-2.5 px-4 text-black bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
                            <option value="">-- Select a Student ({selectableStudents.length} found) --</option>
                            {selectableStudents.map(s => <option key={s.id} value={s.id}>{formatNameForDropdown(s.name)}</option>)}
                        </select>
                    </div>
                    <div className="lg:col-span-1 flex gap-2">
                      <button onClick={handleViewReport} className="w-full px-5 py-2.5 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-sm">
                          View
                      </button>
                      <button onClick={handleRefresh} className="p-2.5 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-colors" title="Refresh">
                           <RefreshIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {error && <div className="text-red-600 text-sm font-semibold mt-4 text-center bg-red-100 p-3 rounded-lg">{error}</div>}
            </div>

            {studentForReport && (
                <div id="raf-printable-area-container" className="bg-white rounded-xl shadow-lg">
                    <RAFDisplay student={studentForReport} students={students} sections={sections} rooms={rooms} schedules={schedules} />
                    <div className="text-right p-6 print:hidden">
                         <button onClick={handlePrint} className="flex items-center gap-2 px-5 py-2 bg-yellow-400 text-blue-900 font-bold rounded-lg hover:bg-yellow-500 transition shadow-sm">
                            <PrintIcon className="w-5 h-5" />
                           Print RAF
                        </button>
                    </div>
                </div>
            )}
            <style>{`
                @media print {
                    body > * { visibility: hidden; }
                    #raf-printable-area-display, #raf-printable-area-display * { visibility: visible; }
                    #raf-printable-area-display { position: absolute; left: 0; top: 0; width: 100%; margin: 0; padding: 0.25in; border: none; box-shadow: none; font-size: 9pt; }
                }
            `}</style>
        </div>
    );
};


const RAFDisplay: React.FC<RAFViewerProps & { student: Student }> = ({ student, sections, rooms, schedules }) => {
    const studentSection = sections.find(s => s.id === student.sectionId);
    
    const academicRows = student.enrolledSubjects.flatMap(subjectCode => {
        const subject = curriculumData.flatMap(c => c.years).flatMap(y => y.semesters).flatMap(s => s.subjects).find(s => s.code === subjectCode);
        if (!subject) return [];

        const classSchedules = schedules.filter(sc => sc.sectionId === student.sectionId && sc.subjectCode === subjectCode);
        
        if (classSchedules.length === 0) return [{ subject, schedule: null, room: null }];

        return classSchedules.map(schedule => ({ subject, schedule, room: rooms.find(r => r.id === schedule.roomId) }));
    });

    const tuitionFee = 20000.00; // Fixed tuition for SHS
    const otherSchoolFees = 5000.00;
    const miscellaneousFees = 3000.00;
    const totalAssessment = tuitionFee + otherSchoolFees + miscellaneousFees;
    const netAssessment = totalAssessment;

    const nameParts = student.name.split(' ');
    const lastName = nameParts.pop() || '';
    const formattedName = `${lastName.toUpperCase()}, ${nameParts.join(' ').toUpperCase()}`;

    return (
        <div id="raf-printable-area-display" className="p-8 font-sans text-xs text-gray-900 bg-white">
            <header className="flex items-start justify-between mb-4 border-b-2 pb-4 border-gray-300">
                <div className="text-left">
                    <h1 className="font-bold text-xl text-blue-900">STI COLLEGE DAVAO</h1>
                    <p className="text-gray-600">506 J.P. Laurel Ave., cor. Acacia, Davao City</p>
                    <p className="text-gray-600">Tel. No.: 082 2220914 or 305219</p>
                </div>
                 <p className="text-right font-bold text-gray-700">Registration and<br/>Assessment Form</p>
            </header>

            <table className="w-full border-collapse border border-gray-400 mb-4">
                <tbody className="text-gray-900">
                    <tr className="bg-gray-100">
                        <td className="border border-gray-400 p-2" colSpan={4}><b className="text-blue-900">Student Information</b></td>
                    </tr>
                    <tr>
                        <td className="border border-gray-400 p-2 font-mono"><b>{student.studentIdNo}</b></td>
                        <td className="border border-gray-400 p-2"><b>SY & Term:</b> {student.enrollmentDetails?.schoolYear}/{student.enrollmentDetails?.semester === 'First Semester' ? '1T' : '2T'}</td>
                        <td className="border border-gray-400 p-2"><b>Track/Strand:</b> {student.courseId}</td>
                        <td className="border border-gray-400 p-2"><b>Grade Level:</b> {student.yearLevel}</td>
                    </tr>
                    <tr>
                        <td className="border-t border-gray-400 pt-1 px-2 text-center text-gray-500 text-[8pt]">Student No.</td>
                        <td className="border-t border-gray-400 p-2 font-bold text-center" colSpan={3}>{formattedName}</td>
                    </tr>
                </tbody>
            </table>

            <p className="font-bold text-center my-2 text-sm text-blue-900 tracking-wider">ACADEMIC</p>
            <table className="w-full border-collapse border border-gray-400 text-[8pt]">
                <thead className="bg-gray-100 font-semibold text-gray-700">
                    <tr>
                        <th className="border border-gray-400 p-2 text-left">Subject Description</th>
                        <th className="border border-gray-400 p-2">Section</th>
                        <th className="border border-gray-400 p-2">Days</th>
                        <th className="border border-gray-400 p-2">Time</th>
                        <th className="border border-gray-400 p-2">Room</th>
                        <th className="border border-gray-400 p-2 text-left">Instructor</th>
                    </tr>
                </thead>
                <tbody className="text-gray-900">
                    {academicRows.map((row, index) => (
                        <tr key={index} className="border-b border-gray-300">
                            <td className="border-x border-gray-400 p-2 font-semibold">{row.subject.description}</td>
                            <td className="border-x border-gray-400 p-2 text-center">{studentSection?.name}</td>
                            <td className="border-x border-gray-400 p-2 text-center">{row.schedule?.day.substring(0,3).toUpperCase()}</td>
                            <td className="border-x border-gray-400 p-2 text-center">{row.schedule ? `${new Date(`1970-01-01T${row.schedule.startTime}`).toLocaleTimeString('en-US', {hour: '2-digit', minute: '2-digit'})} - ${new Date(`1970-01-01T${row.schedule.endTime}`).toLocaleTimeString('en-US', {hour: '2-digit', minute: '2-digit'})}` : 'TBA'}</td>
                            <td className="border-x border-gray-400 p-2 text-center">{row.room?.name || 'TBA'}</td>
                            <td className="border-x border-gray-400 p-2">{row.schedule?.instructorName || 'TBA'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

             <p className="font-bold text-center my-2 text-sm text-blue-900 tracking-wider">FINANCIAL</p>
             <div className="grid grid-cols-2 gap-0 border-2 border-gray-400">
                <div className="p-2 border-r border-gray-400">
                    <p className="font-bold mb-2">CHARGES</p>
                    <div className="flex justify-between text-gray-800"><span className="pl-4">TUITION FEES</span><span className="font-mono">{tuitionFee.toFixed(2)}</span></div>
                    <div className="flex justify-between text-gray-800"><span className="pl-4">OTHER SCHOOL FEES</span><span className="font-mono">{otherSchoolFees.toFixed(2)}</span></div>
                    <div className="flex justify-between text-gray-800"><span className="pl-4">MISCELLANEOUS FEES</span><span className="font-mono">{miscellaneousFees.toFixed(2)}</span></div>
                </div>
                 <div className="p-2">
                    <p className="font-bold mb-2">PAYMENTS & ADJUSTMENTS</p>
                    {/* Placeholder for payments */}
                 </div>
                 <div className="col-span-2 border-t border-gray-400 bg-gray-100 p-2 grid grid-cols-2">
                     <div className="border-r border-gray-400 pr-2">
                        <div className="flex justify-between font-bold"><span>Total Assessment</span><span className="font-mono">{totalAssessment.toFixed(2)}</span></div>
                        <div className="flex justify-between text-gray-800 mt-2"><span className="pl-4">SCHOLARSHIP/DISCOUNT</span><span className="font-mono">(0.00)</span></div>
                        <div className="flex justify-between font-bold mt-2"><span>NET ASSESSMENT</span><span className="font-mono">{netAssessment.toFixed(2)}</span></div>
                     </div>
                     <div className="pl-2">
                         <div className="flex justify-between font-bold"><span>Total Payments</span><span className="font-mono">0.00</span></div>
                         <div className="flex justify-between font-bold mt-2"><span>OUTSTANDING BALANCE</span><span className="font-mono">{netAssessment.toFixed(2)}</span></div>
                     </div>
                 </div>
             </div>
             
             <p className="text-[7pt] mt-4 text-gray-600">THIS IS A SYSTEM GENERATED ASSESSMENT. ANY ALTERATION BY THE SCHOOL OR ANY OTHER PARTY IS NOT AUTHORIZED AND MAY RENDER YOUR ENROLLMENT AND PAYMENT INVALID. PLEASE REPORT ANY VIOLATION TO REPORT@STI.EDU.</p>
             <div className="flex justify-end mt-4 text-[8pt] text-gray-500">
                <span>Date Printed: {new Date().toLocaleString()}</span>
             </div>
        </div>
    );
};

export default RAFViewerSHS;
