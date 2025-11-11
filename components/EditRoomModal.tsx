import React, { useState, useEffect } from 'react';
import { Room } from '../types';
import { SchoolIcon } from './icons';

interface EditRoomModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (updatedRoom: Room) => void;
    room: Room;
}

const EditRoomModal: React.FC<EditRoomModalProps> = ({ isOpen, onClose, onSave, room }) => {
    const [name, setName] = useState(room.name);
    const [type, setType] = useState(room.type);
    const [capacity, setCapacity] = useState(room.capacity);
    const [error, setError] = useState('');

    useEffect(() => {
        if (room) {
            setName(room.name);
            setType(room.type);
            setCapacity(room.capacity);
        }
    }, [room]);

    if (!isOpen) return null;

    const handleSave = () => {
        setError('');
        if (!name.trim()) {
            setError('Room Name cannot be empty.');
            return;
        }
        if (capacity <= 0) {
            setError('Capacity must be a positive number.');
            return;
        }

        onSave({ ...room, name, type, capacity });
        onClose();
    };
    
    const handleClose = () => {
        // Reset state to match the initial prop values on close, in case of re-opening
        if(room) {
          setName(room.name);
          setType(room.type);
          setCapacity(room.capacity);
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
                        <SchoolIcon className="w-6 h-6 text-blue-900" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">Edit Room</h2>
                        <p className="text-sm text-blue-200">Update the details for this room.</p>
                    </div>
                </div>

                {/* Form Body */}
                <div className="p-8 space-y-5">
                     <div>
                        <label htmlFor="roomName" className="block text-sm font-semibold text-slate-700 mb-2">Room Name / Number</label>
                        <input
                            type="text"
                            id="roomName"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-900"
                        />
                    </div>
                    <div>
                        <label htmlFor="roomType" className="block text-sm font-semibold text-slate-700 mb-2">Room Type</label>
                        <select
                            id="roomType"
                            value={type}
                            onChange={(e) => setType(e.target.value as 'Lecture' | 'Laboratory' | 'Other')}
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-900"
                        >
                            <option value="Lecture">Lecture</option>
                            <option value="Laboratory">Laboratory</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="capacity" className="block text-sm font-semibold text-slate-700 mb-2">Capacity</label>
                        <input
                            type="number"
                            id="capacity"
                            value={capacity}
                            onChange={(e) => setCapacity(Number(e.target.value))}
                            min="1"
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-900"
                        />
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

export default EditRoomModal;