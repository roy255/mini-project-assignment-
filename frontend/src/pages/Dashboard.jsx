import React, { useEffect, useState } from 'react';
import { getTasks, getTaskStats, updateTaskStatus, deleteTask } from '../services/api';
import TaskCard from '../components/TaskCard';
import { Loader2, Search, BarChart2, ArrowLeft, ArrowRight } from 'lucide-react';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0 });
    const [loading, setLoading] = useState(true);
    
    // Pagination & Filters State
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('created_at');
    const [order, setOrder] = useState('DESC');
    const [filter, setFilter] = useState('All');
    
    const limit = 6;

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line
    }, [page, sortBy, order, filter]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [tasksRes, statsRes] = await Promise.all([
                getTasks({ search, page, limit, sortBy, order }),
                getTaskStats()
            ]);
            
            let fetchedTasks = tasksRes.data.tasks;
            if (filter !== 'All') {
                fetchedTasks = fetchedTasks.filter(t => t.status === filter);
            }
            
            setTasks(fetchedTasks);
            setTotalPages(tasksRes.data.totalPages);
            setStats(statsRes.data);
        } catch (error) {
            console.error('Failed to fetch data', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setPage(1); // Reset to first page
        fetchData();
    };

    const handleComplete = async (id) => {
        try {
            await updateTaskStatus(id, 'Completed');
            fetchData();
        } catch (error) {
            console.error('Failed to complete task', error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteTask(id);
            fetchData();
        } catch (error) {
            console.error('Failed to delete task', error);
        }
    };

    return (
        <div className="animate-fade-in-up">
            {/* Statistics Banner */}
            <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-indigo-600 text-white p-6 rounded-xl shadow-md flex items-center justify-between">
                    <div>
                        <p className="text-indigo-100 text-sm font-semibold uppercase tracking-wider">Total Tasks</p>
                        <h2 className="text-3xl font-extrabold mt-1">{stats.total}</h2>
                    </div>
                    <BarChart2 size={40} className="text-indigo-300 opacity-80" />
                </div>
                <div className="bg-yellow-500 text-white p-6 rounded-xl shadow-md flex items-center justify-between">
                    <div>
                        <p className="text-yellow-100 text-sm font-semibold uppercase tracking-wider">Pending</p>
                        <h2 className="text-3xl font-extrabold mt-1">{stats.pending}</h2>
                    </div>
                    <Loader2 size={40} className="text-yellow-200 opacity-80" />
                </div>
                <div className="bg-green-500 text-white p-6 rounded-xl shadow-md flex items-center justify-between">
                    <div>
                        <p className="text-green-100 text-sm font-semibold uppercase tracking-wider">Completed</p>
                        <h2 className="text-3xl font-extrabold mt-1">{stats.completed}</h2>
                    </div>
                    <BarChart2 size={40} className="text-green-200 opacity-80" />
                </div>
            </div>

            {/* Controls Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
                <form onSubmit={handleSearchSubmit} className="relative w-full md:w-1/3">
                    <input 
                        type="text" 
                        placeholder="Search tasks..." 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                    />
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                </form>

                <div className="flex items-center space-x-4">
                    <select 
                        value={`${sortBy}-${order}`}
                        onChange={(e) => {
                            const [s, o] = e.target.value.split('-');
                            setSortBy(s);
                            setOrder(o);
                        }}
                        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                    >
                        <option value="created_at-DESC">Newest First</option>
                        <option value="created_at-ASC">Oldest First</option>
                        <option value="title-ASC">Title (A-Z)</option>
                        <option value="title-DESC">Title (Z-A)</option>
                    </select>

                    <div className="flex space-x-1 bg-gray-200 dark:bg-gray-700 p-1 rounded-lg">
                        {['All', 'Pending', 'Completed'].map(status => (
                            <button
                                key={status}
                                onClick={() => setFilter(status)}
                                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${filter === status ? 'bg-white dark:bg-gray-600 text-indigo-600 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'}`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="animate-spin text-indigo-600 dark:text-indigo-400" size={48} />
                </div>
            ) : tasks.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-300">No tasks found.</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">Try adjusting your filters or search query.</p>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        {tasks.map(task => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                onComplete={handleComplete}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <div className="flex justify-center items-center space-x-4">
                            <button 
                                onClick={() => setPage(Math.max(1, page - 1))}
                                disabled={page === 1}
                                className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-sm disabled:opacity-50 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                                <ArrowLeft size={20} />
                            </button>
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Page {page} of {totalPages}
                            </span>
                            <button 
                                onClick={() => setPage(Math.min(totalPages, page + 1))}
                                disabled={page === totalPages}
                                className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-sm disabled:opacity-50 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Dashboard;
