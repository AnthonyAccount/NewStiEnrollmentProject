
import React from 'react';

interface HeaderProps {
    title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
    return (
        <header className="bg-white shadow-md p-4 sticky top-0 z-10">
            <h1 className="text-2xl font-bold text-blue-900">{title}</h1>
        </header>
    );
};

export default Header;
