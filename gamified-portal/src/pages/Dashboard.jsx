import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import { Zap, Star, Target, Clock, Activity, CheckCircle } from 'lucide-react';

const Dashboard = () => {
    const { currentUser, tasks, projects } = useApp();

    // Filter data based on role
    const myTasks = tasks.filter(t => t.assignedTo === currentUser.id);
    const pendingTasks = myTasks.filter(t => t.status !== 'Done').length;
    const completedTasks = myTasks.filter(t => t.status === 'Done').length;

    // Role specific content
    const isManager = ['owner', 'project_manager'].includes(currentUser.role);

    const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
    const [newProject, setNewProject] = useState({ name: '', deadline: '', progress: 0 });

    const handleAddProject = (e) => {
        e.preventDefault();
        // In a real app, this would update context. For now we just close it to simulate.
        setIsProjectModalOpen(false);
        alert("Project Created! (Simulation)");
    };

    return (
        <div className="space-y-8">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Welcome back, {currentUser.name}!</h1>
                    <p className="text-slate-500">Here's what's happening in your workspace today.</p>
                </div>
                {isManager && (
                    <button
                        onClick={() => setIsProjectModalOpen(true)}
                        className="px-4 py-2 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors"
                    >
                        + New Project
                    </button>
                )}
            </header>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {isManager ? (
                    <>
                        <StatCard title="Active Projects" value={projects.length} icon={Target} color="blue" />
                        <StatCard title="Total Tasks" value={tasks.length} icon={CheckCircle} color="purple" />
                        <StatCard title="Team Velocity" value="87%" icon={Activity} color="green" trend="+12%" />
                        <StatCard title="Pending Reviews" value="5" icon={Clock} color="orange" />
                    </>
                ) : (
                    <>
                        <StatCard title="Total Points" value={currentUser.points} icon={Zap} color="yellow" trend="+50 this week" />
                        <StatCard title="Current Streak" value={`${currentUser.streak || 0} Days`} icon={Activity} color="blue" />
                        <StatCard title="Pending Tasks" value={pendingTasks} icon={Clock} color="orange" />
                        <StatCard title="Badges Earned" value={currentUser.badges.length} icon={Star} color="purple" />
                    </>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                        <h2 className="text-lg font-bold text-slate-900 mb-4">
                            {isManager ? 'Project Overview' : 'My Active Tasks'}
                        </h2>

                        {isManager ? (
                            <div className="space-y-4">
                                {projects.map(project => (
                                    <div key={project.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                                        <div className="flex justify-between items-center mb-2">
                                            <h3 className="font-semibold text-slate-900">{project.name}</h3>
                                            <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                                                {project.status}
                                            </span>
                                        </div>
                                        <div className="w-full bg-slate-200 rounded-full h-2 mb-2">
                                            <div
                                                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                                                style={{ width: `${project.progress}%` }}
                                            ></div>
                                        </div>
                                        <div className="flex justify-between text-xs text-slate-500">
                                            <span>Progress</span>
                                            <span>{project.progress}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {myTasks.filter(t => t.status !== 'Done').length === 0 ? (
                                    <p className="text-slate-500 text-center py-8">No active tasks. Great job!</p>
                                ) : (
                                    myTasks.filter(t => t.status !== 'Done').map(task => (
                                        <div key={task.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-colors group">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-2 h-2 rounded-full ${task.type === 'coding' ? 'bg-blue-500' : task.type === 'design' ? 'bg-purple-500' : 'bg-orange-500'}`}></div>
                                                <div>
                                                    <h4 className="font-medium text-slate-900 group-hover:text-blue-700 transition-colors">{task.title}</h4>
                                                    <p className="text-xs text-slate-500 capitalize">{task.type} • {task.points} pts</p>
                                                </div>
                                            </div>
                                            <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-lg">
                                                {task.status}
                                            </span>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar Area (Gamification/Notifications) */}
                <div className="space-y-6">
                    {!isManager && (
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                            <h2 className="text-lg font-bold text-slate-900 mb-4">My Badges</h2>
                            <div className="flex flex-wrap gap-2">
                                {currentUser.badges.length > 0 ? (
                                    currentUser.badges.map((badge, idx) => (
                                        <Badge key={idx} name={badge} type="purple" />
                                    ))
                                ) : (
                                    <p className="text-sm text-slate-500">Complete tasks to earn badges!</p>
                                )}
                            </div>
                        </div>
                    )}

                    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-200">
                        <h2 className="text-lg font-bold mb-2">Weekly Hackathon</h2>
                        <p className="text-blue-100 text-sm mb-4">
                            Join the "Speed Code" challenge this Friday! Top 3 winners get 500 XP.
                        </p>
                        <button className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors backdrop-blur-sm">
                            Register Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Project Modal */}
            {isProjectModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-2xl w-96 shadow-2xl">
                        <h2 className="text-xl font-bold mb-4">Create New Project</h2>
                        <form onSubmit={handleAddProject} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Project Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Deadline</label>
                                <input
                                    type="date"
                                    required
                                    className="w-full p-2 border border-slate-200 rounded-lg outline-none"
                                />
                            </div>
                            <div className="flex gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsProjectModalOpen(false)}
                                    className="flex-1 py-2 text-slate-600 hover:bg-slate-50 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
                                >
                                    Create
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
