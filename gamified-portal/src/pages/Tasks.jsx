import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { clsx } from 'clsx';

const TaskCard = ({ task, onStatusChange }) => {
    return (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-grab active:cursor-grabbing">
            <div className="flex justify-between items-start mb-2">
                <span className={clsx(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide",
                    task.type === 'coding' ? "bg-blue-50 text-blue-600" :
                        task.type === 'design' ? "bg-purple-50 text-purple-600" :
                            "bg-orange-50 text-orange-600"
                )}>
                    {task.type}
                </span>
                <span className="text-xs font-bold text-slate-400">+{task.points} XP</span>
            </div>
            <h4 className="font-medium text-slate-900 mb-2 text-sm">{task.title}</h4>

            <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50">
                <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                    {task.assignedTo.substring(0, 2).toUpperCase()}
                </div>

                <select
                    value={task.status}
                    onChange={(e) => onStatusChange(task.id, e.target.value)}
                    className="text-xs bg-slate-50 border-none rounded-lg py-1 pl-2 pr-6 focus:ring-0 cursor-pointer text-slate-600"
                >
                    <option value="Todo">Todo</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Review">Review</option>
                    <option value="Done">Done</option>
                </select>
            </div>
        </div>
    );
};

const Tasks = () => {
    const { tasks, updateTaskStatus, addTask } = useApp();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTask, setNewTask] = useState({ title: '', type: 'coding', points: 50, assignedTo: 'u3' });

    const handleAddTask = (e) => {
        e.preventDefault();
        addTask({ ...newTask, projectId: 'p1' });
        setIsModalOpen(false);
        setNewTask({ title: '', type: 'coding', points: 50, assignedTo: 'u3' });
    };

    const columns = ['Todo', 'In Progress', 'Review', 'Done'];

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <header className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Task Board</h1>
                    <p className="text-slate-500">Manage and track project tasks.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                >
                    + New Task
                </button>
            </header>

            <div className="flex-1 overflow-x-auto">
                <div className="flex gap-6 min-w-[1000px] h-full pb-4">
                    {columns.map(column => (
                        <div key={column} className="flex-1 flex flex-col bg-slate-50/50 rounded-2xl border border-slate-100/50 p-4">
                            <div className="flex items-center justify-between mb-4 px-2">
                                <h3 className="font-bold text-slate-700">{column}</h3>
                                <span className="bg-slate-200 text-slate-600 text-xs font-bold px-2 py-1 rounded-full">
                                    {tasks.filter(t => t.status === column).length}
                                </span>
                            </div>

                            <div className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                                {tasks.filter(t => t.status === column).map(task => (
                                    <TaskCard
                                        key={task.id}
                                        task={task}
                                        onStatusChange={updateTaskStatus}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Simple Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-2xl w-96 shadow-2xl">
                        <h2 className="text-xl font-bold mb-4">Create New Task</h2>
                        <form onSubmit={handleAddTask} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Task Title</label>
                                <input
                                    type="text"
                                    required
                                    value={newTask.title}
                                    onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                                    className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                                    <select
                                        value={newTask.type}
                                        onChange={e => setNewTask({ ...newTask, type: e.target.value })}
                                        className="w-full p-2 border border-slate-200 rounded-lg outline-none"
                                    >
                                        <option value="coding">Coding</option>
                                        <option value="design">Design</option>
                                        <option value="testing">Testing</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Points</label>
                                    <input
                                        type="number"
                                        value={newTask.points}
                                        onChange={e => setNewTask({ ...newTask, points: parseInt(e.target.value) })}
                                        className="w-full p-2 border border-slate-200 rounded-lg outline-none"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 py-2 text-slate-600 hover:bg-slate-50 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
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

export default Tasks;
