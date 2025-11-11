import React, { useState } from 'react';
import { STILogo } from '../components/icons';
import { signInUser } from '../firebase/authService';

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

interface WelcomeProps {
    onLoginSuccess: () => void;
    onGoToLandingPage: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onLoginSuccess, onGoToLandingPage }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await signInUser(email, password);
            // onAuthStateChanged in App.tsx will handle the rest
            onLoginSuccess();
        } catch (error: any) {
            console.error(error);
            if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
                setError('Invalid email or password.');
            } else {
                setError('An unexpected error occurred. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4 font-sans">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-6">
                <div className="text-center space-y-4">
                    <STILogo className="w-20 h-20 mx-auto" />
                    <h1 className="text-3xl font-bold text-blue-900">STI Enrollment System</h1>
                    <p className="text-gray-600">Please sign in to continue</p>
                </div>
                
                <form className="space-y-4" onSubmit={handleLogin}>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><UserIcon /></span>
                      <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 pl-10 text-gray-900 bg-gray-100 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Email" required />
                    </div>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><LockIcon /></span>
                      <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 pl-10 text-gray-900 bg-gray-100 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Password" required />
                    </div>
                    {error && <p className="text-sm text-red-600 text-center font-medium">{error}</p>}
                    <div>
                      <button type="submit" disabled={isLoading} className="w-full py-3 font-bold text-blue-900 bg-yellow-400 rounded-full hover:bg-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-md disabled:bg-yellow-200 disabled:cursor-not-allowed">
                        {isLoading ? 'Signing In...' : 'Sign In'}
                      </button>
                    </div>
                </form>

                <div className="text-center">
                    <button onClick={onGoToLandingPage} className="text-sm font-medium text-blue-700 hover:underline">
                        ← Back to Website Homepage
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Welcome;
