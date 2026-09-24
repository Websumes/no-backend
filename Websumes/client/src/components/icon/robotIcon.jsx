import React from 'react';

export const RobotIcon = ({ size = 40, className = "" }) => {
    return (
        <div
            className={`rounded-full bg-gradient-to-br from-indigo-500 to-blue-400 flex items-center justify-center shadow-lg border-2 border-white ${className}`}
            style={{ width: size, height: size }}
        >
            <svg
                width={size * 1.2}
                height={size * 1.2}
                viewBox="0 0 32 32"
                fill="none"
                style={{ display: "block" }}
            >
                <rect x="4" y="8" width="24" height="16" rx="8" fill="#fff" stroke="#6366f1" strokeWidth="2" />
                <circle cx="12" cy="16" r="2.5" fill="#6366f1" />
                <circle cx="20" cy="16" r="2.5" fill="#6366f1" />
                <rect x="13" y="21" width="6" height="2.5" rx="1.2" fill="#6366f1" />
                <rect x="14" y="5" width="4" height="5" rx="2" fill="#6366f1" />
            </svg>
        </div>
    );
}
