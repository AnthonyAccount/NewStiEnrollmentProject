
import React from 'react';
import { ClassSchedule, Section, Subject } from '../types';
import { curriculumData } from '../data/curriculumData';
import { SchedulingIcon } from './icons';

interface FacultyExamScheduleModalProps {
    isOpen: boolean;
    onClose: () => void;
    instructorName: string;
    schoolYear: string;
    semester: string;
    schedules: ClassSchedule[];
    sections: Section[];
}

const getSubjectByCode = (code: string): Subject | undefined => {
    for (const curriculum of curriculumData) {
        for (const year of curriculum.years) {
            for (const semester of year.semesters) {
                const found = semester.subjects.find(s => s.code === code);
                if (found) return found;
            }
        }
    }
    return undefined;
};

// Mock exam date generator based on semester
const getExamDates = (semester: string, schoolYear: string) => {
    const year = parseInt(schoolYear.split('-')[0]);
    if (semester === 'First Semester') {
        return {
            prelim: `Aug 19-23, ${year}`,
            midterm: `Oct 7-11, ${year}`,
            prefinals: `Nov 11-15, ${year}`,
            finals: `Dec 16-20, ${year}`,
        };
    } else { // Second Semester
        return {
            prelim: `Jan 20-24, ${year + 1}`,
            midterm: `Mar 10-14, ${year + 1}`,
            prefinals: `Apr 14-18, ${year + 1}`,
            finals: `May 19-23, ${year + 1}`,
        };
    }
};

const FacultyExamScheduleModal: React.FC<FacultyExamScheduleModalProps> = ({ isOpen, onClose, instructorName, schoolYear, semester, schedules, sections }) => {
    if (!isOpen) return null;

    const instructorSchedules = schedules.filter(s =>
        s.instructorName === instructorName &&
        s.schoolYear === schoolYear &&
        s.semester === semester
    );

    const examDates = getExamDates(semester, schoolYear);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 transition-opacity">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] flex flex-col">
                <div className="p-5 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
                    <div className="flex items-center gap-3">
                        <div className="bg-yellow-100 p-2 rounded-full">
                            <SchedulingIcon className="w-6 h-6 text-yellow-800" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-blue-900">Examination Schedule: {instructorName}</h2>
                            <p className="text-xs text-gray-500">{semester}, SY {schoolYear}</p>
                        </div>
                    </div>
                     <button onClick={onClose} className="p-2 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <div className="p-4 sm:p-6 overflow-auto">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Subject</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Section</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Prelim</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Midterm</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Prefinals</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Finals</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {instructorSchedules.map(schedule => {
                                    const subject = getSubjectByCode(schedule.subjectCode);
                                    const section = sections.find(s => s.id === schedule.sectionId);
                                    return (
                                        <tr key={schedule.id} className="hover:bg-blue-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{subject?.code}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{section?.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{examDates.prelim}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{examDates.midterm}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{examDates.prefinals}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{examDates.finals}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                     {instructorSchedules.length === 0 && <p className="text-center p-8 text-gray-500">No classes found to generate exam schedule.</p>}
                </div>
                 <div className="p-4 border-t flex justify-end bg-gray-50 rounded-b-lg">
                    <button onClick={onClose} className="px-5 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition text-sm">Close</button>
                </div>
            </div>
        </div>
    );
};

export default FacultyExamScheduleModal;
