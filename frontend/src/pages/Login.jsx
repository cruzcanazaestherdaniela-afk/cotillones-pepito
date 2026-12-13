
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
    CircleUserRound,
    Eye,
    EyeOff,
    PartyPopper,
    Gift,
    Sparkles,
    RefreshCw
} from "lucide-react";
import api from "../services/api";

function Login() {

    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [mensaje, setMensaje] = useState("");

    const [captchaId, setCaptchaId] = useState("");
    const [imagenCaptcha, setImagenCaptcha] = useState("");
    const [respuestaCaptcha, setRespuestaCaptcha] = useState("");

    // Tiempo restante del bloqueo
    const [segundosBloqueo, setSegundosBloqueo] = useState(null);

    // Hora exacta en la que termina el bloqueo
    const [finBloqueo, setFinBloqueo] = useState(null);

    const { iniciarSesion } = useAuth();
    const navigate = useNavigate();

    // CARGAR CAPTCHA
    async function cargarCaptcha() {

        try {

            const respuesta = await api.get("/auth/captcha");

            setCaptchaId(respuesta.data.captchaId);
            setImagenCaptcha(respuesta.data.imagen);
            setRespuestaCaptcha("");

        } catch (error) {

            console.error("Error al cargar CAPTCHA:", error);

            setMensaje("No se pudo cargar el CAPTCHA. Intenta nuevamente.");

        }

    }

    useEffect(() => {
        cargarCaptcha();
    }, []);

    // CONTADOR
    useEffect(() => {

        if (finBloqueo === null) {
            return;
        }

        function actualizarContador() {

            const tiempoActual = Date.now();

            const diferencia = finBloqueo - tiempoActual;

            const restantes = Math.max(
                0,
                Math.ceil(diferencia / 1000)
            );

            setSegundosBloqueo(restantes);

        }

        actualizarContador();

        const intervalo = setInterval(() => {
            actualizarContador();
        }, 1000);

        return () => clearInterval(intervalo);

    }, [finBloqueo]);

    function obtenerTiempo() {

        const minutos = Math.floor(segundosBloqueo / 60);
        const segundos = segundosBloqueo % 60;

        return (
            String(minutos).padStart(2, "0") +
            ":" +
            String(segundos).padStart(2, "0")
        );

    }

    // INICIAR SESIÓN
    async function manejarLogin(e) {

        e.preventDefault();

        setMensaje("");

        if (segundosBloqueo > 0) {
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            setMensaje("Ingresa un correo electrónico válido.");
            return;
        }

        if (password.trim() === "") {
            setMensaje("Ingresa tu contraseña.");
            return;
        }

        if (!respuestaCaptcha.trim()) {
            setMensaje("Escribe el código de verificación.");
            return;
        }

        try {

            const respuesta = await api.post("/auth/login", {
                correo,
                password,
                captchaId,
                captchaRespuesta: respuestaCaptcha
            });

            const datos = respuesta.data;

            // Si el inicio de sesión es correcto, quitar el contador
            setSegundosBloqueo(null);
            setFinBloqueo(null);

            iniciarSesion({
                ...datos.usuario,
                token: datos.token
            });

            if (datos.usuario.rol === "admin") {
                navigate("/admin");
            } else {
                navigate("/");
            }

        } catch (error) {

            if (error.response) {

                const datosError = error.response.data;

                setMensaje(
                    datosError?.mensaje ||
                    "Ocurrió un error al iniciar sesión."
                );

                // SI EL SERVIDOR INDICA QUE LA CUENTA ESTA BLOQUEADA
                if (
                    error.response.status === 423 &&
                    datosError?.segundosRestantes !== undefined
                ) {

                    const segundos = Math.max(
                        0,
                        Number(datosError.segundosRestantes)
                    );

                    setSegundosBloqueo(segundos);

                    // Guardar la hora exacta en que terminará el bloqueo
                    setFinBloqueo(
                        Date.now() + segundos * 1000
                    );

                }

                await cargarCaptcha();

            } else {

                setMensaje(
                    "No se pudo conectar con el servidor. Verifica tu conexión."
                );

            }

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
                            className="w-50 h-50 object-contain rounded-full p-1 mb-6 shadow-lg"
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

                <section className="flex items-center justify-center p-8 md:p-12 lg:p-14">

                    <div className="w-full max-w-sm mx-auto">

                        <div className="text-center mb-9">

                            <div className="w-16 h-16 bg-yellow-100 text-blue-700 rounded-full flex items-center justify-center mx-auto mb-5">
                                <CircleUserRound size={40} />
                            </div>

                            <h1 className="text-3xl font-bold text-blue-800">
                                Iniciar sesión
                            </h1>

                            <p className="text-gray-500 mt-3">
                                Ingresa a tu cuenta de Cotillones Pepito.
                            </p>

                        </div>

                        <form onSubmit={manejarLogin} className="space-y-6">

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
                                    disabled={segundosBloqueo > 0}
                                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition disabled:bg-gray-100"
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
                                        placeholder="Ingresa tu contraseña"
                                        required
                                        disabled={segundosBloqueo > 0}
                                        className="w-full border border-gray-300 rounded-xl p-3 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition disabled:bg-gray-100"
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

                            </div>

                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">

                                <label className="block font-semibold text-blue-900 mb-3">
                                    Verificación de seguridad
                                </label>

                                <p className="text-sm text-gray-600 mb-3">
                                    Escribe los seis caracteres que aparecen en la imagen.
                                </p>

                                <div className="flex items-center gap-2 mb-4">

                                    {imagenCaptcha ? (

                                        <img
                                            src={imagenCaptcha}
                                            alt="Código CAPTCHA"
                                            className="w-[280px] h-[75px] flex-none object-fill border border-blue-200 rounded-lg bg-blue-50"
                                        />

                                    ) : (

                                        <div className="w-[280px] h-[75px] flex-none flex items-center justify-center bg-white border border-blue-200 rounded-lg text-gray-500 text-sm">
                                            Cargando CAPTCHA...
                                        </div>

                                    )}

                                    <button
                                        type="button"
                                        onClick={cargarCaptcha}
                                        disabled={segundosBloqueo > 0}
                                        className="w-12 h-12 flex-none flex items-center justify-center rounded-xl bg-white text-blue-700 border border-blue-200 hover:bg-blue-100 transition disabled:opacity-50"
                                        title="Generar otro código"
                                        aria-label="Generar otro CAPTCHA"
                                    >
                                        <RefreshCw size={20} />
                                    </button>

                                </div>

                                <input
                                    type="text"
                                    value={respuestaCaptcha}
                                    onChange={(e) => setRespuestaCaptcha(e.target.value.toUpperCase())}
                                    placeholder="Escribe el código"
                                    maxLength={6}
                                    autoComplete="off"
                                    required
                                    disabled={segundosBloqueo > 0}
                                    className="w-full border border-gray-300 rounded-xl p-3 uppercase outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition disabled:bg-gray-100"
                                />

                            </div>

                            <div className="text-right">

                                <Link
                                    to="/recuperar-password"
                                    className="text-sm text-blue-700 hover:underline"
                                >
                                    ¿Olvidaste tu contraseña?
                                </Link>

                            </div>

                            {mensaje && (
                                <div className="bg-blue-50 text-blue-800 p-4 rounded-xl text-sm">
                                    {mensaje}
                                </div>
                            )}

                            {/* CONTADOR VISUAL DEL BLOQUEO */}
                            {segundosBloqueo > 0 && (

                                <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-center">

                                    <p className="text-red-700 font-semibold mb-2">
                                        Cuenta bloqueada temporalmente
                                    </p>

                                    <p className="text-gray-600 text-sm mb-3">
                                        Podrás intentar iniciar sesión nuevamente en:
                                    </p>

                                    <p className="text-4xl font-extrabold text-red-600 tabular-nums">
                                        {obtenerTiempo()}
                                    </p>

                                </div>

                            )}

                            {segundosBloqueo === 0 && (

                                <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-center text-green-700 text-sm font-semibold">
                                    El tiempo de bloqueo terminó. Ya puedes intentar iniciar sesión.
                                </div>

                            )}

                            <button
                                type="submit"
                                disabled={segundosBloqueo > 0}
                                className="w-full bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold py-3 rounded-xl transition shadow-sm disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
                            >
                                {segundosBloqueo > 0
                                    ? "Cuenta bloqueada"
                                    : "Iniciar sesión"}
                            </button>

                        </form>

                        <p className="text-center text-gray-600 mt-8">
                            ¿Todavía no tienes cuenta?{" "}
                            <Link
                                to="/registro"
                                className="text-blue-700 font-bold hover:underline"
                            >
                                Regístrate
                            </Link>
                        </p>

                    </div>

                </section>

            </div>

        </main>

    );

}

export default Login;
