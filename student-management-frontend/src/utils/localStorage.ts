import { TOKEN_KEY } from "./constants";

export const saveToken = (
    token: string
): void => {

    localStorage.setItem(
        TOKEN_KEY,
        token
    );

};

export const getToken = (): string | null => {

    return localStorage.getItem(
        TOKEN_KEY
    );

};

export const removeToken = (): void => {

    localStorage.removeItem(
        TOKEN_KEY
    );

};

export const saveRole = (
    role: string
): void => {

    localStorage.setItem(
        "role",
        role
    );

};

export const getRole = (): string | null => {

    return localStorage.getItem(
        "role"
    );

};

export const removeRole = (): void => {

    localStorage.removeItem(
        "role"
    );

};

export const saveUsername = (
    username: string
): void => {

    localStorage.setItem(
        "username",
        username
    );

};

export const getUsername = (): string | null => {

    return localStorage.getItem(
        "username"
    );

};

export const removeUsername = (): void => {

    localStorage.removeItem(
        "username"
    );

};

export const saveEmail = (
    email: string
): void => {

    localStorage.setItem(
        "email",
        email
    );

};

export const getEmail = (): string | null => {

    return localStorage.getItem(
        "email"
    );

};

export const removeEmail = (): void => {

    localStorage.removeItem(
        "email"
    );

};
