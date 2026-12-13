import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    Mail,
    Send,
    Gift,
    PartyPopper,
    Sparkles
} from "lucide-react";

import api from "../services/api";

function RecuperarPassword() {

    const [correo, setCorreo] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    async function manejarEnvio(evento) {

        evento.preventDefault();

        setMensaje("");
        setError("");

        const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!expresionCorreo.test(correo.trim())) {
            setError("Ingrese un correo electrónico válido.");
            return;
        }

        try {

            setCargando(true);

            const respuesta = await api.post(
                "/auth/recuperar-password",
                {
                    correo: correo.trim()
                }
            );

            setMensaje(respuesta.data.mensaje);

        } catch (error) {

            setError(
                error.response?.data?.mensaje ||
                "No se pudo enviar la solicitud. Intente nuevamente."
            );

        } finally {

            setCargando(false);

        }

    }

    return (
        <main className="min-h-[75vh] bg-blue-50 flex items-center justify-center px-4 py-12">

            <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

                <div className="bg-gradient-to-br from-blue-700 to-blue-950 text-white p-8 md:p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">

                    <Gift
                        size={55}
                        className="absolute top-10 left-8 text-yellow-300 opacity-30"
                    />

                    <PartyPopper
                        size={65}
                        className="absolute bottom-10 right-8 text-yellow-300 opacity-30"
                    />

                    <Sparkles
                        size={35}
                        className="absolute top-12 right-12 text-yellow-200 opacity-40"
                    />

                    <img
                        src="/IMG/logo.jpg"
                        alt="Cotillones Pepito"
                        className="w-50 h-50 object-contain rounded-full p-1 mb-6 shadow-lg"
                    />

                    <h2 className="text-3xl font-extrabold mb-4">
                        ¡Celebremos juntos!
                    </h2>

                    <p className="text-blue-100 leading-relaxed max-w-sm">
                        En Cotillones Pepito queremos acompañarte
                        en cada celebración. Recupera el acceso a
                        tu cuenta y sigue disfrutando de nuestros
                        productos y servicios.
                    </p>

                    <div className="flex gap-3 mt-8">
                        <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                        <span className="w-3 h-3 rounded-full bg-white"></span>
                        <span className="w-3 h-3 rounded-full bg-red-400"></span>
                    </div>

                </div>

                {/* PANEL DERECHO */}
                <div className="p-8 md:p-12 lg:p-14 flex flex-col justify-center">

                    <div className="max-w-sm w-full mx-auto">

                        {/* VOLVER */}
                        <Link
                            to="/login"
                            className="flex items-center gap-2 text-blue-700 font-semibold hover:text-red-500 transition mb-8"
                        >
                            <ArrowLeft size={18} />
                            Volver al inicio de sesión
                        </Link>

                        {/* ENCABEZADO */}
                        <div className="text-center mb-8">

                            <div className="bg-yellow-100 text-blue-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Mail size={30} />
                            </div>

                            <h1 className="text-2xl font-bold text-blue-800">
                                ¿Olvidaste tu contraseña?
                            </h1>

                            <p className="text-gray-600 mt-3 leading-relaxed">
                                No te preocupes. Ingresa el correo electrónico
                                que utilizaste para registrarte y te ayudaremos
                                a recuperar el acceso a tu cuenta.
                            </p>

                        </div>

                        {/* FORMULARIO */}
                        <form onSubmit={manejarEnvio} className="space-y-5">

                            <div>

                                <label className="block font-semibold text-gray-700 mb-2">
                                    Correo electrónico
                                </label>

                                <input
                                    type="email"
                                    value={correo}
                                    onChange={(evento) => setCorreo(evento.target.value)}
                                    placeholder="ejemplo@correo.com"
                                    required
                                    disabled={cargando}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                />

                            </div>

                            {/* MENSAJE DE ERROR */}
                            {error && (
                                <p className="text-red-600 bg-red-50 p-3 rounded-lg text-sm">
                                    {error}
                                </p>
                            )}

                            {/* MENSAJE DE ÉXITO */}
                            {mensaje && (
                                <p className="text-green-700 bg-green-50 p-3 rounded-lg text-sm">
                                    {mensaje}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={cargando}
                                className="w-full bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                <Send size={18} />
                                {cargando ? "Enviando..." : "Recuperar contraseña"}
                            </button>

                        </form>

                        {/* ENLACE INFERIOR */}
                        <p className="text-center text-sm text-gray-600 mt-7">
                            ¿Ya recuerdas tu contraseña?{" "}
                            <Link
                                to="/login"
                                className="text-blue-700 font-bold hover:text-red-500 transition"
                            >
                                Inicia sesión
                            </Link>
                        </p>

                    </div>

                </div>

            </div>

        </main>
    );
}

export default RecuperarPassword;
