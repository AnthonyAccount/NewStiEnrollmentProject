import React, { useState, useMemo, useEffect } from 'react';
import { Section, Room, ClassSchedule, Subject } from '../types';
import ScheduleModal from '../components/ScheduleModal';
import { curriculumData } from '../data/curriculumData';
import { ChevronDownIcon, SchoolIcon, UserIcon } from '../components/icons';

interface ClassScheduleViewProps {
    sections: Section[];
    rooms: Room[];
    schedules: ClassSchedule[];
    onAddSchedule: (newSchedule: Omit<ClassSchedule, 'id'>) => void;
    onUpdateSchedule: (updatedSchedule: ClassSchedule) => void;
    onDeleteSchedule: (scheduleId: string) => void;
}

const timeSlots = Array.from({ length: 28 }, (_, i) => {
    const totalMinutes = (7 * 60 + 30) + (i * 30);
    const hour = Math.floor(totalMinutes / 60);
    const minute = totalMinutes % 60;
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
});

const days: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday')[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const subjectColors = [
    '#60A5FA', '#FBBF24', '#34D399', '#F87171', '#A78BFA', '#FB923C',
    '#22D3EE', '#F472B6', '#A3E635', '#4ADE80', '#F0ABFC', '#818CF8'
];

const getColorForSubject = (subjectCode: string) => {
    let hash = 0;
    for (let i = 0; i < subjectCode.length; i++) {
        hash = subjectCode.charCodeAt(i) + ((hash << 5) - hash);
    }
    return subjectColors[Math.abs(hash) % subjectColors.length];
};

const getContrastColor = (hex: string) => {
    if (!hex) return 'black';
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 150) ? '#1F2937' : '#FFFFFF';
};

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

const formatTimeRange = (time1: string, time2: string) => {
    const d1 = new Date(`1970-01-01T${time1}`);
    const d2 = new Date(`1970-01-01T${time2}`);

    const options: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit', hour12: true };
    const formattedTime1 = d1.toLocaleTimeString('en-US', options);
    const formattedTime2 = d2.toLocaleTimeString('en-US', options);

    const t1Parts = formattedTime1.split(' ');
    const t2Parts = formattedTime2.split(' ');
    
    if (t1Parts[1] === t2Parts[1]) {
        return `${t1Parts[0]} - ${t2Parts[0]} ${t1Parts[1]}`;
    }
    return `${formattedTime1} - ${formattedTime2}`;
};

const timeToGridRow = (time: string) => {
    const [hour, minute] = time.split(':').map(Number);
    const totalMinutes = (hour * 60) + minute;
    const startMinutes = 7 * 60 + 30;
    return ((totalMinutes - startMinutes) / 30) + 1;
};

const instructorDeptOptions = [
    { value: 'IT', label: 'IT Instructors' },
    { value: 'GE', label: 'GE Instructors' },
    { value: 'SHS', label: 'SHS Teachers' },
    { value: 'HTM', label: 'HTM Instructors' },
    { value: 'OTHER', label: 'Other' },
];

const getInstructorCategory = (subjectCode: string): 'IT' | 'GE' | 'SHS' | 'HTM' | 'OTHER' => {
    const prefixes = {
        IT: ['CITE', 'COSC', 'INTE', 'INSY', 'CS', 'CPEC', 'ENTR', 'DRWG', 'ENGR'],
        GE: ['GEDC', 'NSTP', 'PHED', 'STIC', 'BUSS', 'MATH'],
        SHS: ['TVL', 'STEM', 'HUMMS', 'GAS', 'ABM'],
        HTM: ['HM', 'TM'],
    };

    if (prefixes.IT.some(p => subjectCode.startsWith(p))) return 'IT';
    if (prefixes.GE.some(p => subjectCode.startsWith(p))) return 'GE';
    if (prefixes.SHS.some(p => subjectCode.startsWith(p))) return 'SHS';
    if (prefixes.HTM.some(p => subjectCode.startsWith(p))) return 'HTM';

    return 'OTHER';
};


const ClassScheduleView: React.FC<ClassScheduleViewProps> = ({ sections, rooms, schedules, onAddSchedule, onUpdateSchedule, onDeleteSchedule }) => {
    const [viewMode, setViewMode] = useState<'room' | 'faculty'>('room');
    const [selectedRoomId, setSelectedRoomId] = useState<string | null>(rooms[0]?.id || null);
    const [selectedInstructorDept, setSelectedInstructorDept] = useState('IT');
    const [selectedInstructor, setSelectedInstructor] = useState<string | null>(null);
    const [schoolYear, setSchoolYear] = useState('2025-2026');
    const [semester, setSemester] = useState<'First Semester' | 'Second Semester'>('First Semester');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [scheduleToEdit, setScheduleToEdit] = useState<ClassSchedule | null>(null);
    const [scheduleSeed, setScheduleSeed] = useState<{ day: string, startTime: string } | null>(null);
    const [activeDay, setActiveDay] = useState<typeof days[number]>('Monday');

    const instructorsByCategory = useMemo(() => {
        const categories: Record<string, string[]> = { IT: [], GE: [], SHS: [], HTM: [], OTHER: [] };
        const instructorCategories = new Map<string, string>();

        schedules.forEach(schedule => {
            if (!instructorCategories.has(schedule.instructorName)) {
                 const category = getInstructorCategory(schedule.subjectCode);
                 instructorCategories.set(schedule.instructorName, category);
            }
        });
        instructorCategories.forEach((category, name) => {
            categories[category].push(name);
        });
        for(const key in categories) { categories[key].sort(); }
        return categories;
    }, [schedules]);

    const instructorOptions = instructorsByCategory[selectedInstructorDept] || [];

    useEffect(() => {
        if(viewMode === 'faculty') {
             setSelectedInstructor(instructorOptions[0] || null);
        }
    }, [selectedInstructorDept, viewMode]);

    useEffect(() => {
         if (viewMode === 'faculty' && !selectedInstructor) {
            const defaultInstructors = instructorsByCategory[selectedInstructorDept] || [];
            setSelectedInstructor(defaultInstructors[0] || null);
        }
    }, [viewMode]);

    const selectedRoom = useMemo(() => rooms.find(r => r.id === selectedRoomId), [rooms, selectedRoomId]);

    const schedulesForDisplay = useMemo(() => {
        if (viewMode === 'room') {
            if (!selectedRoomId) return [];
            return schedules.filter(s =>
                s.roomId === selectedRoomId &&
                s.schoolYear === schoolYear &&
                s.semester === semester
            );
        } else { // faculty view
            if (!selectedInstructor) return [];
            return schedules.filter(s =>
                s.instructorName === selectedInstructor &&
                s.schoolYear === schoolYear &&
                s.semester === semester
            );
        }
    }, [schedules, selectedRoomId, selectedInstructor, schoolYear, semester, viewMode]);

    const handleAddClick = () => {
        if (viewMode !== 'room') return;
        setScheduleToEdit(null);
        setScheduleSeed(null);
        setIsModalOpen(true);
    };

    const handleEditClick = (schedule: ClassSchedule) => {
        if (viewMode === 'faculty') {
            setSelectedRoomId(schedule.roomId);
        }
        setScheduleToEdit(schedule);
        setScheduleSeed(null);
        setIsModalOpen(true);
    };

    const handleCellClick = (day: string, time: string) => {
        if (viewMode !== 'room') return;
        const timeIndex = timeSlots.indexOf(time);
        const isOccupied = schedulesForDisplay.some(s => {
            if (s.day !== day) return false;
            const startIndex = timeSlots.indexOf(s.startTime);
            const endIndex = timeSlots.indexOf(s.endTime);
            return timeIndex >= startIndex && timeIndex < endIndex;
        });
        if (isOccupied) return;
        setScheduleSeed({ day, startTime: time });
        setScheduleToEdit(null);
        setIsModalOpen(true);
    };

    const scheduleTitle = viewMode === 'room' 
        ? `Schedule for ${selectedRoom?.name || '...'}` 
        : `Schedule for ${selectedInstructor || '...'}`;
    
    return (
        <div className="p-4 sm:p-6">
            <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg mb-6">
                <div className="border-b border-gray-200 mb-4">
                    <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                        <button
                            onClick={() => setViewMode('room')}
                            className={`flex items-center gap-2 whitespace-nowrap py-3 px-1 border-b-2 font-semibold text-sm focus:outline-none ${
                                viewMode === 'room'
                                ? 'border-yellow-500 text-blue-800'
                                : 'border-transparent text-gray-500 hover:text-blue-700 hover:border-gray-300'
                            }`}
                        >
                            <SchoolIcon className="w-5 h-5" /> Room Schedule
                        </button>
                        <button
                            onClick={() => setViewMode('faculty')}
                            className={`flex items-center gap-2 whitespace-nowrap py-3 px-1 border-b-2 font-semibold text-sm focus:outline-none ${
                                viewMode === 'faculty'
                                ? 'border-yellow-500 text-blue-800'
                                : 'border-transparent text-gray-500 hover:text-blue-700 hover:border-gray-300'
                            }`}
                        >
                            <UserIcon className="w-5 h-5" /> Faculty Schedule
                        </button>
                    </nav>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-end">
                    {viewMode === 'room' ? (
                        <div className="col-span-2 md:col-span-1">
                            <label htmlFor="room-select" className="block text-sm font-medium text-gray-700 mb-1">Room</label>
                            <div className="relative">
                                <select id="room-select" className="appearance-none w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 transition" value={selectedRoomId ?? ''} onChange={e => setSelectedRoomId(e.target.value)}>
                                    {rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                                </select>
                                <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                        </div>
                    ) : (
                       <>
                           <div className="col-span-2 md:col-span-1">
                               <label htmlFor="dept-select" className="block text-sm font-medium text-gray-700 mb-1">Instructor Program</label>
                               <div className="relative">
                                   <select id="dept-select" className="appearance-none w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 transition" value={selectedInstructorDept} onChange={e => setSelectedInstructorDept(e.target.value)}>
                                       {instructorDeptOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                   </select>
                                   <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                               </div>
                           </div>
                           <div className="col-span-2 md:col-span-1">
                                <label htmlFor="faculty-select" className="block text-sm font-medium text-gray-700 mb-1">Faculty Member</label>
                                <div className="relative">
                                   <select id="faculty-select" className="appearance-none w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 transition" value={selectedInstructor ?? ''} onChange={e => setSelectedInstructor(e.target.value)}>
                                       {instructorOptions.length > 0 ? instructorOptions.map(name => <option key={name} value={name}>{name}</option>) : <option>No instructors in this program</option>}
                                   </select>
                                   <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                           </div>
                       </>
                    )}
                     <div>
                        <label htmlFor="sy-select" className="block text-sm font-medium text-gray-700 mb-1">School Year</label>
                        <div className="relative">
                            <select id="sy-select" className="appearance-none w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 transition" value={schoolYear} onChange={e => setSchoolYear(e.target.value)}>
                                <option>2025-2026</option>
                                <option>2024-2025</option>
                            </select>
                            <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                     <div>
                        <label htmlFor="semester-select" className="block text-sm font-medium text-gray-700 mb-1">Semester</label>
                        <div className="relative">
                            <select id="semester-select" className="appearance-none w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 transition" value={semester} onChange={e => setSemester(e.target.value as 'First Semester' | 'Second Semester')}>
                                <option>First Semester</option>
                                <option>Second Semester</option>
                            </select>
                            <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    {viewMode === 'room' && (
                        <div className="col-span-2 md:col-span-4">
                           <button onClick={handleAddClick} className="w-full md:w-auto float-right px-4 py-2.5 bg-yellow-400 text-blue-900 font-bold rounded-lg hover:bg-yellow-500 transition-transform transform hover:scale-105 shadow-md">
                               + Add Schedule
                           </button>
                        </div>
                    )}
                </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-4">
                <h2 className="text-xl font-bold text-blue-900 mb-4 text-center">{scheduleTitle}</h2>
                
                <div className="sm:hidden mb-4 border-b border-gray-200">
                    <nav className="-mb-px flex space-x-4" aria-label="Tabs">
                        {days.map(day => (
                            <button key={day} onClick={() => setActiveDay(day)} className={`whitespace-nowrap py-3 px-1 border-b-2 font-semibold text-sm focus:outline-none ${activeDay === day ? 'border-yellow-500 text-blue-800' : 'border-transparent text-gray-500 hover:text-blue-700 hover:border-gray-300'}`}>
                                {day.substring(0,3)}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="overflow-x-auto">
                    <div className="hidden sm:block min-w-[1000px]">
                        <div className="relative grid" style={{ gridTemplateColumns: '160px repeat(5, 1fr)', gridTemplateRows: `auto repeat(${timeSlots.length - 1}, 40px)` }}>
                            <div className="sticky top-0 z-20 bg-slate-100 text-center font-bold text-blue-900 py-3 border-b border-slate-200 rounded-tl-lg">Time</div>
                            {days.map((day, dayIndex) => ( <div key={day} className={`text-center font-bold text-blue-900 py-3 sticky top-0 bg-slate-100 z-20 border-b border-slate-200 ${dayIndex === days.length - 1 ? 'rounded-tr-lg': ''}`} style={{ gridColumn: dayIndex + 2 }}>{day}</div> ))}
                            
                            {timeSlots.slice(0, -1).map((time, index) => (
                                <div key={time} style={{ gridRow: index + 2, gridColumn: 1 }} className="text-right text-xs pr-3 text-slate-500 flex items-center justify-end border-t border-slate-200">
                                    {formatTimeRange(time, timeSlots[index + 1])}
                                </div>
                            ))}

                            {days.map((day, dayIndex) => (
                               <React.Fragment key={`${day}-cells`}>
                                    {timeSlots.slice(0, -1).map((time, timeIndex) => (
                                        <div key={`${day}-${time}`} style={{ gridRow: timeIndex + 2, gridColumn: dayIndex + 2, zIndex: 1 }} className={`border-t border-l border-slate-200 ${viewMode === 'room' ? 'group' : ''}`} onClick={() => handleCellClick(day, time)}>
                                            {viewMode === 'room' && (
                                                <div className="w-full h-full opacity-0 group-hover:opacity-100 bg-blue-100 flex items-center justify-center cursor-pointer transition-opacity" title={`Add schedule for ${day} at ${new Date(`1970-01-01T${time}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                               </React.Fragment>
                            ))}
                            {schedulesForDisplay.map(schedule => {
                                const subject = getSubjectByCode(schedule.subjectCode);
                                const section = sections.find(s => s.id === schedule.sectionId);
                                const room = rooms.find(r => r.id === schedule.roomId);
                                if (!subject || !section) return null;
                                return (
                                    <div key={schedule.id} className="rounded-lg p-2 flex flex-col justify-center cursor-pointer border border-transparent hover:border-blue-500 hover:shadow-lg transition-all duration-200" style={{ gridColumn: days.indexOf(schedule.day) + 2, gridRow: `${timeToGridRow(schedule.startTime) + 1} / ${timeToGridRow(schedule.endTime) + 1}`, backgroundColor: getColorForSubject(subject.code), color: getContrastColor(getColorForSubject(subject.code)), zIndex: 5 }} onClick={(e) => { e.stopPropagation(); handleEditClick(schedule); }}>
                                        <p className="font-bold text-sm leading-tight">{subject.description}</p>
                                        <p className="text-xs opacity-90">{section.name}</p>
                                        {viewMode === 'room' ? (
                                            <p className="text-xs mt-1 opacity-90">{schedule.instructorName}</p>
                                        ) : (
                                            <p className="text-xs mt-1 opacity-90">Room: {room?.name || 'N/A'}</p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="sm:hidden">
                        <div className="relative grid grid-cols-[auto,1fr]" style={{ gridTemplateRows: `repeat(${timeSlots.length - 1}, 40px)`}}>
                             {timeSlots.slice(0, -1).map((time, index) => (
                                 <div key={time} style={{ gridRow: index + 1, gridColumn: 1 }} className="text-right text-xs pr-3 text-slate-500 flex items-center justify-end border-t border-slate-200">
                                     {formatTimeRange(time, timeSlots[index + 1])}
                                 </div>
                             ))}
                            {timeSlots.slice(0,-1).map((time, timeIndex) => (
                                <div key={`${activeDay}-${time}`} style={{ gridRow: timeIndex + 1, gridColumn: 2, zIndex: 1 }} className={`border-t border-l border-slate-200 ${viewMode === 'room' ? 'group' : ''}`} onClick={() => handleCellClick(activeDay, time)}>
                                    {viewMode === 'room' && (
                                        <div className="w-full h-full opacity-0 group-hover:opacity-100 bg-blue-100 flex items-center justify-center cursor-pointer transition-opacity" title={`Add schedule for ${activeDay} at ${new Date(`1970-01-01T${time}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`}>
                                           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                        </div>
                                    )}
                                </div>
                            ))}
                            {schedulesForDisplay.filter(s => s.day === activeDay).map(schedule => {
                                const subject = getSubjectByCode(schedule.subjectCode);
                                const section = sections.find(s => s.id === schedule.sectionId);
                                const room = rooms.find(r => r.id === schedule.roomId);
                                if (!subject || !section) return null;
                                return (
                                    <div key={schedule.id} className="rounded-lg p-2 flex flex-col justify-center cursor-pointer border border-transparent hover:border-blue-500 hover:shadow-lg transition-all duration-200" style={{ gridColumn: 2, gridRow: `${timeToGridRow(schedule.startTime)} / ${timeToGridRow(schedule.endTime)}`, backgroundColor: getColorForSubject(subject.code), color: getContrastColor(getColorForSubject(subject.code)), zIndex: 5 }} onClick={(e) => { e.stopPropagation(); handleEditClick(schedule); }}>
                                        <p className="font-bold text-sm leading-tight">{subject.description}</p>
                                        <p className="text-xs opacity-90">{section.name}</p>
                                        {viewMode === 'room' ? (
                                            <p className="text-xs mt-1 opacity-90">{schedule.instructorName}</p>
                                        ) : (
                                            <p className="text-xs mt-1 opacity-90">Room: {room?.name || 'N/A'}</p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {isModalOpen && selectedRoomId && (
                <ScheduleModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSave={scheduleToEdit ? onUpdateSchedule : onAddSchedule}
                    onDelete={onDeleteSchedule}
                    existingSchedule={scheduleToEdit}
                    sections={sections}
                    rooms={rooms}
                    schedules={schedules}
                    selectedRoomId={selectedRoomId}
                    schoolYear={schoolYear}
                    semester={semester}
                    scheduleSeed={scheduleSeed}
                />
            )}
        </div>
    );
};

export default ClassScheduleView;
