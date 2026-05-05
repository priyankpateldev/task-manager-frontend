import { useState } from 'react';

const TaskForm = ({ onAdd }) => {
    const [newTaskName, setNewTaskName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newTaskName.trim()) return;
        onAdd(newTaskName.trim());
        setNewTaskName('');
    };

    return (
        <form className="jira-add-task" onSubmit={handleSubmit}>
            <div className="input-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </div>
            <input
                type="text"
                className="task-input"
                placeholder="Create a new task..."
                value={newTaskName}
                onChange={(e) => setNewTaskName(e.target.value)}
            />
            <button type="submit" className="btn-add">Add Task</button>
        </form>
    );
};

export default TaskForm;
