import React, { useState } from 'react';
import { facultyData } from '../data/facultyData';
import { ClassSchedule, Section, Room } from '../types';
import { ChevronDownIcon } from '../components/icons';
import FacultyWorkScheduleModal from '../components/FacultyWorkScheduleModal';
import FacultyClassListModal from '../components/FacultyClassListModal';
import FacultyExamScheduleModal from '../components/FacultyExamScheduleModal';


interface FacultyDetailViewProps {
    instructorName: string;
    schoolYear: string;
    semester: string;
    schedules: ClassSchedule[];
    sections: Section[];
    rooms: Room[];
    onBack: () => void;
}

const DetailField: React.FC<{ label: string, value: string | number }> = ({ label, value }) => (
    <div>
        <label className="block text-sm font-medium text-gray-500">{label}</label>
        <div className="mt-1 p-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm text-sm text-gray-800 h-9 flex items-center">{value || 'N/A'}</div>
    </div>
);

const RadioField: React.FC<{ label: string, options: string[], selected: string }> = ({ label, options, selected }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <div className="mt-2 flex items-center space-x-6">
            {options.map(option => (
                <div key={option} className="flex items-center">
                    <input 
                        type="radio" 
                        name={label.toLowerCase().replace(' ', '')} 
                        value={option}
                        checked={selected === option}
                        readOnly
                        className="h-4 w-4 text-blue-600 border-gray-300"
                    />
                    <label className="ml-2 block text-sm text-gray-900">{option}</label>
                </div>
            ))}
        </div>
    </div>
);


const FacultyDetailView: React.FC<FacultyDetailViewProps> = ({ instructorName, schoolYear, semester, schedules, sections, rooms, onBack }) => {
    const details = facultyData[instructorName] || {};
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    const [isWorkScheduleModalOpen, setWorkScheduleModalOpen] = useState(false);
    const [isClassListModalOpen, setClassListModalOpen] = useState(false);
    const [isExamScheduleModalOpen, setExamScheduleModalOpen] = useState(false);
    
    const nameParts = instructorName.split('. ');
    const fullName = nameParts.length > 1 ? nameParts[1] : nameParts[0];
    
    const openModal = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
        setIsMenuOpen(false);
        setter(true);
    };

    return (
        <div className="p-6">
             <div className="flex justify-between items-center mb-4">
                <button onClick={onBack} className="text-blue-600 hover:underline">&larr; Back to Faculty List</button>
                <div className="relative inline-block text-left">
                    <div>
                        <button type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500" id="menu-button" aria-expanded="true" aria-haspopup="true">
                            Menu
                            <ChevronDownIcon className="-mr-1 ml-2 h-5 w-5" />
                        </button>
                    </div>
                    {isMenuOpen && (
                        <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none" role="menu" aria-orientation="vertical" aria-labelledby="menu-button">
                            <div className="py-1" role="none">
                                <a href="#" onClick={(e) => { e.preventDefault(); openModal(setWorkScheduleModalOpen); }} className="text-gray-700 block px-4 py-2 text-sm" role="menuitem">Faculty Work Schedule</a>
                                <a href="#" onClick={(e) => { e.preventDefault(); openModal(setClassListModalOpen); }} className="text-gray-700 block px-4 py-2 text-sm" role="menuitem">Class Schedule</a>
                                <a href="#" onClick={(e) => { e.preventDefault(); openModal(setExamScheduleModalOpen); }} className="text-gray-700 block px-4 py-2 text-sm" role="menuitem">Examination Schedule</a>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-bold text-blue-900 border-b pb-4 mb-6">PERSONAL DATA</h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {/* Image Placeholder */}
                    <div className="md:col-span-1 flex flex-col items-center justify-center bg-gray-50 border-2 border-dashed rounded-lg p-4">
                         <div className="w-32 h-40 bg-gray-200 flex items-center justify-center text-gray-400 mb-4">
                            Image Preview
                         </div>
                         <p className="text-sm text-gray-600">Attach Image</p>
                    </div>

                    {/* Name Details */}
                    <div className="md:col-span-3 grid grid-cols-2 gap-4">
                        <DetailField label="Last Name:" value={fullName.split(' ').pop() || ''} />
                        <DetailField label="First Name:" value={fullName.split(' ')[0] || ''} />
                        <DetailField label="Middle Name (optional):" value={fullName.split(' ').slice(1, -1).join(' ')} />
                        <DetailField label="Sex:" value={"N/A"} />
                        <div className="col-span-2">
                           <DetailField label="Email:" value={details.email} />
                        </div>
                    </div>
                </div>

                <div className="mt-6 border rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                     <DetailField label="Present Address:" value={details.address} />
                     <DetailField label="Provincial Address:" value={"N/A"} />
                     <DetailField label="Mobile No:" value={details.mobile} />
                     <DetailField label="Alternative Number:" value={"N/A"} />
                </div>
                 <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border rounded-lg p-4 space-y-4">
                        <DetailField label="Date of Birth:" value={details.dob} />
                        <DetailField label="Age:" value={details.age} />
                        <DetailField label="Place of Birth:" value={details.placeOfBirth} />
                    </div>
                     <div className="border rounded-lg p-4">
                        <RadioField label="Civil Status" options={['Single', 'Married', 'Head of the Family', 'Widow/er']} selected={details.civilStatus} />
                    </div>
                 </div>

                 <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border rounded-lg p-4 grid grid-cols-2 gap-4">
                        <DetailField label="Nationality:" value={details.nationality} />
                        <DetailField label="Religion:" value={details.religion} />
                        <DetailField label="Height:" value={details.height} />
                        <DetailField label="Weight:" value={details.weight} />
                    </div>
                    <div className="border rounded-lg p-4 grid grid-cols-2 gap-4">
                        <DetailField label="Name of Spouse (if married):" value={details.spouse} />
                        <DetailField label="Occupation:" value={details.occupation} />
                    </div>
                 </div>
                 <div className="mt-6 border rounded-lg p-4 grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-2 grid grid-cols-2 gap-4">
                        <DetailField label="Mother's Maiden Name" value={details.mother} />
                        <DetailField label="Mother's Occupation" value={details.motherOccupation} />
                         <DetailField label="Father's Name" value={details.father} />
                        <DetailField label="Father's Occupation" value={details.fatherOccupation} />
                    </div>
                    <div className="md:col-span-2 grid grid-cols-2 gap-4">
                        <DetailField label="Dependents" value={details.dependents} />
                        <DetailField label="PhilHealth No." value={details.philhealth} />
                        <div className="col-span-2">
                           <DetailField label="Blood Type" value={details.bloodType} />
                        </div>
                    </div>
                 </div>

            </div>
            
            {/* Modals */}
             <FacultyWorkScheduleModal 
                isOpen={isWorkScheduleModalOpen}
                onClose={() => setWorkScheduleModalOpen(false)}
                instructorName={instructorName}
                schoolYear={schoolYear}
                semester={semester}
                schedules={schedules}
                sections={sections}
                rooms={rooms}
            />
            <FacultyClassListModal
                isOpen={isClassListModalOpen}
                onClose={() => setClassListModalOpen(false)}
                instructorName={instructorName}
                schoolYear={schoolYear}
                semester={semester}
                schedules={schedules}
                sections={sections}
                rooms={rooms}
            />
             <FacultyExamScheduleModal
                isOpen={isExamScheduleModalOpen}
                onClose={() => setExamScheduleModalOpen(false)}
                instructorName={instructorName}
                schoolYear={schoolYear}
                semester={semester}
                schedules={schedules}
                sections={sections}
            />
        </div>
    );
};

export default FacultyDetailView;
