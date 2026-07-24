import {
    createContext,
    useState
} from "react";

import type {
    ReactNode
} from "react";

import {
    saveToken,
    removeToken,
    getToken,
    saveRole,
    removeRole,
    getRole,
    saveUsername,
    removeUsername,
    getUsername,
    saveEmail,
    removeEmail,
    getEmail
} from "../utils/localStorage";

interface AuthContextType {

    token: string | null;

    role: string | null;

    username: string | null;

    email: string | null;

    isAuthenticated: boolean;

    login: (token: string, role: string, username: string, email: string) => void;

    logout: () => void;

}

export const AuthContext =
    createContext<AuthContextType | null>(null);

interface Props {

    children: ReactNode;

}

export const AuthProvider = ({
    children
}: Props) => {

    const [token, setToken] =
        useState<string | null>(getToken());

    const [role, setRole] =
        useState<string | null>(getRole());

    const [username, setUsername] =
        useState<string | null>(getUsername());

    const [email, setEmail] =
        useState<string | null>(getEmail());

    const login = (jwt: string, userRole: string, userName: string, userEmail: string) => {

        saveToken(jwt);

        saveRole(userRole);

        saveUsername(userName);

        saveEmail(userEmail);

        setToken(jwt);

        setRole(userRole);

        setUsername(userName);

        setEmail(userEmail);

    };

    const logout = () => {

        removeToken();

        removeRole();

        removeUsername();

        removeEmail();

        setToken(null);

        setRole(null);

        setUsername(null);

        setEmail(null);

    };

    return (

        <AuthContext.Provider

            value={{

                token,

                role,

                username,

                email,

                isAuthenticated: token !== null,

                login,

                logout

            }}

        >

            {children}

        </AuthContext.Provider>

    );

};
