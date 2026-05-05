import { useState, useEffect } from 'react';
import * as api from '@services/api';
import { TASK_STATUS } from '@constants';
import toast from 'react-hot-toast';

export const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState(TASK_STATUS.ALL);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            const res = await api.fetchTasks();
            const taskList = res.data ? res.data : res;
            setTasks(taskList);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTask = async (name) => {
        try {
            const res = await api.createTask(name);
            const newTask = res.data ? res.data : res;
            setTasks(prev => [...prev, newTask]);
            toast.success(res.message || 'Task added');
        } catch (error) {
            toast.error(error.message);
        }
    };

    const handleToggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === TASK_STATUS.PENDING ? TASK_STATUS.COMPLETED : TASK_STATUS.PENDING;
        try {
            const res = await api.updateTaskStatus(id, newStatus);
            const updatedTask = res.data ? res.data : res;
            setTasks(prev => prev.map(t => t.id === id ? updatedTask : t));
            toast.success(res.message || 'Status updated');
        } catch (error) {
            toast.error(error.message);
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            const res = await api.deleteTask(id);
            setTasks(prev => prev.filter(t => t.id !== id));
            toast.success(res.message || 'Issue deleted system-wide');
        } catch (error) {
            toast.error(error.message);
        }
    };

    const filteredTasks = tasks.filter((task) => {
        if (filter === TASK_STATUS.ALL) return true;
        return task.status === filter;
    });

    const stats = {
        total: tasks.length,
        open: tasks.filter(t => t.status === TASK_STATUS.PENDING).length,
        done: tasks.filter(t => t.status === TASK_STATUS.COMPLETED).length
    };

    return {
        tasks: filteredTasks,
        stats,
        filter,
        setFilter,
        loading,
        handleAddTask,
        handleToggleStatus,
        handleDeleteTask
    };
};
