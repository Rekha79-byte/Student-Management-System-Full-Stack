import api from "./axios";
import type {
    LoginRequest,
    LoginResponse,
    RegisterRequest
} from "../types/auth";

export const loginApi = async (
    request: LoginRequest
): Promise<LoginResponse> => {

    const response = await api.post<LoginResponse>(
        "/auth/login",
        request
    );

    return response.data;
};

export const registerApi = async (
    request: RegisterRequest
): Promise<string> => {

    const response = await api.post<string>(
        "/auth/register",
        request
    );

    return response.data;
};