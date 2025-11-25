import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Calendar, CheckCircle, Clock, MoreVertical } from 'lucide-react';

const Projects = () => {
    const { projects } = useApp();
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
                    <p className="text-slate-500">Manage your ongoing projects and deadlines.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" />
                    New Project
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map(project => (
                    <div key={project.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-lg">
                                {project.name.charAt(0)}
                            </div>
                            <button className="text-slate-400 hover:text-slate-600">
                                <MoreVertical className="w-5 h-5" />
                            </button>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 mb-2">{project.name}</h3>

                        <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                            <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{project.deadline}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <span className={`w-2 h-2 rounded-full ${project.status === 'In Progress' ? 'bg-blue-500' : 'bg-orange-500'}`}></span>
                                <span>{project.status}</span>
                            </div>
                        </div>

                        <div className="mb-4">
                            <div className="flex justify-between text-xs font-bold text-slate-500 mb-1">
                                <span>Progress</span>
                                <span>{project.progress}%</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                                    style={{ width: `${project.progress}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map((_, i) => (
                                    <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">
                                        U{i + 1}
                                    </div>
                                ))}
                            </div>
                            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Project Modal (Placeholder) */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-2xl w-96 shadow-2xl">
                        <h2 className="text-xl font-bold mb-4">Create New Project</h2>
                        <p className="text-slate-500 mb-6">This is a simulation. In a real app, you would create a project here.</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="flex-1 py-2 text-slate-600 hover:bg-slate-50 rounded-lg"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="flex-1 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
                            >
                                Create
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Projects;
