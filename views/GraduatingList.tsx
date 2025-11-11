import React, { useState, useMemo } from 'react';
import { Student, StudentStatus } from '../types';
import { curriculumData } from '../data/curriculumData';
import { PrintIcon } from '../components/icons';

interface ListOfGraduatesProps {
  students: Student[];
  onViewStudent: (student: Student) => void;
}

const getCourseName = (courseId: string) => {
    return curriculumData.find(c => c.courseId === courseId)?.courseName || 'N/A';
}

const schoolYearOptions = ['All', '2024-2025', '2023-2024', '2022-2023'];
const semesterOptions = ['All', 'First Semester', 'Second Semester', 'Summer'];


const ListOfGraduates: React.FC<ListOfGraduatesProps> = ({ students, onViewStudent }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [schoolYearFilter, setSchoolYearFilter] = useState('All');
    const [semesterFilter, setSemesterFilter] = useState('All');

    const graduatedStudents = useMemo(() => {
        return students
            .filter(s => s.status === StudentStatus.Graduated && s.graduationDetails)
            .filter(s => {
                const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                      s.studentIdNo.includes(searchTerm);
                const matchesSchoolYear = schoolYearFilter === 'All' || s.graduationDetails?.schoolYear === schoolYearFilter;
                const matchesSemester = semesterFilter === 'All' || s.graduationDetails?.semester === semesterFilter;
                return matchesSearch && matchesSchoolYear && matchesSemester;
            })
            .sort((a, b) => {
                const lastNameA = a.name.split(' ').pop() || '';
                const lastNameB = b.name.split(' ').pop() || '';
                return lastNameA.localeCompare(lastNameB);
            });
    }, [students, searchTerm, schoolYearFilter, semesterFilter]);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="p-4 sm:p-6" id="graduates-list-container">
            {/* Print-only header */}
            <div className="text-center mb-4 hidden print:block">
                <h1 className="text-xl font-bold">STI College Davao</h1>
                <h2 className="text-lg">Official List of Graduates</h2>
                <p className="text-sm">
                    {schoolYearFilter !== 'All' ? `School Year: ${schoolYearFilter}` : ''}
                    {schoolYearFilter !== 'All' && semesterFilter !== 'All' ? ' | ' : ''}
                    {semesterFilter !== 'All' ? `Term: ${semesterFilter}` : ''}
                </p>
            </div>

            {/* Filter controls card */}
            <div className="bg-white p-5 sm:p-6 rounded-xl shadow-lg mb-6 print:hidden">
                <h2 className="text-xl font-bold text-blue-900 mb-4">Filter Graduates</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="sm:col-span-2">
                        <label htmlFor="search" className="block text-sm font-medium text-gray-700">Search by Name or ID</label>
                        <input
                            type="text"
                            id="search"
                            placeholder="e.g., John Doe or 2000..."
                            className="mt-1 w-full py-2.5 px-4 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="schoolYear" className="block text-sm font-medium text-gray-700">School Year</label>
                        <select
                            id="schoolYear"
                            className="mt-1 block w-full py-2.5 px-3 border border-gray-300 bg-white rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={schoolYearFilter}
                            onChange={e => setSchoolYearFilter(e.target.value)}
                        >
                            {schoolYearOptions.map(year => <option key={year} value={year}>{year}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="semester" className="block text-sm font-medium text-gray-700">Term</label>
                        <select
                            id="semester"
                            className="mt-1 block w-full py-2.5 px-3 border border-gray-300 bg-white rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={semesterFilter}
                            onChange={e => setSemesterFilter(e.target.value)}
                        >
                            {semesterOptions.map(sem => <option key={sem} value={sem}>{sem}</option>)}
                        </select>
                    </div>
                </div>
            </div>
            
            {/* Graduates list card */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4 print:p-0">
                    <div>
                        <h2 className="text-2xl font-bold text-blue-900 print:text-black">Official Graduate List</h2>
                        <p className="text-sm text-gray-600 print:text-gray-700">Total: {graduatedStudents.length} student(s) found</p>
                    </div>
                    <button 
                        onClick={handlePrint}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-md print:hidden"
                    >
                        <PrintIcon className="w-5 h-5" />
                        Print List
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-600 uppercase text-xs print:bg-gray-200">
                            <tr>
                                <th className="px-6 py-4 font-semibold tracking-wider">Student ID</th>
                                <th className="px-6 py-4 font-semibold tracking-wider">Name</th>
                                <th className="px-6 py-4 font-semibold tracking-wider">Program</th>
                                <th className="px-6 py-4 font-semibold tracking-wider">Graduation Term</th>
                                <th className="px-6 py-4 font-semibold tracking-wider text-center print:hidden">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {graduatedStudents.length > 0 && graduatedStudents.map(student => (
                                <tr key={student.id} className="border-t border-gray-200 hover:bg-blue-50 transition-colors duration-200">
                                    <td className="px-6 py-4 whitespace-nowrap font-mono text-gray-700">{student.studentIdNo}</td>
                                    <td className="px-6 py-4 font-semibold text-gray-900 whitespace-nowrap">{student.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                          {getCourseName(student.courseId)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                          {`${student.graduationDetails?.semester}, S.Y. ${student.graduationDetails?.schoolYear}`}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center print:hidden">
                                        <button
                                            onClick={() => onViewStudent(student)}
                                            className="font-bold text-blue-900 bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-300 rounded-lg text-xs px-5 py-2.5 text-center transition-transform transform hover:scale-105"
                                        >
                                            View SER
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {graduatedStudents.length === 0 && (
                     <div className="text-center py-16">
                        <svg className="mx-auto h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                           <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2-2H5a2 2 0 01-2-2z" />
                        </svg>
                        <h3 className="mt-2 text-sm font-semibold text-gray-900">No graduates found</h3>
                        <p className="mt-1 text-sm text-gray-500">Try adjusting your filters to find what you're looking for.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ListOfGraduates;
