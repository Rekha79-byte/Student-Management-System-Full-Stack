import {
    loginApi,
    registerApi
} from "../api/authApi";

import type {
    LoginRequest,
    LoginResponse,
    RegisterRequest
} from "../types/auth";

class AuthService {

    async login(
        request: LoginRequest
    ): Promise<LoginResponse> {

        return await loginApi(request);

    }

    async register(
        request: RegisterRequest
    ): Promise<string> {

        return await registerApi(request);

    }

}

export default new AuthService();