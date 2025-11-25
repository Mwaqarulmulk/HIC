import React from 'react';
import { clsx } from 'clsx';

const Badge = ({ name, type = 'default' }) => {
    const styles = {
        default: 'bg-slate-100 text-slate-600',
        gold: 'bg-yellow-50 text-yellow-700 border-yellow-200',
        purple: 'bg-purple-50 text-purple-700 border-purple-200',
        blue: 'bg-blue-50 text-blue-700 border-blue-200',
    };

    return (
        <span className={clsx(
            "px-3 py-1 rounded-full text-xs font-medium border",
            styles[type] || styles.default
        )}>
            {name}
        </span>
    );
};

export default Badge;
