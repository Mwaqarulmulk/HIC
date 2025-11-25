import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Send, Paperclip, Smile } from 'lucide-react';

const Collaboration = () => {
    const { currentUser } = useApp();
    const [messages, setMessages] = useState([
        { id: 1, user: 'Bob Manager', text: 'Hey team, how is the dashboard coming along?', time: '10:00 AM', avatar: 'BM' },
        { id: 2, user: 'Charlie Dev', text: 'Almost done with the API integration.', time: '10:05 AM', avatar: 'CD' },
        { id: 3, user: 'Diana Design', text: 'I just uploaded the new assets to Figma.', time: '10:12 AM', avatar: 'DD' },
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        setMessages([...messages, {
            id: Date.now(),
            user: currentUser.name,
            text: input,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            avatar: currentUser.avatar
        }]);
        setInput('');
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div>
                    <h2 className="font-bold text-slate-900">Team Chat</h2>
                    <p className="text-xs text-slate-500">#general-discussion</p>
                </div>
                <div className="flex -space-x-2">
                    {['BM', 'CD', 'DD', 'ET'].map((av, i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">
                            {av}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
                {messages.map((msg) => {
                    const isMe = msg.user === currentUser.name;
                    return (
                        <div key={msg.id} className={`flex gap-4 ${isMe ? 'flex-row-reverse' : ''}`}>
                            <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center font-bold text-slate-600 text-xs">
                                {msg.avatar}
                            </div>
                            <div className={`max-w-[70%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                                <div className="flex items-baseline gap-2 mb-1">
                                    <span className="text-xs font-bold text-slate-700">{msg.user}</span>
                                    <span className="text-[10px] text-slate-400">{msg.time}</span>
                                </div>
                                <div className={`p-3 rounded-2xl text-sm ${isMe
                                        ? 'bg-blue-600 text-white rounded-tr-none'
                                        : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-sm'
                                    }`}>
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <form onSubmit={handleSend} className="p-4 border-t border-slate-100 bg-white">
                <div className="flex gap-2 items-center bg-slate-50 p-2 rounded-xl border border-slate-200 focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-50 transition-all">
                    <button type="button" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">
                        <Paperclip className="w-5 h-5" />
                    </button>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 bg-transparent border-none focus:ring-0 text-slate-900 placeholder-slate-400"
                    />
                    <button type="button" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">
                        <Smile className="w-5 h-5" />
                    </button>
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md shadow-blue-200"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Collaboration;
