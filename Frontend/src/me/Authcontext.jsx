import { createContext, useContext, useEffect, useState } from "react";
import { haalMeOp } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [ingelogd, setIngelogd] = useState(false);
    const [isAdmin, setAdmin] = useState(false);

    function verversAuth() {
        const controller = new AbortController();

        haalMeOp(controller.signal)
            .then((data) => {
                setIngelogd(data.isAuthenticated);
                setAdmin(data.isAdmin);       
            })
            .catch((error) => {
                if (error.name === "AbortError") return;
                setIngelogd(false);
                setAdmin(false);
            });

        return controller;
    }

    useEffect(() => {
        const controller = verversAuth();
        return () => controller.abort();
    }, []);

    return (
        <AuthContext.Provider value={{ ingelogd, setIngelogd, isAdmin, setAdmin, verversAuth }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}