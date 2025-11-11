

import React, { useState, useMemo } from 'react';
import { ClassSchedule } from '../types';
import { ViewIcon, ArchiveIcon, ChevronDownIcon } from '../components/icons';
import ConfirmationModal from '../components/ConfirmationModal';

interface FacultyScheduleListProps {
    schedules: ClassSchedule[];
    onViewFaculty: (instructorName: string, schoolYear: string, semester: string) => void;
}

const instructorProgramMap: Record<string, string> = {
    'Ms. A. Dela Cruz': 'Information Technology',
    'Mr. B. Reyes': 'Information Technology',
    'Mrs. C. Santos': 'General Education',
    'Mr. D. Garcia': 'General Education',
    'Ms. E. Lim': 'General Education',
    'Mr. F. Mendoza': 'General Education',
};

const getProgramForInstructor = (name: string): string => {
    return instructorProgramMap[name] || 'N/A';
};

const calculateHours = (start: string, end: string): number => {
    const startTime = new Date(`1970-01-01T${start}:00`);
    const endTime = new Date(`1970-01-01T${end}:00`);
    const diff = endTime.getTime() - startTime.getTime();
    return diff / (1000 * 60 * 60);
};

const FacultyScheduleList: React.FC<FacultyScheduleListProps> = ({ schedules, onViewFaculty }) => {
    const [programFilter, setProgramFilter] = useState('All');
    const [schoolYearFilter, setSchoolYearFilter] = useState('2025-2026');
    const [termFilter, setTermFilter] = useState('First Semester');
    const [searchTerm, setSearchTerm] = useState('');
    const [confirmModalState, setConfirmModalState] = useState({ isOpen: false, instructorName: '' });

    const instructorData = useMemo(() => {
        const filteredSchedules = schedules.filter(s => s.schoolYear === schoolYearFilter && s.semester === termFilter);
        const uniqueInstructors = [...new Set(filteredSchedules.map(s => s.instructorName))];

        return uniqueInstructors.map(name => {
            const instructorSchedules = filteredSchedules.filter(s => s.instructorName === name);
            const totalLoad = instructorSchedules.reduce((sum, s) => sum + calculateHours(s.startTime, s.endTime), 0);
            const classCount = instructorSchedules.length;
            const preparationCount = new Set(instructorSchedules.map(s => s.subjectCode)).size;
            const program = getProgramForInstructor(name);
            // Mock status, as we don't have this in the data model yet
            const isActive = true; 
            return { name, program, totalLoad, classCount, preparationCount, isActive };
        });
    }, [schedules, schoolYearFilter, termFilter]);

    const filteredInstructorData = useMemo(() => {
        return instructorData.filter(inst => {
            const matchesProgram = programFilter === 'All' || inst.program === programFilter;
            const matchesSearch = inst.name.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesProgram && matchesSearch;
        });
    }, [instructorData, programFilter, searchTerm]);
    
    // FIX: Simplified the logic by removing the redundant `.map` call, which was causing a type error. `Object.values` on a typed Record already provides a correctly typed array.
    const programOptions: string[] = ['All', ...new Set(Object.values(instructorProgramMap))];

    const handleArchiveClick = (instructorName: string) => {
        setConfirmModalState({ isOpen: true, instructorName });
    };

    const handleConfirmArchive = () => {
        // In a real app, you would update the instructor's status here.
        // For this demo, we'll just log it.
        console.log(`Archiving instructor: ${confirmModalState.instructorName}`);
        alert(`Instructor ${confirmModalState.instructorName} has been archived.`);
        setConfirmModalState({ isOpen: false, instructorName: '' });
    };

    return (
        <div className="p-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Instructor Program</label>
                        <div className="relative">
                           <select value={programFilter} onChange={e => setProgramFilter(e.target.value)} className="appearance-none w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 transition">
                               {programOptions.map(p => <option key={p} value={p}>{p}</option>)}
                           </select>
                           <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">School Year</label>
                         <div className="relative">
                            <select value={schoolYearFilter} onChange={e => setSchoolYearFilter(e.target.value)} className="appearance-none w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 transition">
                                <option>2025-2026</option>
                                <option>2024-2025</option>
                            </select>
                             <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Term</label>
                         <div className="relative">
                            <select value={termFilter} onChange={e => setTermFilter(e.target.value)} className="appearance-none w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 transition">
                                <option>First Semester</option>
                                <option>Second Semester</option>
                            </select>
                             <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div className="relative">
                         <label htmlFor="search" className="sr-only">Search</label>
                         <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                            </svg>
                        </span>
                        <input 
                            type="text" 
                            id="search"
                            placeholder="Search instructor..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full pl-10 py-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        />
                    </div>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Instructor</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Load (hrs/wk)</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Classes</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Preps</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredInstructorData.map((inst, index) => (
                                <tr key={index} className="hover:bg-blue-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-semibold text-gray-900">{inst.name}</div>
                                        <div className="text-xs text-gray-500">{inst.program}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-medium">{inst.totalLoad.toFixed(2)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{inst.classCount}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{inst.preparationCount}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                         <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${inst.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {inst.isActive ? 'Active' : 'Archived'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                        <div className="flex justify-center items-center space-x-2">
                                            <button onClick={() => onViewFaculty(inst.name, schoolYearFilter, termFilter)} className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-colors" title="View Details">
                                                <ViewIcon className="w-5 h-5" />
                                            </button>
                                            <button onClick={() => handleArchiveClick(inst.name)} className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-red-600 transition-colors" title="Archive Instructor">
                                                <ArchiveIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {filteredInstructorData.length === 0 && <p className="text-center p-8 text-gray-500">No instructors found for the selected criteria.</p>}
                </div>
            </div>
            
            <ConfirmationModal
                isOpen={confirmModalState.isOpen}
                onClose={() => setConfirmModalState({ isOpen: false, instructorName: '' })}
                onConfirm={handleConfirmArchive}
                title={`Archive Instructor?`}
                message={`Are you sure you want to archive ${confirmModalState.instructorName}? This will mark them as inactive.`}
                confirmText="Archive"
                variant="warning"
            />
        </div>
    );
};

export default FacultyScheduleList;