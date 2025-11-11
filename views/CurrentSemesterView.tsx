
import React from 'react';
import { Student } from '../types';
import { curriculumData } from '../data/curriculumData';

interface CurrentSemesterViewProps {
    student: Student;
    onBack: () => void;
    onProceedToEvaluation: (student: Student) => void;
}

const CurrentSemesterView: React.FC<CurrentSemesterViewProps> = ({ student, onBack, onProceedToEvaluation }) => {
    const curriculum = curriculumData.find(c => c.courseId === student.courseId);

    // Assuming "this semester" is the last semester of the student's current year level
    const currentYear = curriculum?.years[student.yearLevel - 1];
    const currentSemester = currentYear?.semesters[currentYear.semesters.length - 1];

    return (
        <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
                 <button onClick={onBack} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition">
                    &larr; Back to List
                </button>
                 <button onClick={() => onProceedToEvaluation(student)} className="px-4 py-2 bg-yellow-400 text-blue-900 font-bold rounded-lg hover:bg-yellow-500 transition shadow-md">
                    Proceed to Input Grades &rarr;
                </button>
            </div>


            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-blue-900">{student.name}</h2>
                    <p className="text-gray-600">Student ID: {student.studentIdNo}</p>
                    <p className="text-gray-600">Course: {curriculum?.courseName}</p>
                </div>

                {currentSemester ? (
                    <div>
                        <h3 className="text-xl font-bold text-blue-800 mb-4">{`${currentYear?.name || ''} - ${currentSemester.name}`}</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                                    <tr>
                                        <th className="p-4 font-semibold tracking-wider">Code</th>
                                        <th className="p-4 font-semibold tracking-wider">Description</th>
                                        <th className="p-4 font-semibold tracking-wider text-center">Units</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {currentSemester.subjects.map(subject => (
                                        <tr key={subject.code} className="hover:bg-blue-50">
                                            <td className="p-4 whitespace-nowrap font-mono text-gray-800">{subject.code}</td>
                                            <td className="p-4 text-gray-900">{subject.description}</td>
                                            <td className="p-4 text-center text-gray-700">{subject.units}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <p className="text-center p-8 text-gray-500">Could not determine current semester subjects for this student.</p>
                )}
            </div>
        </div>
    );
};

export default CurrentSemesterView;