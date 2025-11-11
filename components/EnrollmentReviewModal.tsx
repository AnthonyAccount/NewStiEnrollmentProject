import React from 'react';
import { Subject } from '../types';
import { EvaluateIcon } from './icons';

interface EnrollmentReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    studentName: string;
    courseId: string;
    yearLevel: number;
    schoolYear: string;
    semester: string;
    enrolledSubjects: Subject[];
    totalUnits: number;
}

const EnrollmentReviewModal: React.FC<EnrollmentReviewModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    studentName,
    courseId,
    yearLevel,
    schoolYear,
    semester,
    enrolledSubjects,
    totalUnits
}) => {
    if (!isOpen) return null;

    const isSHS = ['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'].includes(courseId);
    const getYearLevelDisplay = (yl: number) => {
        if (isSHS) return `Grade ${yl}`;
        if (yl === 1) return '1st Year';
        if (yl === 2) return '2nd Year';
        if (yl === 3) return '3rd Year';
        return `${yl}th Year`;
    }
    const levelDisplay = getYearLevelDisplay(yearLevel);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex justify-center items-center p-4 transition-opacity duration-300">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl flex flex-col max-h-[90vh] overflow-hidden">
                {/* Header */}
                <div className="flex-shrink-0 flex items-center justify-between p-6 border-b border-slate-200">
                    <div className="flex items-center gap-4">
                        <div className="bg-blue-100 p-3 rounded-full">
                            <EvaluateIcon className="w-6 h-6 text-blue-800" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">Enrollment Summary</h2>
                            <p className="text-sm text-slate-500">Please review the details below before saving.</p>
                        </div>
                    </div>
                     <button onClick={onClose} className="p-2 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Content Body */}
                <div className="px-6 py-5 flex-grow overflow-y-auto custom-scrollbar">
                    {/* Student Details */}
                    <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 mb-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                            <div>
                                <p className="text-xs text-slate-500 uppercase font-semibold">Student Name</p>
                                <p className="font-bold text-blue-900 text-base">{studentName || 'N/A'}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase font-semibold">Program & Year</p>
                                <p className="font-bold text-blue-900">{courseId} - {levelDisplay}</p>
                            </div>
                            <div className="sm:col-span-2">
                                <p className="text-xs text-slate-500 uppercase font-semibold">Enrollment Term</p>
                                <p className="font-bold text-blue-900">{semester}, S.Y. {schoolYear}</p>
                            </div>
                        </div>
                    </div>

                    {/* Subjects Table */}
                    <h3 className="text-lg font-semibold text-slate-700 mb-3">Subjects to Enroll</h3>
                    <div className="border rounded-lg overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-100 text-slate-600 uppercase text-xs">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-semibold tracking-wider">Code</th>
                                    <th scope="col" className="px-4 py-3 font-semibold tracking-wider">Description</th>
                                    <th scope="col" className="px-4 py-3 font-semibold tracking-wider text-center">Units</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white">
                                {enrolledSubjects.length > 0 ? (
                                    enrolledSubjects.map((subject, index) => (
                                        <tr key={subject.code} className={`${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'} hover:bg-blue-50`}>
                                            <td className="px-4 py-3 font-mono text-slate-700">{subject.code}</td>
                                            <td className="px-4 py-3 text-slate-900">{subject.description}</td>
                                            <td className="px-4 py-3 text-center font-medium text-slate-800">{subject.units}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={3} className="p-6 text-center text-slate-500">No subjects selected for enrollment.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex-shrink-0 flex justify-between items-center p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
                    <div className="text-lg">
                        <span className="font-semibold text-slate-600">Total Units:</span>
                        <span className="ml-2 font-bold text-blue-800 bg-yellow-300 px-3 py-1 rounded-full">{totalUnits}</span>
                    </div>
                    <div className="flex space-x-3">
                        <button
                            onClick={onClose}
                            className="px-6 py-2.5 bg-slate-200 text-slate-800 font-semibold rounded-lg hover:bg-slate-300 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={onConfirm}
                            className="px-6 py-2.5 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition-colors shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Confirm & Save
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EnrollmentReviewModal;
