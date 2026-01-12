import type { Event } from './types';

const API_BASE_URL = 'http://localhost:8081/api/events';

export const api = {
    getAllEvents: async (userId: number): Promise<Event[]> => {
        const response = await fetch(API_BASE_URL, {
            headers: { 'X-User-Id': userId.toString() }
        });
        if (!response.ok) throw new Error('Failed to fetch events');
        return response.json();
    },

    createEvent: async (event: Event, userId: number): Promise<Event> => {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-User-Id': userId.toString()
            },
            body: JSON.stringify(event),
        });
        if (!response.ok) throw new Error('Failed to create event');
        return response.json();
    },

    deleteEvent: async (id: number): Promise<void> => {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete event');
    },

    updateEvent: async (id: number, event: Event): Promise<Event> => {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(event),
        });
        if (!response.ok) throw new Error('Failed to update event');
        return response.json();
    }
};
