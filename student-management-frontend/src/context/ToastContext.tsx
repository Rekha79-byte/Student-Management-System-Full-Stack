import { createContext, useContext, type ReactNode } from "react";

import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

interface ToastContextType {

    success: (message: string) => void;

    error: (message: string) => void;

    info: (message: string) => void;

    warning: (message: string) => void;

}

const ToastContext = createContext<ToastContextType | null>(null);

export const ToastProvider = ({ children }: { children: ReactNode }) => {

    const success = (message: string) => {

        toast.success(message, {

            position: "top-right",

            autoClose: 3000,

            hideProgressBar: false,

            closeOnClick: true,

            pauseOnHover: true,

            draggable: true

        });

    };

    const error = (message: string) => {

        toast.error(message, {

            position: "top-right",

            autoClose: 5000,

            hideProgressBar: false,

            closeOnClick: true,

            pauseOnHover: true,

            draggable: true

        });

    };

    const info = (message: string) => {

        toast.info(message, {

            position: "top-right",

            autoClose: 3000,

            hideProgressBar: false,

            closeOnClick: true,

            pauseOnHover: true,

            draggable: true

        });

    };

    const warning = (message: string) => {

        toast.warning(message, {

            position: "top-right",

            autoClose: 3000,

            hideProgressBar: false,

            closeOnClick: true,

            pauseOnHover: true,

            draggable: true

        });

    };

    return (

        <ToastContext.Provider value={{ success, error, info, warning }}>

            {children}

            <ToastContainer />

        </ToastContext.Provider>

    );

};

export const useToast = () => {

    const context = useContext(ToastContext);

    if (!context) {

        throw new Error("useToast must be used within ToastProvider");

    }

    return context;

};
