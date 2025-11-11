import React, { useState, useEffect, useMemo } from 'react';
import { ClassSchedule, Section, Room, Subject } from '../types';
import { curriculumData } from '../data/curriculumData';
import { ChevronDownIcon } from './icons';

interface ScheduleModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (schedule: ClassSchedule | Omit<ClassSchedule, 'id'>) => void;
    onDelete?: (scheduleId: string) => void;
    existingSchedule: ClassSchedule | null;
    sections: Section[];
    rooms: Room[];
    schedules: ClassSchedule[];
    selectedRoomId: string;
    schoolYear: string;
    semester: 'First Semester' | 'Second Semester';
    scheduleSeed: { day: string, startTime: string } | null;
}

const timeOptions = Array.from({ length: 28 }, (_, i) => {
    const totalMinutes = (7 * 60 + 30) + (i * 30);
    const hour = Math.floor(totalMinutes / 60);
    const minute = totalMinutes % 60;
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
});

const baccalaureatePrograms = curriculumData.filter(c => !['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'].includes(c.courseId));
const shsPrograms = curriculumData.filter(c => ['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'].includes(c.courseId));


const ScheduleModal: React.FC<ScheduleModalProps> = ({
    isOpen, onClose, onSave, onDelete, existingSchedule,
    sections, rooms, schedules, selectedRoomId, schoolYear, semester, scheduleSeed
}) => {
    const getInitialFormState = () => {
        const startTime = scheduleSeed?.startTime || timeOptions[0];
        const startIdx = timeOptions.indexOf(startTime);
        const endIdx = Math.min(startIdx + 3, timeOptions.length - 1);
        const endTime = timeOptions[endIdx];
        
        return {
            sectionId: '',
            subjectCode: '',
            instructorTitle: 'Mr.',
            instructorName: '',
            day: (scheduleSeed?.day as any) || 'Monday',
            startTime,
            endTime,
        };
    };

    const [formData, setFormData] = useState(getInitialFormState);
    const [selectedCategory, setSelectedCategory] = useState('baccalaureate');
    const [selectedProgram, setSelectedProgram] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isOpen) return;

        if (existingSchedule) {
            const section = sections.find(s => s.id === existingSchedule.sectionId);
            if (section) {
                const isShs = shsPrograms.some(p => p.courseId === section.courseId);
                setSelectedCategory(isShs ? 'shs' : 'baccalaureate');
                setSelectedProgram(section.courseId);
            }
            
            const name = existingSchedule.instructorName || '';
            let title = 'Mr.';
            let instructorNameOnly = name;
            
            if (name.startsWith('Mr. ')) {
                title = 'Mr.';
                instructorNameOnly = name.substring(4);
            } else if (name.startsWith('Ms. ')) {
                title = 'Ms.';
                instructorNameOnly = name.substring(4);
            }

            setFormData({
                sectionId: existingSchedule.sectionId,
                subjectCode: existingSchedule.subjectCode,
                instructorTitle: title,
                instructorName: instructorNameOnly,
                day: existingSchedule.day,
                startTime: existingSchedule.startTime,
                endTime: existingSchedule.endTime,
            });
        } else {
            const defaultCategory = 'baccalaureate';
            const defaultProgram = baccalaureatePrograms[0]?.courseId || '';
            const firstSection = sections.find(s => s.courseId === defaultProgram);
            
            setSelectedCategory(defaultCategory);
            setSelectedProgram(defaultProgram);
            setFormData({ ...getInitialFormState(), sectionId: firstSection?.id || '' });
        }
        setError('');
    }, [isOpen, existingSchedule, scheduleSeed]);

    const selectedSection = useMemo(() => sections.find(s => s.id === formData.sectionId), [sections, formData.sectionId]);

    const availableSubjects = useMemo(() => {
        if (!selectedSection) return [];
        const curriculum = curriculumData.find(c => c.courseId === selectedSection.courseId);
        if (!curriculum) return [];
        
        const isSHS = ['TVL-ICT', 'STEM', 'HUMMS', 'GAS', 'ABM'].includes(selectedSection.courseId);
        const yearIndex = isSHS ? (selectedSection.yearLevel === 11 ? 0 : 1) : selectedSection.yearLevel - 1;
        const semesterIndex = semester === 'First Semester' ? 0 : 1;
        
        return curriculum.years[yearIndex]?.semesters[semesterIndex]?.subjects || [];
    }, [selectedSection, semester]);
    
    useEffect(() => {
        if (!selectedSection) return;
        const isSubjectValid = availableSubjects.some(s => s.code === formData.subjectCode);
        if (availableSubjects.length > 0 && !isSubjectValid) {
            setFormData(prev => ({ ...prev, subjectCode: availableSubjects[0].code }));
        } else if (availableSubjects.length === 0 && formData.subjectCode) {
             setFormData(prev => ({ ...prev, subjectCode: '' }));
        }
    }, [selectedSection, availableSubjects]);

    const programOptions = useMemo(() => {
        const programs = selectedCategory === 'baccalaureate' ? baccalaureatePrograms : shsPrograms;
        return programs.map(p => ({ value: p.courseId, label: p.courseCode })).sort((a,b) => a.label.localeCompare(b.label));
    }, [selectedCategory]);

    const sectionOptions = useMemo(() => {
        if (!selectedProgram) return [];
        return sections.filter(s => s.courseId === selectedProgram);
    }, [selectedProgram, sections]);

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newCategory = e.target.value;
        setSelectedCategory(newCategory);
        
        const newProgramOptions = newCategory === 'baccalaureate' ? baccalaureatePrograms : shsPrograms;
        const newProgram = newProgramOptions[0]?.courseId || '';
        setSelectedProgram(newProgram);
        
        const firstSection = sections.find(s => s.courseId === newProgram);
        setFormData(prev => ({...prev, sectionId: firstSection?.id || '', subjectCode: ''}));
    };

    const handleProgramChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newProgram = e.target.value;
        setSelectedProgram(newProgram);
        const firstSection = sections.find(s => s.courseId === newProgram);
        setFormData(prev => ({...prev, sectionId: firstSection?.id || '', subjectCode: ''}));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name === 'sectionId') {
            setFormData(prev => ({...prev, sectionId: value, subjectCode: ''}));
        } else {
            setFormData(prev => ({...prev, [name]: value}));
        }
        setError('');
    };

    const handleSave = () => {
        setError('');
        const fullInstructorName = `${formData.instructorTitle} ${formData.instructorName.trim()}`;
        if (!formData.subjectCode || !formData.sectionId || !formData.instructorName.trim()) {
            setError('All fields must be filled.');
            return;
        }
        const start = timeOptions.indexOf(formData.startTime);
        const end = timeOptions.indexOf(formData.endTime);
        if (start >= end) {
            setError('End time must be after start time.');
            return;
        }
        const hasConflict = schedules.some(s => {
            if (existingSchedule && s.id === existingSchedule.id) return false;
            if (s.schoolYear !== schoolYear || s.semester !== semester || s.day !== formData.day) return false;
            const sStart = timeOptions.indexOf(s.startTime);
            const sEnd = timeOptions.indexOf(s.endTime);
            const isOverlapping = (start < sEnd && end > sStart);
            if (!isOverlapping) return false;
            if (s.roomId === selectedRoomId) {
                const conflictSection = sections.find(sec => sec.id === s.sectionId);
                setError(`Conflict: Room is already booked by ${conflictSection?.name || 'another section'} at this time.`);
                return true;
            }
            if (s.sectionId === formData.sectionId) {
                const conflictRoom = rooms.find(r => r.id === s.roomId);
                setError(`Conflict: This section already has a class in ${conflictRoom?.name || 'another room'} at this time.`);
                return true;
            }
            return false;
        });
        if (hasConflict) return;
        
        const scheduleData = { 
            sectionId: formData.sectionId,
            subjectCode: formData.subjectCode,
            instructorName: fullInstructorName,
            day: formData.day,
            startTime: formData.startTime,
            endTime: formData.endTime,
            roomId: selectedRoomId, 
            schoolYear, 
            semester 
        };

        if (existingSchedule) onSave({ ...existingSchedule, ...scheduleData });
        else onSave(scheduleData);
        onClose();
    };
    
    const handleDelete = () => {
        if (existingSchedule && onDelete && window.confirm('Are you sure you want to delete this schedule?')) {
            onDelete(existingSchedule.id);
            onClose();
        }
    }

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4 transition-opacity">
            <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 w-full max-w-2xl">
                <h2 className="text-2xl font-bold text-blue-900 mb-6">{existingSchedule ? 'Edit Class Schedule' : 'Add New Class Schedule'}</h2>
                
                <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700">Student Category</label>
                            <div className="relative mt-1">
                                <select value={selectedCategory} onChange={handleCategoryChange} className="appearance-none w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition">
                                    <option value="baccalaureate">Baccalaureate</option>
                                    <option value="shs">Senior High School</option>
                                </select>
                                <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700">Program / Strand</label>
                            <div className="relative mt-1">
                                <select value={selectedProgram} onChange={handleProgramChange} className="appearance-none w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition">
                                    {programOptions.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                                </select>
                                <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700">Section</label>
                        <div className="relative mt-1">
                            <select name="sectionId" value={formData.sectionId} onChange={handleChange} className="appearance-none w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition" disabled={sectionOptions.length === 0}>
                                {sectionOptions.length > 0 ? (
                                    sectionOptions.map(s => <option key={s.id} value={s.id}>{s.name}</option>)
                                 ) : (
                                    <option>No sections for this program</option>
                                 )}
                            </select>
                            <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Subject</label>
                         <div className="relative mt-1">
                            <select name="subjectCode" value={formData.subjectCode} onChange={handleChange} className="appearance-none w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition" disabled={availableSubjects.length === 0}>
                                {availableSubjects.length > 0 ? (
                                    availableSubjects.map(s => <option key={s.code} value={s.code}>{s.code} - {s.description}</option>)
                                ) : (
                                    <option>No subjects available for this section/term</option>
                                )}
                            </select>
                            <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700">Instructor</label>
                        <div className="mt-1 flex rounded-lg shadow-sm">
                             <div className="relative flex-grow-0">
                                <select name="instructorTitle" value={formData.instructorTitle} onChange={handleChange} className="appearance-none inline-flex items-center px-3 py-2.5 border border-r-0 border-slate-300 bg-slate-50 text-slate-800 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition">
                                    <option>Mr.</option>
                                    <option>Ms.</option>
                                </select>
                            </div>
                            <input type="text" name="instructorName" value={formData.instructorName} onChange={handleChange} className="flex-1 block w-full min-w-0 px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-r-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition" placeholder="e.g., John Doe" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                           <label className="block text-sm font-medium text-slate-700">Day</label>
                           <div className="relative mt-1">
                               <select name="day" value={formData.day} onChange={handleChange} className="appearance-none w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition">
                                   <option>Monday</option>
                                   <option>Tuesday</option>
                                   <option>Wednesday</option>
                                   <option>Thursday</option>
                                   <option>Friday</option>
                               </select>
                               <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                           </div>
                       </div>
                       <div>
                           <label className="block text-sm font-medium text-slate-700">Start Time</label>
                           <div className="relative mt-1">
                               <select name="startTime" value={formData.startTime} onChange={handleChange} className="appearance-none w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition">
                                   {timeOptions.slice(0, -1).map(t => <option key={t} value={t}>{new Date(`1970-01-01T${t}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</option>)}
                               </select>
                               <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                           </div>
                       </div>
                       <div>
                           <label className="block text-sm font-medium text-slate-700">End Time</label>
                           <div className="relative mt-1">
                               <select name="endTime" value={formData.endTime} onChange={handleChange} className="appearance-none w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition">
                                   {timeOptions.slice(1).map(t => <option key={t} value={t}>{new Date(`1970-01-01T${t}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</option>)}
                               </select>
                               <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                           </div>
                       </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Room</label>
                        <input type="text" value={rooms.find(r => r.id === selectedRoomId)?.name || ''} disabled className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg bg-slate-200 text-slate-500 cursor-not-allowed" />
                    </div>

                    {error && <p className="text-sm text-red-600 bg-red-100 p-3 rounded-lg">{error}</p>}
                </div>

                <div className="mt-8 flex justify-between items-center">
                    <div>
                        {existingSchedule && onDelete && (
                             <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">Delete</button>
                        )}
                    </div>
                    <div className="flex justify-end space-x-3">
                        <button onClick={onClose} className="px-6 py-2 bg-slate-200 text-slate-800 font-semibold rounded-lg hover:bg-slate-300 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400">Cancel</button>
                        <button onClick={handleSave} className="px-6 py-2 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">Save</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScheduleModal;
