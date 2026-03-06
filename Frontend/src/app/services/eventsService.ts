import { api } from './api';

export interface TournamentResult {
    id: number;
    eventName: string;
    date: string;
    result: 'First' | 'Second' | 'Third' | 'Participation' | 'None';
    notes?: string;
    member?: { id: number, name: string };
}

export const eventsService = {
    getAll: async () => {
        const response = await api.get<TournamentResult[]>('/events');
        return response.data;
    },

    getById: async (id: number) => {
        const response = await api.get<TournamentResult>(`/events/${id}`);
        return response.data;
    },

    create: async (data: Partial<TournamentResult> & { memberId: number }) => {
        const response = await api.post<TournamentResult>('/events', data);
        return response.data;
    },

    update: async (id: number, data: Partial<TournamentResult>) => {
        const response = await api.patch<TournamentResult>(`/events/${id}`, data);
        return response.data;
    },

    delete: async (id: number) => {
        await api.delete(`/events/${id}`);
    }
};
