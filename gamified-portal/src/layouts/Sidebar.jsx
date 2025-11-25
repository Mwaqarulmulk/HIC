import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
    LayoutDashboard,
    CheckSquare,
    Trophy,
    MessageSquare,
    LogOut,
    Layers,
    Settings
} from 'lucide-react';
import { clsx } from 'clsx';

const NavItem = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) => clsx(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
            isActive
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        )}
    >
        <Icon className="w-5 h-5" />
        <span className="font-medium">{label}</span>
    </NavLink>
);

const Sidebar = ({ isOpen, onClose }) => {
    const { currentUser, logout } = useApp();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!currentUser) return null;

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={clsx(
                    "fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
            />

            {/* Sidebar */}
            <aside className={clsx(
                "fixed top-0 left-0 h-screen w-64 bg-white border-r border-slate-100 z-40 transition-transform duration-300 lg:translate-x-0",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="p-6 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
                                G
                            </div>
                            <h1 className="font-bold text-slate-800 text-lg tracking-tight">GamePortal</h1>
                        </div>
                        <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-slate-600">
                            <LogOut className="w-5 h-5 rotate-180" />
                        </button>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl mb-6 border border-slate-100">
                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                            {currentUser.avatar}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-slate-900 truncate">{currentUser.name}</p>
                            <p className="text-xs text-slate-500 capitalize truncate">{currentUser.role.replace('_', ' ')}</p>
                        </div>
                    </div>

                    <nav className="space-y-2 flex-1">
                        <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
                        <NavItem to="/tasks" icon={CheckSquare} label="Tasks" />
                        <NavItem to="/leaderboard" icon={Trophy} label="Leaderboard" />
                        <NavItem to="/collaboration" icon={MessageSquare} label="Collaboration" />
                        {['owner', 'project_manager'].includes(currentUser.role) && (
                            <NavItem to="/projects" icon={Layers} label="Projects" />
                        )}
                    </nav>

                    <div className="mt-auto pt-6 border-t border-slate-100">
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                            <LogOut className="w-5 h-5" />
                            <span className="font-medium">Logout</span>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
