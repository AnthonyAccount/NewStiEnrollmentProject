
import React from 'react';
import { ClassSchedule, Section, Room, Subject } from '../types';
import { curriculumData } from '../data/curriculumData';
import { SchedulingIcon } from './icons';

interface FacultyWorkScheduleModalProps {
    isOpen: boolean;
    onClose: () => void;
    instructorName: string;
    schoolYear: string;
    semester: string;
    schedules: ClassSchedule[];
    sections: Section[];
    rooms: Room[];
}

const timeSlots = Array.from({ length: 28 }, (_, i) => { const totalMinutes = (7 * 60 + 30) + (i * 30); const hour = Math.floor(totalMinutes / 60); const minute = totalMinutes % 60; return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`; });
const days: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday')[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const subjectColors = ['#60A5FA', '#FBBF24', '#34D399', '#F87171', '#A78BFA', '#FB923C', '#22D3EE', '#F472B6', '#A3E635', '#4ADE80', '#F0ABFC', '#818CF8'];
const getColorForSubject = (subjectCode: string) => { let hash = 0; for (let i = 0; i < subjectCode.length; i++) { hash = subjectCode.charCodeAt(i) + ((hash << 5) - hash); } return subjectColors[Math.abs(hash) % subjectColors.length]; };
const getContrastColor = (hex: string) => { if (!hex) return 'black'; const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16); const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000; return (yiq >= 150) ? '#1F2937' : '#FFFFFF'; };
const getSubjectByCode = (code: string): Subject | undefined => { for (const curriculum of curriculumData) { for (const year of curriculum.years) { for (const semester of year.semesters) { const found = semester.subjects.find(s => s.code === code); if (found) return found; } } } return undefined; };
const formatTimeRange = (time1: string, time2: string) => { const d1 = new Date(`1970-01-01T${time1}`), d2 = new Date(`1970-01-01T${time2}`); const options: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit', hour12: true }; const t1 = d1.toLocaleTimeString('en-US', options).replace(' ', ''); const t2 = d2.toLocaleTimeString('en-US', options).replace(' ', ''); return `${t1}-${t2}`; };
const timeToGridRow = (time: string) => { const [hour, minute] = time.split(':').map(Number); const totalMinutes = (hour * 60) + minute; const startMinutes = 7 * 60 + 30; return ((totalMinutes - startMinutes) / 30) + 2; }; // +2 to account for header row

const FacultyWorkScheduleModal: React.FC<FacultyWorkScheduleModalProps> = ({ isOpen, onClose, instructorName, schoolYear, semester, schedules, sections, rooms }) => {
    if (!isOpen) return null;

    const schedulesForDisplay = schedules.filter(s =>
        s.instructorName === instructorName &&
        s.schoolYear === schoolYear &&
        s.semester === semester
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 transition-opacity">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] flex flex-col">
                <div className="p-5 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-2 rounded-full">
                            <SchedulingIcon className="w-6 h-6 text-blue-800" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-blue-900">Faculty Work Schedule: {instructorName}</h2>
                            <p className="text-xs text-gray-500">{semester}, SY {schoolYear}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <div className="p-4 sm:p-6 overflow-auto">
                    <div className="min-w-[1000px]">
                        <div className="relative grid" style={{ gridTemplateColumns: '120px repeat(5, 1fr)', gridTemplateRows: `auto repeat(${timeSlots.length - 1}, 40px)` }}>
                            <div className="sticky top-0 z-10 bg-gray-100 text-center font-bold text-blue-900 py-3 border-b-2 border-gray-200 rounded-tl-lg">Time</div>
                            {days.map((day, dayIndex) => ( <div key={day} className={`text-center font-bold text-blue-900 py-3 sticky top-0 bg-gray-100 z-10 border-b-2 border-gray-200 ${dayIndex === days.length - 1 ? 'rounded-tr-lg': ''}`} style={{ gridColumn: dayIndex + 2 }}>{day}</div> ))}
                            {timeSlots.slice(0, -1).map((time, index) => (<div key={time} style={{ gridRow: index + 2, gridColumn: 1 }} className="text-right text-[10px] pr-3 text-gray-500 flex items-center justify-end border-t border-gray-200">{formatTimeRange(time, timeSlots[index + 1])}</div>))}
                            {days.map((day, dayIndex) => (<React.Fragment key={`${day}-cells`}>{timeSlots.slice(0, -1).map((time, timeIndex) => (<div key={`${day}-${time}`} style={{ gridRow: timeIndex + 2, gridColumn: dayIndex + 2 }} className="border-t border-l border-gray-200"></div>))}</React.Fragment>))}
                            {schedulesForDisplay.map(schedule => {
                                const subject = getSubjectByCode(schedule.subjectCode);
                                const section = sections.find(s => s.id === schedule.sectionId);
                                const room = rooms.find(r => r.id === schedule.roomId);
                                if (!subject || !section) return null;
                                return (
                                    <div key={schedule.id} className="rounded-md p-2 flex flex-col justify-center border" style={{ gridColumn: days.indexOf(schedule.day) + 2, gridRow: `${timeToGridRow(schedule.startTime)} / ${timeToGridRow(schedule.endTime)}`, backgroundColor: getColorForSubject(subject.code), color: getContrastColor(getColorForSubject(subject.code)), zIndex: 5, borderColor: 'rgba(0,0,0,0.1)' }}>
                                        <p className="font-bold text-xs leading-tight">{subject.description}</p>
                                        <p className="text-[11px] opacity-90">{section.name}</p>
                                        <p className="text-[11px] mt-1 opacity-90 font-semibold">Room: {room?.name || 'N/A'}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
                 <div className="p-4 border-t flex justify-end bg-gray-50 rounded-b-lg">
                    <button onClick={onClose} className="px-5 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition text-sm">Close</button>
                </div>
            </div>
        </div>
    );
};

export default FacultyWorkScheduleModal;
