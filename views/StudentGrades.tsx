import React, { useState, useMemo } from 'react';
import { Student, StudentGrade, Subject } from '../types';
import { curriculumData } from '../data/curriculumData';

interface StudentGradesProps {
    students: Student[];
    // FIX: Changed studentId from number to string to match the Student type.
    handleUpdateGrades: (gradesToUpdate: { studentId: string; subjectCode: string; grade: number | null }[]) => void;
    onOpenGradeUploadModal: () => void;
}

const calculateGWA = (grades: StudentGrade, subjects: Subject[]): number | null => {
    let totalWeightedGrade = 0;
    let totalUnits = 0;

    subjects.forEach(subject => {
        const grade = grades[subject.code];
        if (typeof grade === 'number' && subject.units > 0) {
            totalWeightedGrade += grade * subject.units;
            totalUnits += subject.units;
        }
    });

    return totalUnits > 0 ? totalWeightedGrade / totalUnits : null;
};

const StudentGrades: React.FC<StudentGradesProps> = ({ students, handleUpdateGrades, onOpenGradeUploadModal }) => {
    // FIX: Changed selectedStudentId state to handle string IDs.
    const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
    const [editableGrades, setEditableGrades] = useState<StudentGrade>({});
    
    const studentOptions = useMemo(() => {
        return students
            .filter(s => s.isActive)
            .sort((a, b) => a.name.localeCompare(b.name))
            .map(s => ({ value: s.id, label: `${s.name} (${s.studentIdNo})` }));
    }, [students]);

    const selectedStudent = useMemo(() => {
        if (!selectedStudentId) return null;
        // FIX: Comparison is now between two strings, resolving the type error.
        const student = students.find(s => s.id === selectedStudentId);
        if (student) {
            setEditableGrades(student.grades);
        }
        return student;
    }, [selectedStudentId, students]);

    const curriculum = useMemo(() => {
        if (!selectedStudent) return null;
        return curriculumData.find(c => c.courseId === selectedStudent.courseId);
    }, [selectedStudent]);

    const handleGradeChange = (subjectCode: string, value: string) => {
        const grade = value === '' ? null : parseFloat(value);
         if (value === '' || (!isNaN(grade as number) && (grade as number) >= 1.0 && (grade as number) <= 5.0)) {
            setEditableGrades(prev => ({ ...prev, [subjectCode]: grade }));
        }
    };
    
    const handleSaveGrades = () => {
        if (!selectedStudent) return;
        const gradesToUpdate = Object.entries(editableGrades)
            .map(([subjectCode, grade]) => ({
                // FIX: selectedStudent.id is a string, which now matches the expected type.
                studentId: selectedStudent.id,
                subjectCode,
                grade,
            }));
        handleUpdateGrades(gradesToUpdate);
        alert('Grades have been saved!');
    };

    return (
        <div className="p-6">
            <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-blue-900">Grades Management</h2>
                        <p className="text-sm text-gray-500 mt-1">Select a student to edit their record or upload grades in batches.</p>
                    </div>
                    <button
                        onClick={onOpenGradeUploadModal}
                        className="px-4 py-2 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-sm"
                    >
                        Upload Grades in Batches
                    </button>
                </div>
                 <div className="mt-6">
                    <label htmlFor="student-select" className="block text-sm font-medium text-gray-700 mb-2">Select Student</label>
                    <select
                        id="student-select"
                        value={selectedStudentId || ''}
                        onChange={e => setSelectedStudentId(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    >
                        <option value="">-- Choose a student --</option>
                        {studentOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                </div>
            </div>

            {selectedStudent && curriculum && (
                <div className="space-y-8">
                    {curriculum.years.map(year => (
                        <div key={year.name}>
                            <h3 className="text-xl font-bold text-blue-800 mb-2">{year.name}</h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {year.semesters.map(semester => {
                                    const gwa = calculateGWA(editableGrades, semester.subjects);
                                    return (
                                        <div key={semester.name} className="bg-white p-4 rounded-lg shadow-md">
                                            <div className="flex justify-between items-center mb-3">
                                                <h4 className="text-lg font-semibold text-blue-900">{semester.name}</h4>
                                                <span className="font-bold text-blue-800 bg-yellow-300 px-3 py-1 rounded-full text-sm">
                                                    GWA: {gwa ? gwa.toFixed(3) : 'N/A'}
                                                </span>
                                            </div>
                                            <table className="w-full text-sm">
                                                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                                    <tr>
                                                        <th className="p-2 text-left font-semibold">Subject</th>
                                                        <th className="p-2 text-center font-semibold w-28">Grade</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {semester.subjects.map(subject => (
                                                        <tr key={subject.code} className="border-t">
                                                            <td className="p-2">
                                                                <span className="font-mono text-xs block text-gray-500">{subject.code}</span>
                                                                {subject.description}
                                                            </td>
                                                            <td className="p-1">
                                                                <input
                                                                    type="text"
                                                                    value={editableGrades[subject.code] ?? ''}
                                                                    onChange={e => handleGradeChange(subject.code, e.target.value)}
                                                                    className="w-full text-center p-1.5 border rounded-md shadow-sm"
                                                                    placeholder="e.g., 1.75"
                                                                />
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                     <div className="mt-6 flex justify-end">
                        <button onClick={handleSaveGrades} className="px-8 py-3 bg-yellow-400 text-blue-900 font-bold rounded-lg hover:bg-yellow-500 transition shadow-md">
                            Save All Changes
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentGrades;