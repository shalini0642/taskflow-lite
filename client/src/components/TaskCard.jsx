import React from 'react';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
    return (
        <div className={`bg-white shadow-md rounded-lg p-4 mb-4`}>
            <h3 className="text-lg font-semibold">{task.title}</h3>
            <p className="text-gray-600">Priority: {task.priority}</p>
            <p className="text-gray-600">Due Date: {new Date(task.dueDate).toLocaleDateString()}</p>
            <div className="flex justify-between mt-4">
                <select
                    value={task.status}
                    onChange={(e) => onStatusChange(task._id, e.target.value)}
                    className="border border-gray-300 rounded p-1"
                >
                    <option value="todo">To Do</option>
                    <option value="inprogress">In Progress</option>
                    <option value="done">Done</option>
                </select>
                <div>
                    <button onClick={() => onEdit(task._id)} className="text-blue-500 hover:underline mr-2">
                        Edit
                    </button>
                    <button onClick={() => onDelete(task._id)} className="text-red-500 hover:underline">
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TaskCard;