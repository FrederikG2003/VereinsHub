import { api } from './api';

export interface TrainingSession {
    id: number;
    title: string;
    description: string;
    type: 'training' | 'ausflug' | 'versammlung' | 'turnier';
    status: 'pending' | 'approved' | 'rejected';
    date: string;
    durationMinutes: number;
    maxParticipants: number;
    coach?: { id: number, name: string };
    participantIds?: string[];
    waitlistIds?: string[];
}

export const trainingSessionsService = {
    getAll: async () => {
        const response = await api.get<TrainingSession[]>('/training-sessions');
        return response.data;
    },

    getById: async (id: number) => {
        const response = await api.get<TrainingSession>(`/training-sessions/${id}`);
        return response.data;
    },

    create: async (data: Partial<TrainingSession> & { coachId?: number }) => {
        const response = await api.post<TrainingSession>('/training-sessions', data);
        return response.data;
    },

    update: async (id: number, data: Partial<TrainingSession>) => {
        const response = await api.patch<TrainingSession>(`/training-sessions/${id}`, data);
        return response.data;
    },

    delete: async (id: number) => {
        await api.delete(`/training-sessions/${id}`);
    },

    register: async (id: number) => {
        const userId = localStorage.getItem('x-user-id');
        const response = await api.post<TrainingSession>(`/training-sessions/${id}/register`, { userId: Number(userId) });
        return response.data;
    },

    unregister: async (id: number) => {
        const userId = localStorage.getItem('x-user-id');
        const response = await api.post<TrainingSession>(`/training-sessions/${id}/unregister`, { userId: Number(userId) });
        return response.data;
    },

    approve: async (id: number) => {
        const response = await api.post<TrainingSession>(`/training-sessions/${id}/approve`);
        return response.data;
    },

    reject: async (id: number) => {
        const response = await api.post<TrainingSession>(`/training-sessions/${id}/reject`);
        return response.data;
    },

    getNextEvent: async () => {
        const response = await api.get<TrainingSession>('/training-sessions/next-event');
        return response.data;
    }
};
