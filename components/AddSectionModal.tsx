import React, { useState, useMemo } from 'react';
import { Section, Room } from '../types';
import { curriculumData } from '../data/curriculumData';
import { SchedulingIcon } from './icons';

interface AddSectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (newSection: Omit<Section, 'id'>) => void;
    rooms: Room[];
}

const AddSectionModal: React.FC<AddSectionModalProps> = ({ isOpen, onClose, onSave, rooms }) => {
    const [name, setName] = useState('');
    const [courseId, setCourseId] = useState(curriculumData[0]?.courseId || '');
    const [yearLevel, setYearLevel] = useState(1);
    const [capacity, setCapacity] = useState(30);
    // FIX: Changed roomId state to handle string IDs to match the Room type.
    const [roomId, setRoomId] = useState<string | null>(null);
    const [error, setError] = useState('');

    const courseOptions = useMemo(() => {
        return curriculumData.map(c => ({ value: c.courseId, label: c.courseCode })).sort((a,b) => a.label.localeCompare(b.label));
    }, []);
    
    // FIX: Comparison is now between two strings, resolving the type error.
    const selectedRoom = useMemo(() => rooms.find(r => r.id === roomId), [rooms, roomId]);

    if (!isOpen) return null;

    const handleSave = () => {
        setError('');
        if (!name.trim()) {
            setError('Section Name cannot be empty.');
            return;
        }
        if (!courseId) {
            setError('Please select a course.');
            return;
        }
        if (capacity <= 0) {
            setError('Capacity must be a positive number.');
            return;
        }
        if (selectedRoom && capacity > selectedRoom.capacity) {
            setError(`Capacity cannot exceed the selected room's capacity of ${selectedRoom.capacity}.`);
            return;
        }

        // FIX: The roomId is now correctly passed as a string | undefined.
        onSave({ name, courseId, yearLevel, capacity, roomId: roomId ?? undefined });
        // Reset form and close
        setName('');
        setCourseId(curriculumData[0]?.courseId || '');
        setYearLevel(1);
        setCapacity(30);
        setRoomId(null);
        setError('');
        onClose();
    };
    
    const handleClose = () => {
        // Reset form on close
        setName('');
        setCourseId(curriculumData[0]?.courseId || '');
        setYearLevel(1);
        setCapacity(30);
        setRoomId(null);
        setError('');
        onClose();
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 transition-opacity duration-300 ease-in-out">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-300 ease-in-out">
                {/* Header */}
                <div className="flex items-center gap-4 p-6 bg-blue-900 rounded-t-2xl">
                    <div className="bg-yellow-400 p-3 rounded-full">
                        <SchedulingIcon className="w-6 h-6 text-blue-900" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">Add New Section</h2>
                        <p className="text-sm text-blue-200">Enter details for the new section.</p>
                    </div>
                </div>

                {/* Form Body */}
                <div className="p-8 space-y-5">
                    <div>
                        <label htmlFor="sectionName" className="block text-sm font-semibold text-slate-700 mb-2">Section Name</label>
                        <input
                            type="text"
                            id="sectionName"
                            value={name}
                            onChange={(e) => setName(e.target.value.toUpperCase())}
                            placeholder="e.g., BSIT-101A"
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-900"
                        />
                    </div>
                    <div>
                        <label htmlFor="courseId" className="block text-sm font-semibold text-slate-700 mb-2">Course / Program</label>
                        <select
                            id="courseId"
                            value={courseId}
                            onChange={(e) => setCourseId(e.target.value)}
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-900"
                        >
                            {courseOptions.map(option => (
                                <option key={option.value} value={option.value}>{option.label}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="yearLevel" className="block text-sm font-semibold text-slate-700 mb-2">Year Level</label>
                        <input
                            type="number"
                            id="yearLevel"
                            value={yearLevel}
                            onChange={(e) => setYearLevel(Number(e.target.value))}
                            min="1"
                            max="12"
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-900"
                        />
                    </div>
                    <div>
                        <label htmlFor="roomId" className="block text-sm font-semibold text-slate-700 mb-2">Assigned Room</label>
                         <select
                            id="roomId"
                            value={roomId ?? ''}
                            onChange={(e) => setRoomId(e.target.value || null)}
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-900"
                        >
                            <option value="">-- Unassigned --</option>
                            {rooms.map(room => (
                                <option key={room.id} value={room.id}>
                                    {room.name} (Capacity: {room.capacity})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="capacity" className="block text-sm font-semibold text-slate-700 mb-2">Max Capacity</label>
                        <input
                            type="number"
                            id="capacity"
                            value={capacity}
                            onChange={(e) => setCapacity(Number(e.target.value))}
                            min="1"
                            max={selectedRoom?.capacity}
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-900"
                        />
                         {selectedRoom && <p className="text-xs text-slate-500 mt-1">Selected room capacity is {selectedRoom.capacity}.</p>}
                    </div>
                    {error && <p className="text-sm text-red-600 bg-red-100 p-3 rounded-lg text-center font-medium">{error}</p>}
                </div>

                {/* Footer Buttons */}
                <div className="px-8 pb-6 grid grid-cols-2 gap-4">
                     <button
                        onClick={handleClose}
                        type="button"
                        className="w-full justify-center rounded-lg bg-slate-200 px-4 py-3 text-sm font-bold text-slate-800 shadow-sm hover:bg-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        type="button"
                        className="w-full justify-center rounded-lg bg-yellow-400 px-4 py-3 text-sm font-bold text-blue-900 shadow-sm hover:bg-yellow-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 transition"
                    >
                        Save Section
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddSectionModal;