
import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [usuario, setUsuario] = useState(() => {

        const usuarioGuardado = localStorage.getItem("usuario");

        if (usuarioGuardado) {

            try {
                return JSON.parse(usuarioGuardado);
            } catch {
                localStorage.removeItem("usuario");
            }

        }

        return null;

    });

    function iniciarSesion(datosUsuario) {

        setUsuario(datosUsuario);

        localStorage.setItem(
            "usuario",
            JSON.stringify(datosUsuario)
        );

    }

    async function cerrarSesion() {

        const usuarioActual = usuario;

        try {

            if (usuarioActual?.token) {

                await api.post(
                    "/auth/logout",
                    {},
                    {
                        headers: {
                            Authorization: `Bearer ${usuarioActual.token}`
                        }
                    }
                );

            }

        } catch (error) {

            console.error("No se pudo registrar el cierre de sesión:", error);

        } finally {

            setUsuario(null);
            localStorage.removeItem("usuario");

        }

    }

    return (

        <AuthContext.Provider
            value={{
                usuario,
                iniciarSesion,
                cerrarSesion
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}

export function useAuth() {

    const contexto = useContext(AuthContext);

    if (!contexto) {
        throw new Error("useAuth debe utilizarse dentro de AuthProvider");
    }

    return contexto;

}
