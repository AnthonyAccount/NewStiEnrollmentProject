import React, { useState, useMemo } from 'react';
import { Student, StudentStatus } from '../types';
import { ViewIcon, EditIcon, EvaluateIcon } from '../components/icons';

interface IrregularStudentsListProps {
  students: Student[];
  onViewStudentGrades: (student: Student) => void;
  onEvaluateStudent: (student: Student) => void;
  onUpdateStudent: (student: Student) => void;
  onUpdateEnrollmentStatus: (student: Student) => void;
}

const statusColorMap: Record<StudentStatus, string> = {
    [StudentStatus.Enrolled]: 'bg-green-100 text-green-800',
    [StudentStatus.Evaluated]: 'bg-blue-100 text-blue-800',
    [StudentStatus.Graduating]: 'bg-yellow-100 text-yellow-800',
    [StudentStatus.NotEnrolled]: 'bg-gray-100 text-gray-800',
    [StudentStatus.Graduated]: 'bg-purple-100 text-purple-800',
}

const courseOptions = [
    { value: 'ALL', label: 'All ICT' },
    { value: 'BSIT', label: 'BSIT' },
    { value: 'BSCS', label: 'BSCS' },
    { value: 'BSCpE', label: 'BSCpE' },
    { value: 'ACT', label: 'ACT' },
];

const ictCourses = ['BSIT', 'BSCS', 'BSCpE', 'ACT'];

const IrregularStudentsList: React.FC<IrregularStudentsListProps> = ({ students, onViewStudentGrades, onEvaluateStudent, onUpdateStudent, onUpdateEnrollmentStatus }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCourse, setFilterCourse] = useState('ALL');
  
  const filteredAndSortedStudents = useMemo(() => {
    return students
      .filter(student => {
        if(!ictCourses.includes(student.courseId)) return false;

        const isIrregular = Object.values(student.grades).some(grade => typeof grade === 'number' && grade > 3.0);
        if (!isIrregular) return false;

        const matchesCourse = filterCourse === 'ALL' || student.courseId === filterCourse;
        if (!matchesCourse) return false;
        
        const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              student.studentIdNo.includes(searchTerm);
        return matchesSearch;
      })
      .sort((a, b) => {
        const lastNameA = a.name.split(' ').pop() || '';
        const lastNameB = b.name.split(' ').pop() || '';
        return lastNameA.localeCompare(lastNameB);
      });
  }, [students, searchTerm, filterCourse]);

  return (
    <div className="p-6">
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-bold text-blue-900">Irregular Students (ICT)</h2>
          <p className="text-sm text-gray-500">List of students with one or more failed subjects, preventing them from taking prerequisite subjects.</p>
           <div className="flex flex-col md:flex-row md:items-center gap-4 mt-4">
              <div className="relative flex-grow">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                  </span>
                  <input
                    type="text"
                    placeholder="Search by name or ID..."
                    className="w-full py-2 pl-12 pr-4 text-gray-900 bg-gray-100 border border-transparent rounded-full appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
              </div>
          </div>
          <div className="flex border-b mt-4 overflow-x-auto">
                {courseOptions.map(course => (
                    <button
                        key={course.value}
                        onClick={() => setFilterCourse(course.value)}
                        className={`px-4 py-2 font-semibold text-sm focus:outline-none transition-colors duration-200 whitespace-nowrap ${
                            filterCourse === course.value
                            ? 'border-b-4 border-yellow-400 text-blue-800'
                            : 'text-gray-600 hover:bg-blue-50'
                        }`}
                    >
                        {course.label}
                    </button>
                ))}
            </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                <tr>
                  <th className="p-4 font-semibold tracking-wider">Student ID</th>
                  <th className="p-4 font-semibold tracking-wider">Name</th>
                  <th className="p-4 font-semibold tracking-wider">Course</th>
                  <th className="p-4 font-semibold tracking-wider text-center">Year Level</th>
                  <th className="p-4 font-semibold tracking-wider">Account Status</th>
                  <th className="p-4 font-semibold tracking-wider">Enrollment Status</th>
                  <th className="p-4 font-semibold tracking-wider text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredAndSortedStudents.map(student => (
                  <tr key={student.id} className="hover:bg-blue-50">
                    <td className="p-4 whitespace-nowrap text-gray-700">{student.studentIdNo}</td>
                    <td className="p-4 font-medium text-gray-900 whitespace-nowrap">{student.name}</td>
                    <td className="p-4 whitespace-nowrap text-gray-700 font-semibold">{student.courseId}</td>
                    <td className="p-4 text-center text-gray-700">{student.yearLevel}</td>
                     <td className="p-4">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${student.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {student.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-4">
                       <button
                          onClick={() => onUpdateEnrollmentStatus(student)}
                          className={`px-2 py-1 text-xs font-semibold rounded-full w-full text-center transition-transform transform hover:scale-105 ${statusColorMap[student.status]}`}
                          title="Update Enrollment Status"
                      >
                          {student.status === StudentStatus.Enrolled && student.enrollmentDetails
                              ? `Enrolled (${student.enrollmentDetails.semester.startsWith('First') ? '1st Sem' : '2nd Sem'}, SY ${student.enrollmentDetails.schoolYear})`
                              : student.status
                          }
                      </button>
                    </td>
                    <td className="p-4 flex justify-center items-center space-x-4 whitespace-nowrap">
                      <button 
                        onClick={() => onViewStudentGrades(student)}
                        title="View Current Grades"
                        className="p-2 text-gray-600 rounded-full hover:bg-gray-200 hover:text-blue-600 transition">
                        <ViewIcon className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => onUpdateStudent(student)}
                        title="Update Student Info"
                        className="p-2 text-gray-600 rounded-full hover:bg-gray-200 hover:text-green-600 transition">
                        <EditIcon className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => onEvaluateStudent(student)}
                        title="Evaluate for Enrollment"
                        className="p-2 text-gray-600 rounded-full hover:bg-gray-200 hover:text-yellow-600 transition">
                        <EvaluateIcon className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>
        {filteredAndSortedStudents.length === 0 && (
            <p className="text-center p-8 text-gray-500">No irregular students found matching the criteria.</p>
        )}
      </div>
    </div>
  );
};

export default IrregularStudentsList;