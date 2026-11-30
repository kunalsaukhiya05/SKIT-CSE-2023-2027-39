import axios from 'axios';

const DEFAULT_TIMEOUT_MS = 15000;
const MAX_RETRY_ATTEMPTS = 2;
const RETRYABLE_STATUS_CODES = new Set([502, 503, 504]);

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:4000/',
    timeout: DEFAULT_TIMEOUT_MS,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const shouldRetryRequest = (error) => {
    const config = error?.config;
    if (!config) return false;
    const method = (config.method || 'get').toLowerCase();
    const isIdempotent = method === 'get' || method === 'head' || config.retryable === true;
    if (!isIdempotent) return false;

    const retryCount = config.__retryCount || 0;
    if (retryCount >= MAX_RETRY_ATTEMPTS) return false;

    const status = error.response?.status;
    return !error.response || error.code === 'ECONNABORTED' || RETRYABLE_STATUS_CODES.has(status);
};

// Request Interceptor
api.interceptors.request.use(
    (config) => {
        const studentToken = localStorage.getItem('StudentToken');
        const teacherToken = localStorage.getItem('TeacherToken');

        // Attach whichever token exists
        if (studentToken) {
            config.headers.Authorization = `Bearer ${studentToken}`;
        } else if (teacherToken) {
            config.headers.Authorization = `Bearer ${teacherToken}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor with Rural Exponential Backoff
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (shouldRetryRequest(error)) {
            error.config.__retryCount = (error.config.__retryCount || 0) + 1;
            const backoffMs = 400 * Math.pow(2, error.config.__retryCount - 1);
            await delay(backoffMs);
            return api(error.config);
        }

        if (error.response?.status === 401) {
            localStorage.removeItem('StudentToken');
            localStorage.removeItem('TeacherToken');
            // Force reload to trigger auth state reset in Context
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;

