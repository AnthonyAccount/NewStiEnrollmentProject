import React, { useState, useEffect } from 'react';
import { Student, EnrollmentDetails, StudentStatus } from '../types';

interface EnrollmentStatusModalProps {
    student: Student;
    isOpen: boolean;
    onClose: () => void;
    onSave: (studentId: string, status: string, details: EnrollmentDetails | null) => void;
}

const schoolYears = ['2025-2026', '2026-2027', '2024-2025'];
const semesters = ['First Semester', 'Second Semester'];

const EnrollmentStatusModal: React.FC<EnrollmentStatusModalProps> = ({ student, isOpen, onClose, onSave }) => {
    const [isEnrolled, setIsEnrolled] = useState(student.status === StudentStatus.Enrolled);
    const [schoolYear, setSchoolYear] = useState(student.enrollmentDetails?.schoolYear || schoolYears[0]);
    const [semester, setSemester] = useState(student.enrollmentDetails?.semester || semesters[0]);

    useEffect(() => {
        setIsEnrolled(student.status === StudentStatus.Enrolled);
        setSchoolYear(student.enrollmentDetails?.schoolYear || schoolYears[0]);
        setSemester(student.enrollmentDetails?.semester || semesters[0]);
    }, [student]);

    if (!isOpen) return null;

    const handleSave = () => {
        const newStatus = isEnrolled ? StudentStatus.Enrolled : StudentStatus.NotEnrolled;
        const newDetails = isEnrolled ? { schoolYear, semester } : null;
        onSave(student.id, newStatus, newDetails);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg">
                <h2 className="text-2xl font-bold text-blue-900 mb-2">Update Enrollment Status</h2>
                <p className="text-gray-700 mb-4">Student: <span className="font-semibold">{student.name}</span></p>

                <div className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Enrollment Action</label>
                        <div className="flex items-center space-x-4">
                             <label className="flex items-center cursor-pointer">
                                <input type="radio" name="enrollmentStatus" checked={isEnrolled} onChange={() => setIsEnrolled(true)} className="form-radio h-4 w-4 text-blue-600"/>
                                <span className="ml-2 text-gray-800">Enroll</span>
                             </label>
                              <label className="flex items-center cursor-pointer">
                                <input type="radio" name="enrollmentStatus" checked={!isEnrolled} onChange={() => setIsEnrolled(false)} className="form-radio h-4 w-4 text-blue-600"/>
                                <span className="ml-2 text-gray-800">Mark as Not Enrolled</span>
                             </label>
                        </div>
                    </div>
                    
                    {isEnrolled && (
                       <div className="p-4 bg-gray-50 rounded-md border space-y-4">
                            <div>
                                <label htmlFor="schoolYear" className="block text-sm font-medium text-gray-700">School Year</label>
                                <select
                                    id="schoolYear"
                                    value={schoolYear}
                                    onChange={(e) => setSchoolYear(e.target.value)}
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900"
                                >
                                    {schoolYears.map(sy => <option key={sy} value={sy}>{sy}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="semester" className="block text-sm font-medium text-gray-700">Semester</label>
                                <select
                                    id="semester"
                                    value={semester}
                                    onChange={(e) => setSemester(e.target.value)}
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900"
                                >
                                    {semesters.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div className="text-sm text-blue-800 bg-blue-100 p-3 rounded-md">
                                This will mark the student as <span className="font-bold">Enrolled</span> for the <span className="font-bold">{semester}, S.Y. {schoolYear}</span>.
                            </div>
                       </div>
                    )}
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-blue-800 text-white font-bold rounded-md hover:bg-blue-900 transition shadow-md"
                    >
                        Update Status
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EnrollmentStatusModal;
