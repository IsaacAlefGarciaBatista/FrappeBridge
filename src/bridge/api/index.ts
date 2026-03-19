import { CallArgs, FrappeResponse, FrappeError } from './types';
import { handleError, buildUrl } from './utils';

// Declaración ambiental para la librería global de Frappe
declare const frappe: any;

export class API {
    /**
     * Llama a un método del servidor (whitelisted)
     */
    static async call<T = any>(method: string, args: CallArgs = {}): Promise<T | null> {
        return new Promise((resolve, reject) => {
            frappe.call({
                method: method,
                args: args,
                callback: (r: FrappeResponse<T> & FrappeError) => {
                    if (r.exc) {
                        handleError(r);
                        reject(r);
                    } else {
                        resolve(r.message);
                    }
                },
                error: (r: any) => {
                    handleError(r);
                    reject(r);
                }
            });
        });
    }

    /**
     * Obtiene un documento por nombre
     */
    static async getDoc<T = any>(doctype: string, name: string): Promise<T | null> {
        return await this.call('frappe.client.get', { doctype, name });
    }
}
