import React, { useState, useMemo, useEffect } from 'react';
import { Student, Section, Subject, StudentStatus } from '../types';
import { curriculumData } from '../data/curriculumData';

interface GradeUpdate {
    studentId: number;
    subjectCode: string;
    grade: number;
}

interface GradeUploadModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (gradesToUpdate: GradeUpdate[]) => void;
    students: Student[];
    sections: Section[];
}

const yearNameToLevel = (name: string): number => {
    if (name.startsWith('Grade')) {
        const level = parseInt(name.split(' ')[1]);
        return isNaN(level) ? -1 : level;
    };
    switch(name) {
        case 'First Year': return 1;
        case 'Second Year': return 2;
        case 'Third Year': return 3;
        case 'Fourth Year': return 4;
        default: return -1;
    }
}

// FIX: Replaced the complex implementation with a more robust one to prevent type inference failures.
const getSubjectsForStudentTerm = (student: Student): Subject[] => {
    const curriculum = curriculumData.find(c => c.courseId === student.courseId);
    if (!curriculum || !student.enrollmentDetails) return [];
    
    const isSHS = ['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'].includes(student.courseId);
    const yearIndex = isSHS ? student.yearLevel - 11 : student.yearLevel - 1;
    const semIndex = student.enrollmentDetails.semester === 'First Semester' ? 0 : 1;

    if (yearIndex >= 0 && curriculum.years[yearIndex] && curriculum.years[yearIndex].semesters[semIndex]) {
        return curriculum.years[yearIndex].semesters[semIndex].subjects;
    }
    
    // Fallback for cases where year/semester might not align with array indices (e.g. irregular students)
    const year = curriculum.years.find(y => {
        const name = y.name.toLowerCase();
        if (name.includes('grade')) return name.includes(String(student.yearLevel));
        if (name.includes('first')) return student.yearLevel === 1;
        if (name.includes('second')) return student.yearLevel === 2;
        if (name.includes('third')) return student.yearLevel === 3;
        if (name.includes('fourth')) return student.yearLevel === 4;
        return false;
    });
    const semester = year?.semesters.find(s => s.name === student.enrollmentDetails?.semester);
    return semester?.subjects || [];
};


const GradeUploadModal: React.FC<GradeUploadModalProps> = ({ isOpen, onClose, onSave, students, sections }) => {
    const [activeTab, setActiveTab] = useState<'section' | 'csv'>('section');
    const [csvData, setCsvData] = useState('');
    const [selectedSectionId, setSelectedSectionId] = useState<number | ''>('');
    const [sectionGrades, setSectionGrades] = useState<Record<string, Record<string, string>>>({}); // { [studentId]: { [subjectCode]: grade } }
    
    const activeSections = useMemo(() => sections.filter(s => !s.isArchived), [sections]);

    const studentsInSection = useMemo(() => {
        if (!selectedSectionId) return [];
        return students.filter(s => s.sectionId === selectedSectionId && s.status === StudentStatus.Enrolled);
    }, [selectedSectionId, students]);
    
    const subjectsForSection = useMemo(() => {
        if(studentsInSection.length === 0) return [];
        // Assume all students in section have same subjects for the term
        return getSubjectsForStudentTerm(studentsInSection[0]);
    }, [studentsInSection]);

    useEffect(() => {
        // Reset grades when section changes
        setSectionGrades({});
    }, [selectedSectionId]);

    if (!isOpen) return null;

    const handleSectionGradeChange = (studentId: number, subjectCode: string, grade: string) => {
        const parsedGrade = parseFloat(grade);
        if(grade === '' || (!isNaN(parsedGrade) && parsedGrade >= 1.0 && parsedGrade <= 5.0)) {
            const studentIdStr = String(studentId);
            setSectionGrades(prev => ({
                ...prev,
                [studentIdStr]: {
                    ...(prev[studentIdStr] || {}),
                    [subjectCode]: grade
                }
            }));
        }
    };
    
    const handleSaveFromSection = () => {
        const gradesToUpdate: GradeUpdate[] = [];
        Object.entries(sectionGrades).forEach(([studentId, gradeMap]) => {
            Object.entries(gradeMap).forEach(([subjectCode, gradeStr]) => {
                if (gradeStr && gradeStr.trim() !== '') {
                    const grade = parseFloat(gradeStr);
                    if (!isNaN(grade)) {
                        gradesToUpdate.push({
                            studentId: Number(studentId),
                            subjectCode,
                            grade
                        });
                    }
                }
            });
        });
        
        if (gradesToUpdate.length > 0) {
            if (window.confirm(`You are about to save ${gradesToUpdate.length} grade(s). Continue?`)) {
                onSave(gradesToUpdate);
                onClose();
            }
        } else {
            alert('No grades were entered. Closing modal.');
            onClose();
        }
    };
    
    const handleSaveFromCsv = () => {
        const gradesToUpdate: GradeUpdate[] = [];
        const lines = csvData.split('\n').filter(line => line.trim() !== '');
        const studentIdMap = new Map(students.map(s => [s.studentIdNo, s.id]));
        let invalidLines = 0;

        for(const line of lines) {
            const parts = line.split(',').map(s => s.trim());
            if (parts.length === 3) {
                const [studentIdNo, subjectCode, gradeStr] = parts;
                const studentId = studentIdMap.get(studentIdNo);
                const grade = parseFloat(gradeStr);

                if(studentId && subjectCode && !isNaN(grade) && grade >= 1.0 && grade <= 5.0) {
                    gradesToUpdate.push({ studentId, subjectCode, grade });
                } else {
                    invalidLines++;
                }
            } else {
                invalidLines++;
            }
        }
        
        if (gradesToUpdate.length > 0) {
            const confirmationMessage = `Found ${gradesToUpdate.length} valid grade entries. ${invalidLines > 0 ? `${invalidLines} lines were invalid and will be ignored.` : ''} Do you want to proceed?`;
            if (window.confirm(confirmationMessage)) {
                onSave(gradesToUpdate);
                onClose();
            }
        } else {
            alert(`No valid grade entries found. Please check the format: studentIdNo,subjectCode,grade. Found ${invalidLines} invalid line(s).`);
        }
    };

    const renderSectionTab = () => (
        <div>
            <div className="mb-4">
                <label htmlFor="section-select" className="block text-sm font-medium text-gray-700 mb-1">Select Section</label>
                <select
                    id="section-select"
                    value={selectedSectionId}
                    onChange={e => setSelectedSectionId(e.target.value ? Number(e.target.value) : '')}
                    className="w-full p-2 border border-gray-300 rounded-md bg-gray-50 text-gray-900"
                >
                    <option value="">-- Choose a section --</option>
                    {activeSections.map(s => <option key={s.id} value={s.id}>{s.name} ({s.courseId})</option>)}
                </select>
            </div>

            {selectedSectionId && (
                <div className="max-h-96 overflow-auto border rounded-lg">
                    <table className="w-full text-sm">
                        <thead className="sticky top-0 bg-gray-100 z-10">
                            <tr>
                                <th className="p-2 text-left font-semibold">Student Name</th>
                                {subjectsForSection.map(s => <th key={s.code} className="p-2 text-center font-semibold">{s.code}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {studentsInSection.map(student => (
                                <tr key={student.id} className="border-t hover:bg-blue-50">
                                    <td className="p-2 font-semibold">{student.name}</td>
                                    {subjectsForSection.map(subject => (
                                        <td key={subject.code} className="p-1">
                                            <input 
                                                type="text"
                                                placeholder="1.0-5.0"
                                                value={sectionGrades[String(student.id)]?.[subject.code] || ''}
                                                onChange={(e) => handleSectionGradeChange(student.id, subject.code, e.target.value)}
                                                className="w-20 text-center p-1 border rounded-md shadow-sm"
                                            />
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {studentsInSection.length === 0 && <p className="text-center p-4 text-gray-500">No enrolled students found in this section.</p>}
                     {studentsInSection.length > 0 && subjectsForSection.length === 0 && <p className="text-center p-4 text-gray-500">Could not determine subjects for this section's term.</p>}
                </div>
            )}
        </div>
    );

    const renderCsvTab = () => (
        <div>
            <p className="text-sm text-gray-600 mb-2">Paste data in CSV format:</p>
            <pre className="bg-gray-100 p-2 rounded-md text-xs mb-4">studentIdNo,subjectCode,grade</pre>
            <textarea 
                value={csvData}
                onChange={e => setCsvData(e.target.value)}
                rows={10}
                className="w-full p-2 border border-gray-300 rounded-md font-mono text-sm"
                placeholder="2000446911,CITE1004,1.25&#10;2000446911,CITE1003,1.75&#10;2000459201,CITE1004,2.0"
            />
        </div>
    );

    return (
         <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-4xl max-h-[90vh] flex flex-col">
                <h2 className="text-2xl font-bold text-blue-900 mb-4">Upload Grades in Batches</h2>
                <div className="border-b mb-4">
                    <nav className="-mb-px flex space-x-4">
                        <button onClick={() => setActiveTab('section')} className={`py-2 px-1 border-b-2 font-semibold ${activeTab === 'section' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                            By Section
                        </button>
                        <button onClick={() => setActiveTab('csv')} className={`py-2 px-1 border-b-2 font-semibold ${activeTab === 'csv' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                            By CSV Paste
                        </button>
                    </nav>
                </div>
                
                <div className="flex-grow overflow-hidden">
                   {activeTab === 'section' ? renderSectionTab() : renderCsvTab()}
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                    <button onClick={activeTab === 'section' ? handleSaveFromSection : handleSaveFromCsv} className="px-4 py-2 bg-blue-800 text-white font-bold rounded-md hover:bg-blue-900">Save Grades</button>
                </div>
            </div>
        </div>
    );
}

export default GradeUploadModal;