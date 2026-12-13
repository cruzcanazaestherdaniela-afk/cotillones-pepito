import { useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { LockKeyhole, ArrowLeft } from "lucide-react";
import api from "../services/api";

function RestablecerPassword() {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const cambiarPassword = async (e) => {

        e.preventDefault();

        setMensaje("");
        setError("");

        if (!token) {
            setError("El enlace de recuperación no es válido.");
            return;
        }

        if (password.length < 8) {
            setError("La contraseña debe tener al menos 8 caracteres.");
            return;
        }

        if (password !== confirmarPassword) {
            setError("Las contraseñas no coinciden.");
            return;
        }

        try {

            setCargando(true);

            const respuesta = await api.post(
                "/auth/restablecer-password",
                {
                    token,
                    password
                }
            );

            setMensaje(respuesta.data.mensaje);

            setPassword("");
            setConfirmarPassword("");

            setTimeout(() => {
                navigate("/login");
            }, 2500);

        } catch (error) {

            setError(
                error.response?.data?.mensaje ||
                "No se pudo actualizar la contraseña."
            );

        } finally {

            setCargando(false);

        }

    };

    return (

        <div className="min-h-[75vh] flex items-center justify-center bg-blue-50 px-4 py-12">

            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">

                <div className="text-center mb-8">

                    <div className="bg-blue-100 text-blue-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <LockKeyhole size={30} />
                    </div>

                    <h1 className="text-2xl font-bold text-blue-950">
                        Nueva contraseña
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Ingresa tu nueva contraseña para recuperar el acceso a tu cuenta.
                    </p>

                </div>

                {!token ? (

                    <div className="text-center">

                        <p className="text-red-600 mb-5">
                            El enlace de recuperación no es válido.
                        </p>

                        <Link
                            to="/recuperar-password"
                            className="text-blue-700 font-semibold hover:underline"
                        >
                            Solicitar otro enlace
                        </Link>

                    </div>

                ) : (

                    <form onSubmit={cambiarPassword} className="space-y-5">

                        <div>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Nueva contraseña
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Mínimo 8 caracteres"
                                minLength={8}
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Confirmar contraseña
                            </label>

                            <input
                                type="password"
                                value={confirmarPassword}
                                onChange={(e) => setConfirmarPassword(e.target.value)}
                                placeholder="Repite tu contraseña"
                                minLength={8}
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                        {error && (
                            <p className="text-red-600 text-sm text-center">
                                {error}
                            </p>
                        )}

                        {mensaje && (
                            <p className="text-green-700 text-sm text-center">
                                {mensaje}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={cargando}
                            className="w-full bg-blue-900 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-50"
                        >
                            {cargando ? "Actualizando..." : "Cambiar contraseña"}
                        </button>

                    </form>

                )}

                <div className="text-center mt-6">

                    <Link
                        to="/login"
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-800"
                    >
                        <ArrowLeft size={16} />
                        Volver al inicio de sesión
                    </Link>

                </div>

            </div>

        </div>

    );

}

export default RestablecerPassword;
