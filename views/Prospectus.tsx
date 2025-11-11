import React, { useState } from 'react';
import { curriculumData } from '../data/curriculumData';
import { Curriculum, Semester, Subject } from '../types';

const SemesterTable: React.FC<{ semester: Semester }> = ({ semester }) => {
    const totalUnits = semester.subjects.reduce((sum, s) => sum + s.units, 0);

    return (
        <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200 break-inside-avoid">
            <h4 className="text-lg font-semibold text-blue-900 mb-3">{semester.name}</h4>
            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b bg-gray-50">
                        <th className="p-2 text-left font-semibold text-blue-900">Course Code</th>
                        <th className="p-2 text-left font-semibold text-blue-900">Course Description</th>
                        <th className="p-2 text-center font-semibold text-blue-900">Units</th>
                        <th className="p-2 text-center font-semibold text-blue-900">Lec</th>
                        <th className="p-2 text-center font-semibold text-blue-900">Lab</th>
                        <th className="p-2 text-left font-semibold text-blue-900">Pre-requisites</th>
                    </tr>
                </thead>
                <tbody className="text-gray-800">
                    {semester.subjects.map(subject => (
                        <tr key={subject.code} className="border-t">
                            <td className="p-2 font-mono">{subject.code}</td>
                            <td className="p-2">{subject.description}</td>
                            <td className="p-2 text-center">{subject.units}</td>
                            <td className="p-2 text-center">{subject.lec}</td>
                            <td className="p-2 text-center">{subject.lab}</td>
                            <td className="p-2">{subject.preRequisites.join(', ') || 'None'}</td>
                        </tr>
                    ))}
                    <tr className="border-t-2 font-bold bg-gray-50 text-gray-900">
                        <td className="p-2" colSpan={2}>TOTAL</td>
                        <td className="p-2 text-center">{totalUnits}</td>
                        <td className="p-2" colSpan={3}></td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

const Prospectus: React.FC = () => {
    const coursesToShow = ['BSIT', 'BSCS', 'BSCpE', 'ACT', 'BSTM', 'BSHM', 'TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'];
    const filteredCurriculumData = curriculumData.filter(c => coursesToShow.includes(c.courseId));
    
    const [selectedCourse, setSelectedCourse] = useState<Curriculum>(filteredCurriculumData[0]);

    return (
        <div className="p-6">
            <div className="bg-white rounded-lg shadow-lg">
                <div className="p-4 border-b">
                    <h2 className="text-xl font-bold text-blue-900">Course Prospectus</h2>
                    <p className="text-sm text-gray-600">Browse the curriculum for each program.</p>
                </div>
                
                <div className="flex border-b overflow-x-auto">
                    {filteredCurriculumData.map(curriculum => (
                        <button
                            key={curriculum.courseId}
                            onClick={() => setSelectedCourse(curriculum)}
                            className={`px-6 py-3 font-semibold text-sm focus:outline-none transition-colors duration-200 whitespace-nowrap ${
                                selectedCourse.courseId === curriculum.courseId
                                ? 'border-b-4 border-yellow-400 text-blue-800'
                                : 'text-gray-700 hover:bg-blue-50'
                            }`}
                        >
                            {curriculum.courseCode}
                        </button>
                    ))}
                </div>

                <div className="p-6 bg-gray-50">
                    <div className="text-center mb-6 p-4 bg-white rounded-lg border">
                        <h3 className="text-2xl font-bold text-blue-900 mb-1">{selectedCourse.courseName} ({selectedCourse.courseCode})</h3>
                        <p className="text-gray-700">Reference: Curriculum effective S.Y. 2025-2026</p>
                        <p className="text-gray-700 font-semibold">Total Units: {selectedCourse.totalUnits}</p>
                    </div>

                    <div className="space-y-8">
                        {selectedCourse.years.map(year => (
                            <div key={year.name}>
                                <h4 className="text-xl font-bold text-blue-800 mb-4 text-center bg-yellow-200 p-2 rounded-md">{year.name}</h4>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {year.semesters.map(semester => (
                                        <SemesterTable key={semester.name} semester={semester} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Prospectus;