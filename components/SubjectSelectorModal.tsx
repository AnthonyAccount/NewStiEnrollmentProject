import React, { useState, useMemo } from 'react';
import { Subject } from '../types';

interface SubjectSelectorModalProps {
    isOpen: boolean;
    onClose: () => void;
    subjects: Subject[];
    onSelect: (subject: Subject) => void;
}

const SubjectSelectorModal: React.FC<SubjectSelectorModalProps> = ({ isOpen, onClose, subjects, onSelect }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSubjects = useMemo(() => {
        const lowercasedTerm = searchTerm.toLowerCase();
        return subjects.filter(
            s => s.description.toLowerCase().includes(lowercasedTerm) ||
                 s.code.toLowerCase().includes(lowercasedTerm)
        );
    }, [subjects, searchTerm]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[80vh] flex flex-col">
                <h2 className="text-2xl font-bold text-blue-900 mb-4 tracking-tight">Select a Subject</h2>
                 <div className="relative mb-4">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <svg className="h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                        </svg>
                    </span>
                    <input
                        type="text"
                        placeholder="Search by subject code or description..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full py-2.5 pl-10 pr-4 text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
                    />
                </div>
                <div className="flex-grow overflow-y-auto border rounded-lg">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-100 sticky top-0">
                            <tr>
                                <th className="p-3 font-semibold text-slate-600">Code</th>
                                <th className="p-3 font-semibold text-slate-600">Description</th>
                                <th className="p-3 font-semibold text-slate-600 text-center">Units</th>
                                <th className="p-3 font-semibold text-slate-600"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {filteredSubjects.map(subject => (
                                <tr key={subject.code} className="hover:bg-blue-50 transition-colors">
                                    <td className="p-3 font-mono text-slate-900 font-semibold">{subject.code}</td>
                                    <td className="p-3 text-slate-700">{subject.description}</td>
                                    <td className="p-3 text-center text-slate-700">{subject.units}</td>
                                    <td className="p-3 text-center">
                                        <button
                                            onClick={() => onSelect(subject)}
                                            className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded hover:bg-blue-700 transition-colors"
                                        >
                                            Add
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <div className="mt-6 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-slate-200 text-slate-800 font-semibold rounded-md hover:bg-slate-300 transition"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SubjectSelectorModal;