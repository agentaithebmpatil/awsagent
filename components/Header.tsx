
import React from 'react';

const CloudIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
);

const TerminalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
    </svg>
);

const Header: React.FC = () => {
    return (
        <header className="flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700 shadow-lg">
            <div className="flex items-center space-x-4">
                <CloudIcon />
                <h1 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-teal-400">
                    AI Cloud & DevOps Learning Assistant
                </h1>
                 <TerminalIcon />
            </div>
        </header>
    );
};

export default Header;
