import React, { useState, useEffect, useMemo } from 'react';
import { Section, Room } from '../types';
import { SchedulingIcon } from './icons';

interface EditSectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (updatedSection: Section) => void;
    section: Section;
    rooms: Room[];
}

const EditSectionModal: React.FC<EditSectionModalProps> = ({ isOpen, onClose, onSave, section, rooms }) => {
    const [name, setName] = useState(section.name);
    const [capacity, setCapacity] = useState(section.capacity);
    const [roomId, setRoomId] = useState(section.roomId ?? null);
    const [error, setError] = useState('');

    const selectedRoom = useMemo(() => rooms.find(r => r.id === roomId), [rooms, roomId]);

    useEffect(() => {
        if (section) {
            setName(section.name);
            setCapacity(section.capacity);
            setRoomId(section.roomId ?? null);
        }
    }, [section]);

    if (!isOpen) return null;

    const handleSave = () => {
        setError('');
        if (!name.trim()) {
            setError('Section Name cannot be empty.');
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
        onSave({ ...section, name, capacity, roomId: roomId ?? undefined });
        onClose();
    };

    const handleClose = () => {
        // Reset state to match the initial prop values on close, in case of re-opening
        if(section) {
          setName(section.name);
          setCapacity(section.capacity);
          setRoomId(section.roomId ?? null);
        }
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
                        <h2 className="text-xl font-bold text-white">Edit Section</h2>
                        <p className="text-sm text-blue-200">Update the details for "{section.name}".</p>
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
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-900"
                        />
                    </div>
                    <div>
                        <label htmlFor="roomId" className="block text-sm font-semibold text-slate-700 mb-2">Assigned Room</label>
                         <select
                            id="roomId"
                            value={roomId ?? ''}
                            // FIX: Corrected the onChange handler to pass a string or null to setRoomId.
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
                        <label htmlFor="capacity" className="block text-sm font-semibold text-slate-700 mb-2">Max Section Capacity</label>
                        <input
                            type="number"
                            id="capacity"
                            value={capacity}
                            onChange={(e) => setCapacity(Number(e.target.value))}
                            min="1"
                            max={selectedRoom?.capacity}
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-900"
                        />
                        {selectedRoom && <p className="text-xs text-slate-500 mt-1">Note: Selected room capacity is {selectedRoom.capacity}.</p>}
                    </div>
                    <div className="bg-slate-100 p-3 rounded-lg text-sm">
                        <p className="text-slate-600">Course: <span className="font-semibold text-slate-800">{section.courseId}</span></p>
                        <p className="text-slate-600">Year Level: <span className="font-semibold text-slate-800">{section.yearLevel}</span></p>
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
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditSectionModal;