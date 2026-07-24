export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    type: string;
    username: string;
    email: string;
    role: string;
}

export interface RegisterRequest {
    fullName: string;
    email: string;
    password: string;
    phone: string;
}