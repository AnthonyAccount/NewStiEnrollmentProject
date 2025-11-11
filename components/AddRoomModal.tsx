import React, { useState } from 'react';
import { Room } from '../types';
import { SchoolIcon } from './icons';

interface AddRoomModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (newRoom: Omit<Room, 'id'>) => void;
}

const AddRoomModal: React.FC<AddRoomModalProps> = ({ isOpen, onClose, onSave }) => {
    const [name, setName] = useState('');
    const [type, setType] = useState<'Lecture' | 'Laboratory' | 'Other'>('Lecture');
    const [capacity, setCapacity] = useState(45);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSave = () => {
        setError('');
        if (!name.trim()) {
            setError('Room Name / Number is required.');
            return;
        }
        if (capacity <= 0) {
            setError('Capacity must be greater than 0.');
            return;
        }

        onSave({ name, type, capacity });
        // Reset form and close
        setName('');
        setType('Lecture');
        setCapacity(45);
        setError('');
        onClose();
    };

    const handleClose = () => {
        // Reset form on close
        setName('');
        setType('Lecture');
        setCapacity(45);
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
                        <h2 className="text-xl font-bold text-white">Add New Room</h2>
                        <p className="text-sm text-blue-200">Enter details for the new room.</p>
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
                            placeholder="e.g., Room 101 or ComLab 1"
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
                            <option>Lecture</option>
                            <option>Laboratory</option>
                            <option>Other</option>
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
                        Save Room
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddRoomModal;