import React from 'react';

const ProjectCard = ({ project, onDelete, onOpen }) => {
    return (
        <div className="bg-white shadow-md rounded-lg p-4 m-2">
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p className="text-gray-600">{project.description}</p>
            <div className="flex justify-between mt-4">
                <button 
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                    onClick={() => onOpen(project._id)}
                >
                    Open Project
                </button>
                <button 
                    className="bg-red-500 text-white px-4 py-2 rounded"
                    onClick={() => onDelete(project._id)}
                >
                    Delete Project
                </button>
            </div>
        </div>
    );
};

export default ProjectCard;