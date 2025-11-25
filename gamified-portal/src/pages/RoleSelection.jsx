import React from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { User, Code, PenTool, ClipboardCheck, Briefcase, ShieldCheck } from 'lucide-react';

const RoleCard = ({ role, icon: Icon, label, description, onClick }) => (
    <button
        onClick={() => onClick(role)}
        className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-1 group"
    >
        <div className="p-4 rounded-full bg-slate-50 group-hover:bg-blue-50 transition-colors mb-4">
            <Icon className="w-8 h-8 text-slate-600 group-hover:text-blue-600 transition-colors" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">{label}</h3>
        <p className="text-sm text-slate-500 text-center">{description}</p>
    </button>
);

const RoleSelection = () => {
    const { login } = useApp();
    const navigate = useNavigate();

    const handleLogin = (role) => {
        login(role);
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
                    Gamified Software House
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Select your role to enter the portal. Experience the workflow of a modern software team in a gamified environment.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl w-full">
                <RoleCard
                    role="owner"
                    icon={ShieldCheck}
                    label="Owner"
                    description="Define goals, approve projects, and monitor progress."
                    onClick={handleLogin}
                />
                <RoleCard
                    role="project_manager"
                    icon={Briefcase}
                    label="Project Manager"
                    description="Plan projects, assign tasks, and track deadlines."
                    onClick={handleLogin}
                />
                <RoleCard
                    role="developer"
                    icon={Code}
                    label="Developer"
                    description="Build features, fix bugs, and earn coding points."
                    onClick={handleLogin}
                />
                <RoleCard
                    role="designer"
                    icon={PenTool}
                    label="Designer"
                    description="Create UI/UX designs and earn creativity badges."
                    onClick={handleLogin}
                />
                <RoleCard
                    role="tester"
                    icon={ClipboardCheck}
                    label="Tester"
                    description="Review tasks, report bugs, and ensure quality."
                    onClick={handleLogin}
                />
            </div>
        </div>
    );
};

export default RoleSelection;
