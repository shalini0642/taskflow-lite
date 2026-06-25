import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'bg-indigo-700 text-white' : 'text-gray-300 hover:text-white';
    };

    const menuItems = [
        { path: '/', label: '📊 Dashboard', icon: '📊' },
        { path: '/projects', label: '📁 Projects', icon: '📁' },
        { path: '/my-tasks', label: '✅ My Tasks', icon: '✅' },
    ];

    return (
        <div className="bg-gray-900 text-white w-64 min-h-screen p-6 shadow-xl fixed left-0 top-0 pt-20">
            <nav className="space-y-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`
                            block px-4 py-3 rounded-lg font-medium transition duration-200
                            ${isActive(item.path)}
                            hover:bg-indigo-700 hover:bg-opacity-20
                        `}
                    >
                        <span className="mr-2">{item.icon}</span>
                        {item.label}
                    </Link>
                ))}
            </nav>

            {/* Footer */}
            <div className="absolute bottom-6 left-6 right-6">
                <div className="border-t border-gray-700 pt-4">
                    <p className="text-gray-400 text-xs text-center">
                        © 2026 TaskFlow Lite
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;