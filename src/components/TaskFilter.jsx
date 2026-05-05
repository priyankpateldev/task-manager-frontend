import { TASK_STATUS } from '@constants';

const TaskFilter = ({ currentFilter, onFilterChange, stats }) => {
    return (
        <div className="jira-filters">
            <button
                className={`tab ${currentFilter === TASK_STATUS.ALL ? 'active' : ''}`}
                onClick={() => onFilterChange(TASK_STATUS.ALL)}
            >
                All Issues <span className="count">{stats?.total || 0}</span>
            </button>
            <button
                className={`tab ${currentFilter === TASK_STATUS.PENDING ? 'active' : ''}`}
                onClick={() => onFilterChange(TASK_STATUS.PENDING)}
            >
                Open <span className="count">{stats?.open || 0}</span>
            </button>
            <button
                className={`tab ${currentFilter === TASK_STATUS.COMPLETED ? 'active' : ''}`}
                onClick={() => onFilterChange(TASK_STATUS.COMPLETED)}
            >
                Done <span className="count">{stats?.done || 0}</span>
            </button>
        </div>
    );
};

export default TaskFilter;
