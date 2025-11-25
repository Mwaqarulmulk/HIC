import React from 'react';
import { useApp } from '../context/AppContext';
import { Trophy, Medal, Award } from 'lucide-react';
import { clsx } from 'clsx';

const Leaderboard = () => {
    const { users } = useApp();

    const sortedUsers = [...users].sort((a, b) => b.points - a.points);

    const getRankIcon = (index) => {
        if (index === 0) return <Trophy className="w-6 h-6 text-yellow-500" />;
        if (index === 1) return <Medal className="w-6 h-6 text-slate-400" />;
        if (index === 2) return <Award className="w-6 h-6 text-orange-400" />;
        return <span className="font-bold text-slate-400">#{index + 1}</span>;
    };

    return (
        <div className="max-w-4xl mx-auto">
            <header className="text-center mb-10">
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Top Performers</h1>
                <p className="text-slate-500">Compete with your team and earn rewards.</p>
            </header>

            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                <div className="grid grid-cols-12 gap-4 p-4 bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <div className="col-span-1 text-center">Rank</div>
                    <div className="col-span-5">User</div>
                    <div className="col-span-2 text-center">Role</div>
                    <div className="col-span-2 text-center">Badges</div>
                    <div className="col-span-2 text-right">Points</div>
                </div>

                <div className="divide-y divide-slate-50">
                    {sortedUsers.map((user, index) => (
                        <div
                            key={user.id}
                            className={clsx(
                                "grid grid-cols-12 gap-4 p-4 items-center hover:bg-slate-50 transition-colors",
                                index === 0 ? "bg-yellow-50/30" : ""
                            )}
                        >
                            <div className="col-span-1 flex justify-center">
                                {getRankIcon(index)}
                            </div>
                            <div className="col-span-5 flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                                    {user.avatar}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">{user.name}</h3>
                                    {index === 0 && <span className="text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-bold">Champion</span>}
                                </div>
                            </div>
                            <div className="col-span-2 text-center">
                                <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded-lg capitalize">
                                    {user.role.replace('_', ' ')}
                                </span>
                            </div>
                            <div className="col-span-2 text-center font-bold text-slate-700">
                                {user.badges.length}
                            </div>
                            <div className="col-span-2 text-right font-mono font-bold text-blue-600 text-lg">
                                {user.points}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Leaderboard;
