import React from 'react';

const AlertError = ({ message, onClose }) => {
    if (!message) return null;

    return (
        <div className="fixed top-5 right-5 z-50 animate-bounce-in">
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded shadow-lg flex items-start gap-3 max-w-sm">
                <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div className="flex-1">
                    <p className="font-bold text-sm">Error</p>
                    <p className="text-sm mt-1">{message}</p>
                </div>
                {onClose && (
                    <button onClick={onClose} className="text-red-500 hover:text-red-700">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
};

export default AlertError;
