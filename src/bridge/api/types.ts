export interface FrappeResponse<T = any> {
    message: T;
}

export interface FrappeError {
    exc: string;
    exc_type: string;
    _server_messages?: string;
}

export interface CallArgs {
    [key: string]: any;
}

export interface FrappeDoc {
    name: string;
    owner: string;
    creation: string;
    modified: string;
    modified_by: string;
    docstatus: 0 | 1 | 2;
    idx: number;
    [key: string]: any;
}
