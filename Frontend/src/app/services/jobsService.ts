import { api } from './api';

export interface Job {
    id: string;
    type: string;
    status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
    progress: number;
    result?: unknown;
    errors?: unknown;
}

export const jobsService = {
    create: async (type: 'MEMBER_STATS_REPORT' | 'BULK_IMPORT_MEMBERS', data?: any) => {
        const response = await api.post<{ jobId: string, status: string }>('/jobs', { type, ...data });
        return response.data;
    },

    getAll: async () => {
        const response = await api.get<Job[]>('/jobs');
        return response.data;
    },

    getById: async (id: string) => {
        const response = await api.get<Job>(`/jobs/${id}`);
        return response.data;
    }
};
