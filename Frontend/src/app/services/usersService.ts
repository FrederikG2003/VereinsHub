import { api } from './api';

export interface User {
    id: number;
    name: string;
    email: string;
    sport?: string;
    age?: number;
    role: 'admin' | 'trainer' | 'mitglied';
    membershipStatus: 'active' | 'inactive' | 'suspended';
    contactInfo?: string;
    createdAt?: string;
}

export const usersService = {
    login: async (email: string, password?: string) => {
        const response = await api.post<User>('/users/login', { email, password });
        return response.data;
    },

    register: async (data: Partial<User>) => {
        const response = await api.post<User>('/users/register', data);
        return response.data;
    },

    getAll: async () => {
        const response = await api.get<User[]>('/users');
        return response.data;
    },

    getById: async (id: number) => {
        const response = await api.get<User>(`/users/${id}`);
        return response.data;
    },

    create: async (data: Partial<User>) => {
        const response = await api.post<User>('/users', data);
        return response.data;
    },

    update: async (id: number, data: Partial<User>) => {
        const response = await api.patch<User>(`/users/${id}`, data);
        return response.data;
    },

    delete: async (id: number) => {
        await api.delete(`/users/${id}`);
    },

    assignRole: async (id: number, role: string) => {
        const response = await api.patch(`/users/${id}/assign-role`, { role });
        return response.data;
    },

    updateMembershipStatus: async (id: number, status: string) => {
        const response = await api.patch(`/users/${id}/membership-status`, { status });
        return response.data;
    }
};
