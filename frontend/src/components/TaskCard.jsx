import React from 'react';
import { CheckCircle, Trash2, Clock } from 'lucide-react';

const TaskCard = ({ task, onComplete, onDelete }) => {
    const isCompleted = task.status === 'Completed';

    return (
        <div className={`p-6 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 ${isCompleted ? 'bg-green-50 dark:bg-green-900/20' : 'bg-white dark:bg-gray-800'}`}>
            <div className="flex justify-between items-start">
                <h3 className={`text-xl font-bold ${isCompleted ? 'text-gray-500 line-through dark:text-gray-400' : 'text-gray-900 dark:text-white'}`}>
                    {task.title}
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${isCompleted ? 'bg-green-200 text-green-800 dark:bg-green-800 dark:text-green-100' : 'bg-yellow-200 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100'}`}>
                    {task.status}
                </span>
            </div>
            <p className={`mt-3 text-sm ${isCompleted ? 'text-gray-400 dark:text-gray-500 line-through' : 'text-gray-600 dark:text-gray-300'}`}>
                {task.description}
            </p>
            <div className="mt-4 flex items-center text-xs text-gray-400 dark:text-gray-500">
                <Clock size={14} className="mr-1" />
                {new Date(task.created_at).toLocaleDateString()}
            </div>
            <div className="mt-6 flex justify-end space-x-3">
                {!isCompleted && (
                    <button
                        onClick={() => onComplete(task.id)}
                        className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        <CheckCircle size={16} className="mr-2" />
                        Complete
                    </button>
                )}
                <button
                    onClick={() => onDelete(task.id)}
                    className="flex items-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                    <Trash2 size={16} className="mr-2" />
                    Delete
                </button>
            </div>
        </div>
    );
};

export default TaskCard;
