const conf = {
    apiUrl: String(import.meta.env.VITE_API_URL || 'http://localhost:5000/tasks')
};

export default conf;
