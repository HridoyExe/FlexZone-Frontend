import React from 'react';

const AlertSuccess = ({ message, onClose }) => {
    if (!message) return null;

    return (
        <div className="fixed top-5 right-5 z-50 animate-bounce-in">
            <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded shadow-lg flex items-start gap-3 max-w-sm">
                <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <div className="flex-1">
                    <p className="font-bold text-sm">Success</p>
                    <p className="text-sm mt-1">{message}</p>
                </div>
                {onClose && (
                    <button onClick={onClose} className="text-green-500 hover:text-green-700">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
};

export default AlertSuccess;
