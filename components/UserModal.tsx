import React, { useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { UserAddIcon } from './icons';

interface UserModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (user: Omit<User, 'id'> | User) => void;
    userToEdit: User | null;
    existingUsers: User[];
}

const UserModal: React.FC<UserModalProps> = ({ isOpen, onClose, onSave, userToEdit, existingUsers }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState<UserRole>(UserRole.AdminAssistant);
    const [isActive, setIsActive] = useState(true);
    const [error, setError] = useState('');

    const isEditMode = !!userToEdit;

    useEffect(() => {
        if (isOpen) {
            if (userToEdit) {
                setEmail(userToEdit.email);
                setRole(userToEdit.role);
                setIsActive(userToEdit.isActive);
                setPassword(''); // Reset password fields in edit mode
                setConfirmPassword('');
            } else {
                // Reset for add mode
                setEmail('');
                setPassword('');
                setConfirmPassword('');
                setRole(UserRole.AdminAssistant);
                setIsActive(true);
            }
            setError('');
        }
    }, [isOpen, userToEdit]);

    if (!isOpen) return null;
    
    const handleSave = () => {
        setError('');
        if (!email.trim() || !email.includes('@')) {
            setError('A valid email is required.');
            return;
        }

        if (!isEditMode) { // Validations for adding a new user
            if (existingUsers.some(u => u.email.toLowerCase() === email.trim().toLowerCase())) {
                setError('Email already exists.');
                return;
            }
            if (!password) {
                setError('Password is required for new users.');
                return;
            }
            if (password !== confirmPassword) {
                setError('Passwords do not match.');
                return;
            }
        }
        
        if (isEditMode && userToEdit) { // Editing existing user
             if (existingUsers.some(u => u.id !== userToEdit.id && u.email.toLowerCase() === email.trim().toLowerCase())) {
                setError('Email already exists.');
                return;
            }
            onSave({ ...userToEdit, email: email.trim(), role, isActive });
        } else { // Adding new user
            onSave({ email: email.trim(), password, role, isActive });
        }
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-blue-100 p-3 rounded-full">
                           <UserAddIcon className="w-6 h-6 text-blue-800" />
                        </div>
                        <h2 className="text-2xl font-bold text-blue-900">
                           {isEditMode ? 'Edit User' : 'Add New User'}
                        </h2>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full p-2 border rounded-md" />
                        </div>
                        {!isEditMode && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Password</label>
                                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full p-2 border rounded-md" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
                                    <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="mt-1 w-full p-2 border rounded-md" />
                                </div>
                            </>
                        )}
                        <div>
                           <label className="block text-sm font-medium text-gray-700">Role</label>
                           <select value={role} onChange={e => setRole(e.target.value as UserRole)} className="mt-1 w-full p-2 border rounded-md bg-white">
                               {Object.values(UserRole).map(r => <option key={r} value={r}>{r}</option>)}
                           </select>
                        </div>
                        <div>
                           <label className="block text-sm font-medium text-gray-700">Status</label>
                           <select value={isActive ? 'true' : 'false'} onChange={e => setIsActive(e.target.value === 'true')} className="mt-1 w-full p-2 border rounded-md bg-white">
                               <option value="true">Active</option>
                               <option value="false">Archived</option>
                           </select>
                        </div>
                        {error && <p className="text-red-600 text-sm text-center">{error}</p>}
                    </div>
                </div>
                 <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3 rounded-b-lg">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                    <button onClick={handleSave} className="px-4 py-2 bg-blue-800 text-white font-bold rounded-md hover:bg-blue-900">Save</button>
                </div>
            </div>
        </div>
    );
};

export default UserModal;
