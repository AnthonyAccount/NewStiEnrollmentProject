import React, { useState } from 'react';
import { Section, Room, Student } from '../types';
import { curriculumData } from '../data/curriculumData';
import { EditIcon, ArchiveIcon } from '../components/icons';
import AddSectionModal from '../components/AddSectionModal';
import AddRoomModal from '../components/AddRoomModal';
import EditSectionModal from '../components/EditSectionModal';
import EditRoomModal from '../components/EditRoomModal';
import ConfirmationModal from '../components/ConfirmationModal';


interface SchedulingManagementProps {
    sections: Section[];
    rooms: Room[];
    students: Student[];
    onAddSection: (newSection: Omit<Section, 'id'>) => void;
    onUpdateSection: (updatedSection: Section) => void;
    onArchiveSection: (sectionId: string) => void;
    onAddRoom: (newRoom: Omit<Room, 'id'>) => void;
    onUpdateRoom: (updatedRoom: Room) => void;
    onArchiveRoom: (roomId: string) => void;
}

const getCourseCode = (courseId: string) => {
    return curriculumData.find(c => c.courseId === courseId)?.courseCode || courseId;
}

const SchedulingManagement: React.FC<SchedulingManagementProps> = ({ 
    sections, rooms, students,
    onAddSection, onUpdateSection, onArchiveSection,
    onAddRoom, onUpdateRoom, onArchiveRoom
}) => {
    const [activeTab, setActiveTab] = useState<'sections' | 'rooms'>('sections');
    const [isAddSectionModalOpen, setAddSectionModalOpen] = useState(false);
    const [isAddRoomModalOpen, setAddRoomModalOpen] = useState(false);
    const [sectionToEdit, setSectionToEdit] = useState<Section | null>(null);
    const [roomToEdit, setRoomToEdit] = useState<Room | null>(null);
    const [confirmModalState, setConfirmModalState] = useState<{
        isOpen: boolean;
        title: string;
        message: string;
        onConfirm: () => void;
        confirmText?: string;
        variant?: 'danger' | 'warning';
    }>({
        isOpen: false,
        title: '',
        message: '',
        onConfirm: () => {},
    });

    const closeConfirmModal = () => {
        setConfirmModalState({ isOpen: false, title: '', message: '', onConfirm: () => {} });
    }

    const handleArchiveSectionClick = (section: Section) => {
        setConfirmModalState({
            isOpen: true,
            title: `Archive Section "${section.name}"?`,
            message: 'Are you sure you want to archive this section? It will be hidden from all scheduling views but can be restored later.',
            onConfirm: () => {
                onArchiveSection(section.id);
                closeConfirmModal();
            },
            confirmText: 'Archive',
            variant: 'warning',
        });
    }

    const handleArchiveRoomClick = (room: Room) => {
        const isRoomInUse = sections.some(s => s.roomId === room.id);
        let message = 'Are you sure you want to archive this room? It will be hidden from view but can be restored later.';
        if (isRoomInUse) {
            message = `This room is currently assigned to one or more sections. Archiving it will not remove it from existing schedules, but it will be unavailable for new ones. ${message}`;
        }
    
        setConfirmModalState({
            isOpen: true,
            title: `Archive Room "${room.name}"?`,
            message: message,
            onConfirm: () => {
                onArchiveRoom(room.id);
                closeConfirmModal();
            },
            confirmText: 'Archive',
            variant: 'warning',
        });
    }
    
    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">Scheduling Resources</h1>
            <p className="text-gray-600 mb-6">Manage all available sections and rooms for scheduling.</p>

            <div className="bg-white rounded-xl shadow-lg">
                <div className="border-b border-gray-200 px-6 flex justify-between items-center">
                    <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                        <button
                            onClick={() => setActiveTab('sections')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm focus:outline-none ${
                                activeTab === 'sections'
                                ? 'border-yellow-500 text-blue-800'
                                : 'border-transparent text-gray-500 hover:text-blue-700 hover:border-gray-300'
                            }`}
                        >
                            Manage Sections
                        </button>
                        <button
                            onClick={() => setActiveTab('rooms')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm focus:outline-none ${
                                activeTab === 'rooms'
                                ? 'border-yellow-500 text-blue-800'
                                : 'border-transparent text-gray-500 hover:text-blue-700 hover:border-gray-300'
                            }`}
                        >
                            Manage Rooms
                        </button>
                    </nav>
                     {activeTab === 'sections' && (
                        <button onClick={() => setAddSectionModalOpen(true)} className="px-4 py-2 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-sm text-sm">
                            + Add Section
                        </button>
                    )}
                    {activeTab === 'rooms' && (
                        <button onClick={() => setAddRoomModalOpen(true)} className="px-4 py-2 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-sm text-sm">
                            + Add Room
                        </button>
                    )}
                </div>

                <div className="p-6">
                    {activeTab === 'sections' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-700">
                                <thead className="text-xs text-gray-800 uppercase bg-gray-100 rounded-t-lg">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 font-bold">Section Name</th>
                                        <th scope="col" className="px-6 py-3 font-bold">Course / Program</th>
                                        <th scope="col" className="px-6 py-3 font-bold text-center">Year Level</th>
                                        <th scope="col" className="px-6 py-3 font-bold">Assigned Room</th>
                                        <th scope="col" className="px-6 py-3 font-bold text-center">Students</th>
                                        <th scope="col" className="px-6 py-3 font-bold text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sections.map((section) => {
                                        const studentCount = students.filter(s => s.sectionId === section.id).length;
                                        const capacity = section.capacity;
                                        const load = capacity > 0 ? studentCount / capacity : 0;
                                        const loadColor = load >= 1 ? 'bg-red-100 text-red-800' : load > 0.8 ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800';
                                        const assignedRoom = rooms.find(r => r.id === section.roomId);
                                        const isOverCapacity = assignedRoom && capacity > assignedRoom.capacity;

                                        return (
                                          <tr key={section.id} className="bg-white border-b hover:bg-blue-50 transition-colors">
                                              <td className="px-6 py-4 font-semibold text-gray-900">{section.name}</td>
                                              <td className="px-6 py-4 text-gray-800">{getCourseCode(section.courseId)}</td>
                                              <td className="px-6 py-4 text-center text-gray-800">{section.yearLevel}</td>
                                              <td className="px-6 py-4">
                                                {assignedRoom ? (
                                                    <div>
                                                        <span className="font-semibold text-gray-800">{assignedRoom.name}</span>
                                                        <span className="text-xs text-gray-500 ml-2">(Cap: {assignedRoom.capacity})</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-gray-400 italic">Unassigned</span>
                                                )}
                                              </td>
                                              <td className="px-6 py-4 text-center">
                                                  <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${loadColor}`}>
                                                      {studentCount} / {capacity}
                                                  </span>
                                                  {isOverCapacity && (
                                                    <div className="text-xs text-red-600 mt-1 font-semibold" title={`Section capacity (${capacity}) exceeds room capacity (${assignedRoom.capacity})`}>
                                                        Room Overcapacity!
                                                    </div>
                                                  )}
                                              </td>
                                              <td className="px-6 py-4 text-center">
                                                  <div className="flex justify-center items-center space-x-2">
                                                      <button onClick={() => setSectionToEdit(section)} className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-green-600 transition-colors" title="Edit Section">
                                                          <EditIcon className="w-5 h-5" />
                                                      </button>
                                                      <button onClick={() => handleArchiveSectionClick(section)} className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-yellow-600 transition-colors" title="Archive Section">
                                                          <ArchiveIcon className="w-5 h-5" />
                                                      </button>
                                                  </div>
                                              </td>
                                          </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                    {activeTab === 'rooms' && (
                         <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-700">
                                <thead className="text-xs text-gray-800 uppercase bg-gray-100 rounded-t-lg">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 font-bold">Room Name</th>
                                        <th scope="col" className="px-6 py-3 font-bold">Type</th>
                                        <th scope="col" className="px-6 py-3 font-bold text-center">Capacity</th>
                                        <th scope="col" className="px-6 py-3 font-bold">Assigned To</th>
                                        <th scope="col" className="px-6 py-3 font-bold text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rooms.map((room) => {
                                        const assignedSection = sections.find(s => s.roomId === room.id);
                                        return (
                                            <tr key={room.id} className="bg-white border-b hover:bg-blue-50 transition-colors">
                                                <td className="px-6 py-4 font-semibold text-gray-900">{room.name}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${room.type === 'Laboratory' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'}`}>{room.type}</span>
                                                </td>
                                                <td className="px-6 py-4 text-center font-semibold text-gray-800">{room.capacity}</td>
                                                <td className="px-6 py-4">{assignedSection ? <span className="font-semibold text-blue-800">{assignedSection.name}</span> : <span className="text-gray-400 italic">None</span>}</td>
                                                <td className="px-6 py-4 text-center">
                                                    <div className="flex justify-center items-center space-x-2">
                                                        <button onClick={() => setRoomToEdit(room)} className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-green-600 transition-colors" title="Edit Room">
                                                            <EditIcon className="w-5 h-5" />
                                                        </button>
                                                        <button onClick={() => handleArchiveRoomClick(room)} className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-yellow-600 transition-colors" title="Archive Room">
                                                            <ArchiveIcon className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
            
            {isAddSectionModalOpen && (
                <AddSectionModal 
                    isOpen={isAddSectionModalOpen} 
                    onClose={() => setAddSectionModalOpen(false)} 
                    onSave={onAddSection}
                    rooms={rooms}
                />
            )}
             {isAddRoomModalOpen && (
                <AddRoomModal 
                    isOpen={isAddRoomModalOpen} 
                    onClose={() => setAddRoomModalOpen(false)} 
                    onSave={onAddRoom}
                />
            )}
            {sectionToEdit && (
                <EditSectionModal
                    isOpen={!!sectionToEdit}
                    onClose={() => setSectionToEdit(null)}
                    onSave={onUpdateSection}
                    section={sectionToEdit}
                    rooms={rooms}
                />
            )}
            {roomToEdit && (
                <EditRoomModal
                    isOpen={!!roomToEdit}
                    onClose={() => setRoomToEdit(null)}
                    onSave={onUpdateRoom}
                    room={roomToEdit}
                />
            )}
            <ConfirmationModal
                isOpen={confirmModalState.isOpen}
                onClose={closeConfirmModal}
                onConfirm={confirmModalState.onConfirm}
                title={confirmModalState.title}
                message={confirmModalState.message}
                confirmText={confirmModalState.confirmText}
                variant={confirmModalState.variant}
            />
        </div>
    );
};
export default SchedulingManagement;
