import React from 'react';
import { Student } from '../types';
import { curriculumData } from '../data/curriculumData';

// This function will generate more realistic mock grades.
// Not all grade periods will be filled.
const generateMockGrades = () => {
    const grades = {
        prelim: null as string | null,
        midterm: null as string | null,
        prefinals: null as string | null,
        finals: null as string | null,
        finalGrade: null as string | null,
    };

    // Prelim is almost always present
    if (Math.random() > 0.05) {
        grades.prelim = (75 + Math.random() * 25).toFixed(2);
    }

    // Midterm is common if prelim is present
    if (grades.prelim && Math.random() > 0.1) {
        grades.midterm = (75 + Math.random() * 25).toFixed(2);
    }
    
    // Prefinals and finals are less common
    if (grades.midterm && Math.random() > 0.6) {
        grades.prefinals = (75 + Math.random() * 25).toFixed(2);
    }
    
    if (grades.prefinals && Math.random() > 0.5) {
        grades.finals = (75 + Math.random() * 25).toFixed(2);
    }

    const availableGrades = [grades.prelim, grades.midterm, grades.prefinals, grades.finals]
        .filter((g): g is string => g !== null)
        .map(Number);
        
    if (availableGrades.length >= 2) { // Calculate final grade if at least 2 major exams are done
        const finalGradeValue = availableGrades.reduce((a, b) => a + b, 0) / availableGrades.length;
        if (finalGradeValue >= 75) {
             grades.finalGrade = finalGradeValue.toFixed(2);
        }
    }

    return grades;
};


// Reformat "First Middle Last" to "LAST, FIRST MIDDLE"
const formatNameForDisplay = (name: string): string => {
    if (!name) return '';
    const parts = name.trim().split(/\s+/);
    if (parts.length < 2) return name.toUpperCase();
    const lastName = parts.pop() || '';
    return `${lastName.toUpperCase()}, ${parts.join(' ').toUpperCase()}`;
};

const StudentGradesView: React.FC<{ student: Student; onBack: () => void; }> = ({ student, onBack }) => {
    const curriculum = curriculumData.find(c => c.courseId === student.courseId);
    
    const isSHS = ['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'].includes(student.courseId);
    
    // Use enrollment details if available, otherwise make a best guess
    const yearIndex = isSHS ? student.yearLevel - 11 : student.yearLevel - 1;
    const semesterIndex = student.enrollmentDetails?.semester === 'Second Semester' ? 1 : 0;
    
    const currentYear = curriculum?.years[yearIndex];
    const currentSemester = currentYear?.semesters[semesterIndex];

    const subjectsWithGrades = currentSemester?.subjects.map(subject => ({
        ...subject,
        grades: generateMockGrades()
    })) || [];
    
    const totalUnits = subjectsWithGrades.reduce((sum, s) => sum + (s.units || 0), 0);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="p-6">
             <style>{`
                @media print {
                    body > *:not(#grades-view-printable-area) {
                        display: none;
                    }
                    #grades-view-printable-area, #grades-view-printable-area * {
                        visibility: visible;
                    }
                    #grades-view-printable-area {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        box-shadow: none !important;
                        border: none !important;
                        padding: 0.5in;
                        font-size: 10pt;
                    }
                }
            `}</style>
            <div className="print:hidden mb-6 flex justify-between items-center">
                <button onClick={onBack} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition">
                    &larr; Back to List
                </button>
                <button 
                    onClick={handlePrint}
                    className="px-4 py-2 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-md"
                >
                    Print Grades
                </button>
            </div>
            
            <div id="grades-view-printable-area" className="bg-white p-8 rounded-lg shadow-lg font-mono text-sm max-w-4xl mx-auto">
                 <div className="text-center mb-8">
                    <h1 className="font-bold text-xl">STI College Davao</h1>
                    <p className="text-xs">506 J.P. Laurel Ave., cor. Acacia, Davao City</p>
                    <p className="text-xs">082 2220914 or 305219</p>
                </div>

                 <div className="grid grid-cols-2 gap-x-8 gap-y-2 mb-6">
                    <div className="flex">
                        <span className="w-32 font-semibold">Student No</span>
                        <span>: {student.studentIdNo}</span>
                    </div>
                    <div className="flex">
                        <span className="w-32 font-semibold">Program</span>
                        <span>: {student.courseId}</span>
                    </div>
                    <div className="flex">
                        <span className="w-32 font-semibold">Student Name</span>
                        <span>: {formatNameForDisplay(student.name)}</span>
                    </div>
                    <div className="flex">
                        <span className="w-32 font-semibold">Level</span>
                        <span>: {isSHS ? `Grade ${student.yearLevel}` : `${student.yearLevel}Y1`}</span>
                    </div>
                </div>

                <h2 className="font-bold text-base mb-4">
                    Copy of Grades for the Period: {student.enrollmentDetails?.schoolYear || '2025-2026'}/{student.enrollmentDetails?.semester === 'Second Semester' ? '2nd' : '1st'} Term
                </h2>

                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b-2 border-black">
                            <th className="pb-1 font-semibold underline">COURSE CODE</th>
                            <th className="pb-1 font-semibold underline">COURSE DESCRIPTION</th>
                            <th className="pb-1 font-semibold underline text-right pr-4">UNITS</th>
                            <th className="pb-1 font-semibold underline text-right pr-4">PRELIM</th>
                            <th className="pb-1 font-semibold underline text-right pr-4">MIDTERM</th>
                            <th className="pb-1 font-semibold underline text-right pr-4">PREFINALS</th>
                            <th className="pb-1 font-semibold underline text-right pr-4">FINALS</th>
                            <th className="pb-1 font-semibold underline text-right pr-4">FINAL GRADE</th>
                        </tr>
                    </thead>
                    <tbody>
                        {subjectsWithGrades.map(({ code, description, units, grades }) => (
                            <tr key={code}>
                                <td className="py-2">{code}</td>
                                <td className="py-2">{description}</td>
                                <td className="py-2 text-right pr-4">{typeof units === 'number' ? units.toFixed(2) : '0.00'}</td>
                                <td className="py-2 text-right pr-4">{grades.prelim || ''}</td>
                                <td className="py-2 text-right pr-4">{grades.midterm || ''}</td>
                                <td className="py-2 text-right pr-4">{grades.prefinals || ''}</td>
                                <td className="py-2 text-right pr-4">{grades.finals || ''}</td>
                                <td className="py-2 text-right pr-4">{grades.finalGrade || ''}</td>
                            </tr>
                        ))}
                        <tr>
                            <td colSpan={2} className="pt-4 text-right font-bold">Total:</td>
                            <td className="pt-4 text-right pr-4 font-bold">{totalUnits.toFixed(2)}</td>
                            <td colSpan={5}></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentGradesView;