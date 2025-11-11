import React, { useState } from 'react';
import { Section, Room } from '../types';
import { RestoreIcon } from '../components/icons';
import ConfirmationModal from '../components/ConfirmationModal';

interface ArchivedItemsProps {
    archivedSections: Section[];
    archivedRooms: Room[];
    onRestoreSection: (sectionId: string) => void;
    onRestoreRoom: (roomId: string) => void;
}

const ArchivedItems: React.FC<ArchivedItemsProps> = ({
    archivedSections,
    archivedRooms,
    onRestoreSection,
    onRestoreRoom,
}) => {
    const [confirmModalState, setConfirmModalState] = useState<{
        isOpen: boolean;
        title: string;
        message: string;
        onConfirm: () => void;
    }>({ isOpen: false, title: '', message: '', onConfirm: () => {} });

    const handleRestoreSectionClick = (section: Section) => {
        setConfirmModalState({
            isOpen: true,
            title: `Restore Section "${section.name}"?`,
            message: 'This will make the section available for scheduling again.',
            onConfirm: () => {
                onRestoreSection(section.id);
                setConfirmModalState({ isOpen: false, title: '', message: '', onConfirm: () => {} });
            },
        });
    };

    const handleRestoreRoomClick = (room: Room) => {
        setConfirmModalState({
            isOpen: true,
            title: `Restore Room "${room.name}"?`,
            message: 'This will make the room available for scheduling again.',
            onConfirm: () => {
                onRestoreRoom(room.id);
                setConfirmModalState({ isOpen: false, title: '', message: '', onConfirm: () => {} });
            },
        });
    };
    
    return (
        <div className="p-6 space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-blue-900 mb-4">Archived Sections</h2>
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-700">
                             <thead className="text-xs text-gray-800 uppercase bg-gray-100">
                                <tr>
                                    <th className="px-6 py-3 font-bold">Section Name</th>
                                    <th className="px-6 py-3 font-bold">Course</th>
                                    <th className="px-6 py-3 font-bold text-center">Year Level</th>
                                    <th className="px-6 py-3 font-bold text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {archivedSections.length > 0 ? (
                                    archivedSections.map(section => (
                                        <tr key={section.id} className="bg-white border-b hover:bg-blue-50">
                                            <td className="px-6 py-4 font-semibold">{section.name}</td>
                                            <td className="px-6 py-4">{section.courseId}</td>
                                            <td className="px-6 py-4 text-center">{section.yearLevel}</td>
                                            <td className="px-6 py-4 text-center">
                                                <button onClick={() => handleRestoreSectionClick(section)} className="flex items-center gap-2 mx-auto px-4 py-2 bg-green-100 text-green-800 font-bold rounded-lg hover:bg-green-200 transition text-xs" title="Restore Section">
                                                    <RestoreIcon className="w-4 h-4" />
                                                    Restore
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="text-center py-10 text-gray-500">No archived sections.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

             <div>
                <h2 className="text-2xl font-bold text-blue-900 mb-4">Archived Rooms</h2>
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                         <table className="w-full text-sm text-left text-gray-700">
                             <thead className="text-xs text-gray-800 uppercase bg-gray-100">
                                <tr>
                                    <th className="px-6 py-3 font-bold">Room Name</th>
                                    <th className="px-6 py-3 font-bold">Type</th>
                                    <th className="px-6 py-3 font-bold text-center">Capacity</th>
                                    <th className="px-6 py-3 font-bold text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {archivedRooms.length > 0 ? (
                                    archivedRooms.map(room => (
                                        <tr key={room.id} className="bg-white border-b hover:bg-blue-50">
                                            <td className="px-6 py-4 font-semibold">{room.name}</td>
                                            <td className="px-6 py-4">{room.type}</td>
                                            <td className="px-6 py-4 text-center">{room.capacity}</td>
                                            <td className="px-6 py-4 text-center">
                                                <button onClick={() => handleRestoreRoomClick(room)} className="flex items-center gap-2 mx-auto px-4 py-2 bg-green-100 text-green-800 font-bold rounded-lg hover:bg-green-200 transition text-xs" title="Restore Room">
                                                    <RestoreIcon className="w-4 h-4" />
                                                    Restore
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="text-center py-10 text-gray-500">No archived rooms.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <ConfirmationModal
                isOpen={confirmModalState.isOpen}
                onClose={() => setConfirmModalState({ isOpen: false, title: '', message: '', onConfirm: () => {} })}
                onConfirm={confirmModalState.onConfirm}
                title={confirmModalState.title}
                message={confirmModalState.message}
                confirmText="Restore"
                variant="warning"
            />
        </div>
    );
};

export default ArchivedItems;
