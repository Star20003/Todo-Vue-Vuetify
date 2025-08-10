import type { Task, ServerResponse } from '../types/Types';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export async function submitTaskToServer(task: Task): Promise<ServerResponse> {
    try {
        const response = await axios.post(`${BASE_URL}/api/submit`, task);
        return {
            success: true,
            message: response.data.message
        };
    } catch (error: any) {
        return {
            success: false,
            message: error.response?.data?.message || 'Request failed',
            error: error.message
        };
    }
}
