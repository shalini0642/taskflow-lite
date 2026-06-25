import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProjectById } from '../api/projectApi';
import { taskService } from '../services/apiService';
import CreateTaskModal from '../components/CreateTaskModal';
import TaskCard from '../components/TaskCard';

const ProjectDetailsPage = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [showCreateTaskModal, setShowCreateTaskModal] = useState(false);

    useEffect(() => {
        const fetchProject = async () => {
            const projectData = await getProjectById(id);
            setProject(projectData);
        };

        const fetchTasks = async () => {
            const taskData = await getProjectTasks(id);
            setTasks(taskData);
        };

        fetchProject();
        fetchTasks();
    }, [id]);

    const handleTaskCreated = (newTask) => {
        setTasks((prevTasks) => [...prevTasks, newTask]);
        setShowCreateTaskModal(false);
    };

    if (!project) {
        return <div>Loading...</div>;
    }

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">{project.title}</h1>
            <p className="mt-2">{project.description}</p>
            <button
                className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
                onClick={() => setShowCreateTaskModal(true)}
            >
                Create Task
            </button>

            <div className="mt-6 grid grid-cols-3 gap-4">
                <div>
                    <h2 className="font-bold">To Do</h2>
                    {tasks.filter(task => task.status === 'todo').map(task => (
                        <TaskCard key={task._id} task={task} />
                    ))}
                </div>
                <div>
                    <h2 className="font-bold">In Progress</h2>
                    {tasks.filter(task => task.status === 'inprogress').map(task => (
                        <TaskCard key={task._id} task={task} />
                    ))}
                </div>
                <div>
                    <h2 className="font-bold">Done</h2>
                    {tasks.filter(task => task.status === 'done').map(task => (
                        <TaskCard key={task._id} task={task} />
                    ))}
                </div>
            </div>

            {showCreateTaskModal && (
                <CreateTaskModal
                    projectId={id}
                    onTaskCreated={handleTaskCreated}
                    onClose={() => setShowCreateTaskModal(false)}
                />
            )}
        </div>
    );
};

export default ProjectDetailsPage;