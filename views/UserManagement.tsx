import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { EditIcon, UserAddIcon } from '../components/icons';
import UserModal from '../components/UserModal';

interface UserManagementProps {
    users: User[];
    onAddUser: (newUser: Omit<User, 'id'>) => void;
    onUpdateUser: (updatedUser: User) => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ users, onAddUser, onUpdateUser }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [userToEdit, setUserToEdit] = useState<User | null>(null);

    const handleAddClick = () => {
        setUserToEdit(null);
        setIsModalOpen(true);
    };

    const handleEditClick = (user: User) => {
        setUserToEdit(user);
        setIsModalOpen(true);
    };
    
    const handleSaveUser = (user: Omit<User, 'id'> | User) => {
        if ('id' in user) {
            onUpdateUser(user);
        } else {
            onAddUser(user);
        }
    };

    return (
        <div className="p-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex justify-between items-center mb-6 border-b pb-4">
                    <div>
                        <h2 className="text-2xl font-bold text-blue-900">User Management</h2>
                        <p className="text-sm text-gray-500 mt-1">Add, edit, or archive system administrators.</p>
                    </div>
                    <button onClick={handleAddClick} className="flex items-center gap-2 px-4 py-2 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-sm">
                        <UserAddIcon className="w-5 h-5" />
                        Add New User
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                            <tr>
                                <th className="px-6 py-3 font-bold tracking-wider">Email</th>
                                <th className="px-6 py-3 font-bold tracking-wider">Role</th>
                                <th className="px-6 py-3 font-bold tracking-wider text-center">Status</th>
                                <th className="px-6 py-3 font-bold tracking-wider text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {users.map(user => (
                                <tr key={user.id} className="hover:bg-blue-50">
                                    <td className="px-6 py-4 font-semibold text-gray-900">{user.email}</td>
                                    <td className="px-6 py-4 text-gray-700">{user.role}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {user.isActive ? 'Active' : 'Archived'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <button onClick={() => handleEditClick(user)} className="p-2 text-gray-500 rounded-lg hover:bg-gray-200 hover:text-green-600 transition" title="Edit User">
                                            <EditIcon className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <UserModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveUser}
                userToEdit={userToEdit}
                existingUsers={users}
            />
        </div>
    );
};

export default UserManagement;
