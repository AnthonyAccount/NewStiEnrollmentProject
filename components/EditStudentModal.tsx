import React, { useState, useEffect } from 'react';
import { Student } from '../types';

interface EditStudentModalProps {
    student: Student;
    isOpen: boolean;
    onClose: () => void;
    onSave: (updatedStudent: Student) => void;
}

interface NameParts {
    firstName: string;
    middleName: string;
    lastName: string;
    suffix: string;
}

// Utility to parse a full name into its constituent parts
const parseName = (fullName: string): NameParts => {
    if (!fullName) return { firstName: '', middleName: '', lastName: '', suffix: '' };
    
    const suffixes = ['Jr.', 'Sr.', 'II', 'III', 'IV', 'V', 'VI'];
    const parts = fullName.trim().split(/\s+/);
    let suffix = '';

    if (parts.length > 1) {
        const lastPart = parts[parts.length - 1];
        if (suffixes.some(s => s.toLowerCase() === lastPart.replace('.', '').toLowerCase())) {
            suffix = parts.pop() || '';
        }
    }
    
    const lastName = parts.pop() || '';
    const firstName = parts.shift() || '';
    const middleName = parts.join(' ');
    
    return { firstName, middleName, lastName, suffix };
};

const EditStudentModal: React.FC<EditStudentModalProps> = ({ student, isOpen, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        ...parseName(student.name),
        isActive: student.isActive,
    });

    useEffect(() => {
        if (student) {
            setFormData({
                ...parseName(student.name),
                isActive: student.isActive
            });
        }
    }, [student]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name === 'isActive') {
            setFormData(prev => ({ ...prev, isActive: value === 'true' }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSave = () => {
        const { firstName, middleName, lastName, suffix } = formData;
        const reconstructedName = [firstName, middleName, lastName, suffix].filter(Boolean).join(' ');
        
        const studentToSave: Student = {
            ...student,
            name: reconstructedName,
            isActive: formData.isActive
        };
        onSave(studentToSave);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl">
                <h2 className="text-2xl font-bold text-blue-900 mb-6">Edit Student Information</h2>
                
                <div className="space-y-4">
                    {/* Read-only fields */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Student ID</label>
                            <input
                                type="text"
                                value={student.studentIdNo}
                                disabled
                                className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm sm:text-sm text-gray-500 cursor-not-allowed"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Course</label>
                            <input
                                type="text"
                                value={student.courseId}
                                disabled
                                className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm sm:text-sm text-gray-500 cursor-not-allowed"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Year Level</label>
                            <input
                                type="text"
                                value={student.yearLevel}
                                disabled
                                className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm sm:text-sm text-gray-500 cursor-not-allowed"
                            />
                        </div>
                    </div>

                    {/* Editable name fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div>
                            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                id="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900"
                            />
                        </div>
                        <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
                            <input
                                type="text"
                                name="firstName"
                                id="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900"
                            />
                        </div>
                         <div>
                            <label htmlFor="middleName" className="block text-sm font-medium text-gray-700">Middle Name / Initial</label>
                            <input
                                type="text"
                                name="middleName"
                                id="middleName"
                                value={formData.middleName}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900"
                            />
                        </div>
                         <div>
                            <label htmlFor="suffix" className="block text-sm font-medium text-gray-700">Suffix (e.g., Jr., III)</label>
                            <input
                                type="text"
                                name="suffix"
                                id="suffix"
                                value={formData.suffix}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900"
                            />
                        </div>
                    </div>
                    
                    {/* Student Status */}
                    <div>
                        <label htmlFor="isActive" className="block text-sm font-medium text-gray-700">Student Status</label>
                        <select
                            id="isActive"
                            name="isActive"
                            value={String(formData.isActive)}
                            onChange={handleChange}
                             className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900"
                        >
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                        </select>
                    </div>
                </div>

                <div className="mt-8 flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-6 py-2 bg-blue-800 text-white font-bold rounded-md hover:bg-blue-900 transition shadow-md"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditStudentModal;
