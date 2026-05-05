import { useTasks } from '@store/taskStore';
import { TaskForm, TaskFilter, TaskItem } from '@components';
import { TASK_STATUS } from '@constants';

const Home = () => {
    const {
        tasks,
        stats,
        filter,
        setFilter,
        loading,
        handleAddTask,
        handleToggleStatus,
        handleDeleteTask
    } = useTasks();

    return (
        <div className="page-wrapper">
          <header className="page-header">
            <h1>Task Manager</h1>
            <p className="subtitle">Organize and track your team's workflow</p>
          </header>
  
          <TaskForm onAdd={handleAddTask} />
          
          <TaskFilter currentFilter={filter} onFilterChange={setFilter} stats={stats} />
  
          <div className="task-list">
            {loading ? (
               <div className="empty-state">Loading tasks...</div>
            ) : tasks.length === 0 ? (
              <div className="empty-state">No tasks found in this view.</div>
            ) : (
              tasks.map((task) => (
                <TaskItem 
                   key={task.id} 
                   task={task} 
                   onToggleStatus={handleToggleStatus} 
                   onDelete={handleDeleteTask} 
                />
              ))
            )}
          </div>
        </div>
    );
};

export default Home;
