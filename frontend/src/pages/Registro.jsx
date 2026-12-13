
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    UserPlus,
    Eye,
    EyeOff,
    PartyPopper,
    Gift,
    Sparkles
} from "lucide-react";

function Registro() {

    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [telefono, setTelefono] = useState("");
    const [password, setPassword] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");

    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [mensaje, setMensaje] = useState("");

    let nivelSeguridad = 0;

    if (password.length >= 8) nivelSeguridad++;
    if (/[A-Z]/.test(password)) nivelSeguridad++;
    if (/[a-z]/.test(password)) nivelSeguridad++;
    if (/[0-9]/.test(password)) nivelSeguridad++;
    if (/[^A-Za-z0-9]/.test(password)) nivelSeguridad++;

    let nivelTexto = "Débil";

    if (nivelSeguridad >= 3) {
        nivelTexto = "Intermedia";
    }

    if (nivelSeguridad >= 4) {
        nivelTexto = "Fuerte";
    }

    async function manejarRegistro(e) {

        e.preventDefault();

        setMensaje("");

        if (nombre.trim().length < 3) {
            setMensaje("El nombre debe tener al menos 3 caracteres.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            setMensaje("Ingresa un correo electrónico válido.");
            return;
        }

        if (!/^[0-9]{7,15}$/.test(telefono)) {
            setMensaje("Ingresa un número de teléfono válido.");
            return;
        }

        if (nivelSeguridad < 4) {
            setMensaje("La contraseña debe cumplir al menos 4 requisitos de seguridad.");
            return;
        }

        if (password !== confirmarPassword) {
            setMensaje("Las contraseñas no coinciden.");
            return;
        }

        try {
            const respuesta = await fetch("http://localhost:3001/api/auth/registro", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre, correo, telefono, password })
            });
            const datos = await respuesta.json();
            setMensaje(datos.mensaje);
        } catch {
            setMensaje("No se pudo conectar con el servidor.");
        }

    }

    return (

        <main className="min-h-[75vh] bg-blue-50 flex items-center justify-center px-5 py-12">

            <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">


                <section className="relative bg-gradient-to-br from-blue-700 to-blue-950 text-white p-8 md:p-10 flex flex-col items-center justify-center text-center overflow-hidden">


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


                    <div className="relative z-10 w-full flex flex-col items-center text-center">

                        <img
                            src="/IMG/logo.jpg"
                            alt="Cotillones Pepito"
                            className="block w-50 h-50 object-contain rounded-full p-1 mb-6 mx-auto shadow-lg"
                        />

                        <h2 className="text-3xl font-extrabold mb-4">
                            ¡Celebremos juntos!
                        </h2>

                        <p className="text-blue-100 leading-relaxed max-w-sm mx-auto">
                            Todo lo que necesitas para hacer especiales tus momentos.
                            Encuentra decoraciones, productos y detalles para cada celebración.
                        </p>

                        <div className="flex justify-center gap-3 mt-8">
                            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                            <span className="w-3 h-3 rounded-full bg-white"></span>
                            <span className="w-3 h-3 rounded-full bg-red-400"></span>
                        </div>

                    </div>

                </section>



                <section className="flex items-center justify-center p-8 md:p-10 lg:p-12">

                    <div className="w-full max-w-sm mx-auto">

                        <div className="text-center mb-7">

                            <div className="w-16 h-16 bg-yellow-100 text-blue-700 rounded-full flex items-center justify-center mx-auto mb-5">

                                <UserPlus size={32} />

                            </div>

                            <h1 className="text-3xl font-bold text-blue-800">
                                Crear cuenta
                            </h1>

                            <p className="text-gray-500 mt-3">
                                Regístrate para disfrutar de nuestros productos.
                            </p>

                        </div>

                        <form onSubmit={manejarRegistro} className="space-y-4">

                            <div>

                                <label className="block font-semibold text-blue-900 mb-2">
                                    Nombre completo
                                </label>

                                <input
                                    type="text"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)}
                                    placeholder="Tu nombre completo"
                                    required
                                    minLength={3}
                                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                />

                            </div>

                            <div>

                                <label className="block font-semibold text-blue-900 mb-2">
                                    Correo electrónico
                                </label>

                                <input
                                    type="email"
                                    value={correo}
                                    onChange={(e) => setCorreo(e.target.value)}
                                    placeholder="ejemplo@correo.com"
                                    required
                                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                />

                            </div>

                            <div>

                                <label className="block font-semibold text-blue-900 mb-2">
                                    Número de teléfono
                                </label>

                                <input
                                    type="tel"
                                    value={telefono}
                                    onChange={(e) => setTelefono(e.target.value)}
                                    placeholder="Ej. 70000000"
                                    required
                                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                />

                            </div>

                            <div>

                                <label className="block font-semibold text-blue-900 mb-2">
                                    Contraseña
                                </label>

                                <div className="relative">

                                    <input
                                        type={mostrarPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Crea una contraseña segura"
                                        required
                                        className="w-full border border-gray-300 rounded-xl p-3 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setMostrarPassword(!mostrarPassword)}
                                        className="absolute right-3 top-3 text-gray-500 hover:text-blue-700"
                                        aria-label="Mostrar u ocultar contraseña"
                                    >
                                        {mostrarPassword ? <EyeOff /> : <Eye />}
                                    </button>

                                </div>

                                {/* INDICADOR DE SEGURIDAD */}

                                <div className="mt-3">

                                    <div className="flex gap-1 h-2">

                                        {[1, 2, 3, 4, 5].map((numero) => (

                                            <div
                                                key={numero}
                                                className={`flex-1 rounded-full ${nivelSeguridad >= numero
                                                    ? "bg-green-500"
                                                    : "bg-gray-200"
                                                    }`}
                                            />

                                        ))}

                                    </div>

                                    <p className="text-xs text-gray-500 mt-2">
                                        Seguridad: {nivelTexto} ({nivelSeguridad} de 5 requisitos).
                                    </p>

                                    <ul className="text-xs text-gray-500 mt-2 space-y-1">

                                        <li className={password.length >= 8 ? "text-green-700" : ""}>
                                            • Mínimo 8 caracteres
                                        </li>

                                        <li className={/[A-Z]/.test(password) ? "text-green-700" : ""}>
                                            • Una letra mayúscula
                                        </li>

                                        <li className={/[a-z]/.test(password) ? "text-green-700" : ""}>
                                            • Una letra minúscula
                                        </li>

                                        <li className={/[0-9]/.test(password) ? "text-green-700" : ""}>
                                            • Un número
                                        </li>

                                        <li className={/[^A-Za-z0-9]/.test(password) ? "text-green-700" : ""}>
                                            • Un carácter especial
                                        </li>

                                    </ul>

                                </div>

                            </div>

                            <div>

                                <label className="block font-semibold text-blue-900 mb-2">
                                    Confirmar contraseña
                                </label>

                                <input
                                    type="password"
                                    value={confirmarPassword}
                                    onChange={(e) => setConfirmarPassword(e.target.value)}
                                    placeholder="Repite tu contraseña"
                                    required
                                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                />

                            </div>

                            {mensaje && (

                                <div className="bg-blue-50 text-blue-800 p-4 rounded-xl text-sm">
                                    {mensaje}
                                </div>

                            )}

                            <button
                                type="submit"
                                className="w-full bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold py-3 rounded-xl transition shadow-sm"
                            >
                                Crear mi cuenta
                            </button>

                        </form>

                        <p className="text-center text-gray-600 mt-7">

                            ¿Ya tienes una cuenta?{" "}

                            <Link
                                to="/login"
                                className="text-blue-700 font-bold hover:underline"
                            >
                                Inicia sesión
                            </Link>

                        </p>

                    </div>

                </section>

            </div>

        </main>

    );

}

export default Registro;
