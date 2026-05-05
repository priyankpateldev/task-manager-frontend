import { TASK_STATUS } from '@constants';

const TaskItem = ({ task, onToggleStatus, onDelete }) => {
    const isCompleted = task.status === TASK_STATUS.COMPLETED;
    const displayStatus = isCompleted ? 'DONE' : 'IN PROGRESS';
    const statusClass = isCompleted ? 'done' : 'in-progress';

    return (
        <div className={`jira-task-row ${isCompleted ? 'is-completed' : ''}`}>
            <div className="task-primary">
                <button className={`check-icon ${isCompleted ? 'checked' : ''}`} onClick={() => onToggleStatus(task.id, task.status)}>
                    {isCompleted ? (
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    ) : (
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle></svg>
                    )}
                </button>
                <span className="task-title">{task.name}</span>
            </div>
            <div className="task-meta">
                <span className={`jira-badge ${statusClass}`}>
                    {displayStatus}
                </span>
                <button className="del-btn" title="Delete Issue" onClick={() => onDelete(task.id)}>
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
                <button className="more-btn">
                     <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>
                </button>
            </div>
        </div>
    );
};

export default TaskItem;
