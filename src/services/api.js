import conf from '@conf/conf';
import { API_MESSAGES } from '@constants';

export const fetchTasks = async () => {
    const res = await fetch(conf.apiUrl);
    if (!res.ok) throw new Error(API_MESSAGES.FETCH_ERROR);
    return res.json();
};

export const createTask = async (name) => {
    const res = await fetch(conf.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error(API_MESSAGES.CREATE_ERROR);
    return res.json();
};

export const updateTaskStatus = async (id, status) => {
    const res = await fetch(`${conf.apiUrl}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error(API_MESSAGES.UPDATE_ERROR);
    return res.json();
};

export const deleteTask = async (id) => {
    const res = await fetch(`${conf.apiUrl}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(API_MESSAGES.DELETE_ERROR);
    return res.json();
};
