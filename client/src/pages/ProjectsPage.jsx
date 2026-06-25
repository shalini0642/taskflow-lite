import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { projectService } from '../services/apiService';
import CreateProjectModal from '../components/CreateProjectModal';
import ProjectCard from '../components/ProjectCard';

const ProjectsPage = () => {
    const { user } = useContext(AuthContext);
    const [projects, setProjects] = useState([]);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        const fetchProjects = async () => {
            const data = await projectService.getAll();
            setProjects(Array.isArray(data) ? data : data.data);
        };
        fetchProjects();
    }, []);

    const handleDeleteProject = async (projectId) => {
        await projectService.delete(projectId);
        setProjects(projects.filter(project => project._id !== projectId));
    };

    return (
        <div className="flex flex-col p-4">
            <h1 className="text-2xl font-bold mb-4">Projects</h1>
            <button 
                className="mb-4 bg-blue-500 text-white px-4 py-2 rounded" 
                onClick={() => setShowModal(true)}
            >
                Create Project
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.map(project => (
                    <ProjectCard 
                        key={project._id} 
                        project={project} 
                        onDelete={handleDeleteProject} 
                    />
                ))}
            </div>
            {showModal && <CreateProjectModal onClose={() => setShowModal(false)} />}
        </div>
    );
};

export default ProjectsPage;