import { FrappeError } from './types';

export function handleError(error: unknown): void {
    console.error("Frappe Bridge API Error:", error);
    // Aquí podrías integrar un sistema de notificaciones como frappe.msgprint
}

export function buildUrl(endpoint: string): string {
    // Si necesitas prefijos específicos o manejo de versiones api/v2
    return `/api/method/${endpoint}`;
}
