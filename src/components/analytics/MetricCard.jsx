import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const MetricCard = ({ title, value, change, icon }) => {
    const isPositive = change >= 0;
    
    return (
        <motion.div 
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200/50 dark:border-gray-700/50"
            whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'}}
            transition={{ type: 'spring', stiffness: 300 }}
        >
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</span>
                <div className="p-2 bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400 rounded-lg">
                    {React.cloneElement(icon, { className: "h-5 w-5" })}
                </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{value}</p>
            <div className="flex items-center text-sm mt-1">
                <span className={`flex items-center font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {isPositive ? <ArrowUpRight className="h-4 w-4 mr-1" /> : <ArrowDownRight className="h-4 w-4 mr-1" />}
                    {Math.abs(change)}%
                </span>
                <span className="text-gray-500 dark:text-gray-400 ml-2">vs periodo anterior</span>
            </div>
        </motion.div>
    );
};

export default MetricCard;