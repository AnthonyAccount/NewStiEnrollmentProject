import React, { useState, useMemo, useEffect } from 'react';
import { Student, StudentStatus } from '../types';
import { ViewIcon, EditIcon, PrintIcon } from '../components/icons';

interface BaccalaureateProgramsProps {
  students: Student[];
  onViewStudentGrades: (student: Student) => void;
  onEvaluateStudent: (student: Student) => void;
  onUpdateStudent: (student: Student) => void;
  onUpdateEnrollmentStatus: (student: Student) => void;
  onViewRAF: (student: Student) => void;
}

const statusColorMap: Record<StudentStatus, string> = {
    [StudentStatus.Enrolled]: 'bg-green-100 text-green-800',
    [StudentStatus.Evaluated]: 'bg-blue-100 text-blue-800',
    [StudentStatus.Graduating]: 'bg-yellow-100 text-yellow-800',
    [StudentStatus.NotEnrolled]: 'bg-gray-100 text-gray-800',
    [StudentStatus.Graduated]: 'bg-purple-100 text-purple-800',
};

const departmentMap = {
  IT: { name: 'Information Technology', courses: ['BSIT', 'BSCS', 'BSCpE', 'ACT'] },
  HTM: { name: 'Hospitality & Tourism Management', courses: ['BSTM', 'BSHM'] },
};

const allBaccalaureateCourses = Object.values(departmentMap).flatMap(d => d.courses);

const departmentTabs = [
  { key: 'ALL', name: 'All Programs' },
  { key: 'IT', name: 'Information Technology' },
  { key: 'HTM', name: 'Hospitality & Tourism' },
];

const BaccalaureatePrograms: React.FC<BaccalaureateProgramsProps> = ({ students, onViewStudentGrades, onEvaluateStudent, onUpdateStudent, onUpdateEnrollmentStatus, onViewRAF }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDepartment, setActiveDepartment] = useState('ALL');
  const [activeCourse, setActiveCourse] = useState('ALL');

  const currentCourseOptions = useMemo(() => {
    if (activeDepartment === 'ALL') {
      return [{ value: 'ALL', label: 'All Courses' }];
    }
    const courses = departmentMap[activeDepartment as keyof typeof departmentMap]?.courses || [];
    return [{ value: 'ALL', label: 'All Courses' }, ...courses.map(c => ({ value: c, label: c }))];
  }, [activeDepartment]);

  useEffect(() => {
    setActiveCourse('ALL');
  }, [activeDepartment]);

  const filteredAndSortedStudents = useMemo(() => {
    let departmentStudents = students.filter(student => allBaccalaureateCourses.includes(student.courseId));
    
    if (activeDepartment !== 'ALL') {
      const departmentCourses = departmentMap[activeDepartment as keyof typeof departmentMap].courses;
      departmentStudents = departmentStudents.filter(s => departmentCourses.includes(s.courseId));
    }

    return departmentStudents
      .filter(student => {
        const matchesCourse = activeCourse === 'ALL' || student.courseId === activeCourse;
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
  }, [students, searchTerm, activeDepartment, activeCourse]);

  return (
    <div className="p-6">
      <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-blue-900">Baccalaureate Programs</h2>
            <p className="text-sm text-gray-500 mt-1">Select a department and course to view student records.</p>
          </div>
          
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-6 overflow-x-auto">
              {departmentTabs.map(tab => (
                  <button
                      key={tab.key}
                      onClick={() => setActiveDepartment(tab.key)}
                      className={`whitespace-nowrap py-3 px-1 border-b-2 font-semibold text-sm transition-colors duration-200 focus:outline-none ${
                          activeDepartment === tab.key
                          ? 'border-yellow-500 text-blue-800'
                          : 'border-transparent text-gray-500 hover:text-blue-700 hover:border-gray-300'
                      }`}
                  >
                      {tab.name}
                  </button>
              ))}
            </nav>
          </div>

          <div className="mt-4 flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-grow w-full md:w-auto">
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                  </span>
                  <input
                    type="text"
                    placeholder="Search by student name or ID..."
                    className="w-full py-2.5 pl-12 pr-4 text-gray-900 bg-gray-100 border border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
              </div>
            </div>
            <div className="flex-shrink-0">
                <div className="flex items-center bg-gray-100 rounded-full p-1">
                  {currentCourseOptions.map(course => (
                      <button
                          key={course.value}
                          onClick={() => setActiveCourse(course.value)}
                          className={`px-4 py-1.5 text-xs rounded-full font-bold focus:outline-none transition-all duration-300 ${
                              activeCourse === course.value
                              ? 'bg-white text-blue-800 shadow-sm'
                              : 'text-gray-600 hover:bg-white'
                          }`}
                      >
                          {course.label}
                      </button>
                  ))}
              </div>
            </div>
          </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Student ID</th>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Name</th>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Course & Year</th>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Student Status</th>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider text-center">Evaluation & Enrollment</th>
                  <th scope="col" className="px-6 py-4 font-semibold tracking-wider text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedStudents.map(student => (
                  <tr key={student.id} className="bg-white border-b hover:bg-blue-50">
                    <td className="px-6 py-4 font-mono text-gray-700 whitespace-nowrap">{student.studentIdNo}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900 whitespace-nowrap">{student.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-semibold">{student.courseId}</div>
                        <div className="text-gray-500">Year {student.yearLevel}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                            <div className={`h-2.5 w-2.5 rounded-full mr-2 ${student.isActive ? 'bg-green-500' : 'bg-red-500'}`}></div>
                            {student.isActive ? 'Active' : 'Inactive'}
                        </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                        {student.status === StudentStatus.NotEnrolled ? (
                            <button
                                onClick={() => onEvaluateStudent(student)}
                                className="font-bold text-blue-900 bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-300 rounded-lg text-xs px-5 py-2 text-center transition-transform transform hover:scale-105"
                                title="Evaluate for Enrollment"
                            >
                                Evaluate
                            </button>
                        ) : student.status === StudentStatus.Evaluated ? (
                            <button
                                onClick={() => onUpdateEnrollmentStatus(student)}
                                className="font-bold text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 rounded-lg text-xs px-5 py-2 text-center transition-transform transform hover:scale-105"
                                title="Proceed with Enrollment"
                            >
                                Enroll Now
                            </button>
                        ) : student.status === StudentStatus.Enrolled ? (
                            <button
                                onClick={() => onViewRAF(student)}
                                className="font-bold text-indigo-900 bg-indigo-200 hover:bg-indigo-300 focus:outline-none focus:ring-4 focus:ring-indigo-100 rounded-lg text-xs px-5 py-2 text-center transition-transform transform hover:scale-105 flex items-center justify-center gap-2 mx-auto"
                                title="View Registration Assessment Form"
                            >
                                <PrintIcon className="w-4 h-4" />
                                View RAF
                            </button>
                        ) : (
                             <span
                                className={`inline-flex items-center justify-center font-semibold text-xs px-4 py-2 rounded-full cursor-default ${statusColorMap[student.status]}`}
                            >
                                {student.status}
                            </span>
                        )}
                    </td>
                    <td className="px-6 py-4">
                        <div className="flex justify-center items-center space-x-2">
                          <button 
                            onClick={() => onViewStudentGrades(student)}
                            title="View Student Grades"
                            className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-colors">
                            <ViewIcon className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => onUpdateStudent(student)}
                            title="Edit Student Info"
                            className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-green-600 transition-colors">
                            <EditIcon className="w-5 h-5" />
                          </button>
                        </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>
        {filteredAndSortedStudents.length === 0 && (
            <div className="text-center py-16">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2-2H5a2 2 0 01-2-2z" />
                </svg>
                <h3 className="mt-2 text-sm font-semibold text-gray-900">No students found</h3>
                <p className="mt-1 text-sm text-gray-500">No students matched your search criteria. Try adjusting your filters.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default BaccalaureatePrograms;