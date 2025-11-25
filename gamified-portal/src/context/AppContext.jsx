import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

const INITIAL_USERS = [
    { id: 'u1', name: 'Alice Owner', role: 'owner', avatar: 'AO', points: 0, badges: [] },
    { id: 'u2', name: 'Bob Manager', role: 'project_manager', avatar: 'BM', points: 120, badges: ['Planner'] },
    { id: 'u3', name: 'Charlie Dev', role: 'developer', avatar: 'CD', points: 350, badges: ['Fast Coder', 'Bug Hunter'], streak: 5 },
    { id: 'u4', name: 'Diana Design', role: 'designer', avatar: 'DD', points: 310, badges: ['Creative'], streak: 3 },
    { id: 'u5', name: 'Eve Tester', role: 'tester', avatar: 'ET', points: 280, badges: ['Quality Guard'], streak: 4 },
];

const INITIAL_PROJECTS = [
    { id: 'p1', name: 'Gamified Portal', status: 'In Progress', progress: 65, deadline: '2025-12-01' },
    { id: 'p2', name: 'E-Commerce App', status: 'Planning', progress: 10, deadline: '2026-01-15' },
];

const INITIAL_TASKS = [
    { id: 't1', title: 'Setup React Project', projectId: 'p1', assignedTo: 'u3', status: 'Done', type: 'coding', points: 50 },
    { id: 't2', title: 'Design Dashboard UI', projectId: 'p1', assignedTo: 'u4', status: 'Review', type: 'design', points: 40 },
    { id: 't3', title: 'Test Login Flow', projectId: 'p1', assignedTo: 'u5', status: 'Todo', type: 'testing', points: 30 },
    { id: 't4', title: 'Create Project Plan', projectId: 'p2', assignedTo: 'u2', status: 'In Progress', type: 'management', points: 20 },
];

export const AppProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [users, setUsers] = useState(INITIAL_USERS);
    const [projects, setProjects] = useState(INITIAL_PROJECTS);
    const [tasks, setTasks] = useState(INITIAL_TASKS);

    const login = (role) => {
        const user = users.find(u => u.role === role);
        setCurrentUser(user);
    };

    const logout = () => {
        setCurrentUser(null);
    };

    const addTask = (task) => {
        setTasks([...tasks, { ...task, id: `t${Date.now()}`, status: 'Todo' }]);
    };

    const updateTaskStatus = (taskId, status) => {
        setTasks(tasks.map(t => t.id === taskId ? { ...t, status } : t));
        // Simulate point gain on completion
        if (status === 'Done') {
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                setUsers(users.map(u => u.id === task.assignedTo ? { ...u, points: u.points + task.points } : u));
            }
        }
    };

    return (
        <AppContext.Provider value={{
            currentUser,
            users,
            projects,
            tasks,
            login,
            logout,
            addTask,
            updateTaskStatus
        }}>
            {children}
        </AppContext.Provider>
    );
};
