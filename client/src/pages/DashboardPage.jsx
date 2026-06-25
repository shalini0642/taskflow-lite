import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { projectService, taskService } from '../services/apiService';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const DashboardPage = () => {
    const { user } = useContext(AuthContext);
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [stats, setStats] = useState({
        totalProjects: 0,
        totalTasks: 0,
        completedTasks: 0,
        pendingTasks: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const projectsData = await projectService.getAll();
                const tasksData = await taskService.getMyTasks();

                setProjects(projectsData);
                setTasks(tasksData);

                setStats({
                    totalProjects: projectsData.length,
                    totalTasks: tasksData.length,
                    completedTasks: tasksData.filter(task => task.status === 'done').length,
                    pendingTasks: tasksData.filter(task => task.status !== 'done').length,
                });
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const getStatusColor = (status) => {
        const colors = {
            'todo': '#9E9E9E',
            'in-progress': '#2196F3',
            'review': '#FF9800',
            'done': '#4CAF50'
        };
        return colors[status] || '#666';
    };

    const getPriorityColor = (priority) => {
        const colors = {
            'low': '#4CAF50',
            'medium': '#FF9800',
            'high': '#F44336',
            'urgent': '#9C27B0'
        };
        return colors[priority] || '#666';
    };

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1 ml-64">
                <Navbar />
                
                {/* Main Content */}
                <div className="p-8 bg-gray-50 min-h-screen pt-24">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
                        <p className="text-gray-600">Welcome back, {user?.name}! Here's your project overview.</p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {/* Total Projects Card */}
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-blue-100 text-sm font-medium">Total Projects</p>
                                    <p className="text-4xl font-bold mt-2">{stats.totalProjects}</p>
                                </div>
                                <div className="text-5xl opacity-20">📁</div>
                            </div>
                        </div>

                        {/* Total Tasks Card */}
                        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-purple-100 text-sm font-medium">Total Tasks</p>
                                    <p className="text-4xl font-bold mt-2">{stats.totalTasks}</p>
                                </div>
                                <div className="text-5xl opacity-20">✅</div>
                            </div>
                        </div>

                        {/* Completed Tasks Card */}
                        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-green-100 text-sm font-medium">Completed Tasks</p>
                                    <p className="text-4xl font-bold mt-2">{stats.completedTasks}</p>
                                </div>
                                <div className="text-5xl opacity-20">🎉</div>
                            </div>
                        </div>

                        {/* Pending Tasks Card */}
                        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-orange-100 text-sm font-medium">Pending Tasks</p>
                                    <p className="text-4xl font-bold mt-2">{stats.pendingTasks}</p>
                                </div>
                                <div className="text-5xl opacity-20">⏳</div>
                            </div>
                        </div>
                    </div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Recent Projects */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Projects</h2>
                            {projects.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">No projects yet. Create one to get started!</p>
                            ) : (
                                <div className="space-y-3">
                                    {projects.slice(0, 5).map(project => (
                                        <div key={project._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                            <div>
                                                <p className="font-medium text-gray-900">{project.title}</p>
                                                <p className="text-sm text-gray-600">{project.description || 'No description'}</p>
                                            </div>
                                            <span className="text-2xl">📁</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Upcoming Tasks */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Upcoming Tasks</h2>
                            {tasks.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">No tasks assigned. Create one to get started!</p>
                            ) : (
                                <div className="space-y-3">
                                    {tasks
                                        .filter(task => task.status !== 'done')
                                        .sort((a, b) => new Date(a.dueDate || new Date()) - new Date(b.dueDate || new Date()))
                                        .slice(0, 5)
                                        .map(task => (
                                            <div key={task._id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                                <div className="flex items-center justify-between mb-2">
                                                    <p className="font-medium text-gray-900">{task.title}</p>
                                                    <span
                                                        className="inline-block px-2 py-1 rounded text-white text-xs font-medium"
                                                        style={{ backgroundColor: getPriorityColor(task.priority) }}
                                                    >
                                                        {task.priority}
                                                    </span>
                                                </div>
                                                <div className="flex items-center justify-between text-sm">
                                                    <span className="text-gray-600">{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}</span>
                                                    <span
                                                        className="inline-block px-2 py-1 rounded text-white text-xs font-medium"
                                                        style={{ backgroundColor: getStatusColor(task.status) }}
                                                    >
                                                        {task.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;