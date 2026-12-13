import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";

import {
    modelosPedidos,
    nombresTiposPedido
} from "../data/modelosPedidos";

function CotizacionPedido() {

    const { tipo, modelo } = useParams();

    const listaModelos = modelosPedidos[tipo];

    const modeloSeleccionado = listaModelos?.find(
        (elemento) => elemento.slug === modelo
    );

    const nombreTipo = nombresTiposPedido[tipo];

    const [nombre, setNombre] = useState("");
    const [telefono, setTelefono] = useState("");
    const [cantidad, setCantidad] = useState("");
    const [diseno, setDiseno] = useState("");
    const [fecha, setFecha] = useState("");
    const [comentarios, setComentarios] = useState("");
    const [imagen, setImagen] = useState(null);
    const [imagenAdicional, setImagenAdicional] = useState(null);
    const [mensaje, setMensaje] = useState("");

    if (!modeloSeleccionado) {

        return (
            <main className="text-center py-20 bg-amber-50 min-h-screen">

                <h1 className="text-2xl font-bold text-blue-800">
                    Modelo no encontrado
                </h1>

                <Link
                    to="/pedidos"
                    className="text-red-500 underline mt-4 inline-block"
                >
                    Volver a pedidos
                </Link>

            </main>
        );

    }

    function leerImagen(archivo) {
        if (!archivo) return null;
        return new Promise((resolve, reject) => {
            const lector = new FileReader();
            lector.onload = () => resolve(lector.result);
            lector.onerror = reject;
            lector.readAsDataURL(archivo);
        });
    }

    async function manejarEnvio(e) {

        e.preventDefault();

        if (Number(cantidad) <= 0) {
            setMensaje("La cantidad debe ser mayor que cero.");
            return;
        }

        if (!/^[0-9]{7,15}$/.test(telefono)) {
            setMensaje("Ingresa un número de teléfono válido.");
            return;
        }

        try {
            const respuesta = await fetch("http://localhost:3001/api/cotizaciones", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    tipo, modelo, nombre, telefono, cantidad, diseno, fecha, comentarios,
                    imagen: await leerImagen(imagen),
                    imagenAdicional: await leerImagen(imagenAdicional)
                })
            });
            const datos = await respuesta.json();
            setMensaje(datos.mensaje);
        } catch {
            setMensaje("No se pudo conectar con el servidor.");
        }

    }

    return (

        <main className="min-h-screen bg-white px-5 py-10">

            <div className="max-w-4xl mx-auto">

                <Link
                    to={`/pedidos/${tipo}`}
                    className="flex items-center gap-2 text-blue-700 font-semibold mb-8"
                >
                    <ArrowLeft size={20} />
                    Volver a modelos
                </Link>

                <div className="bg-white rounded-2xl p-5 mb-8 flex flex-col sm:flex-row gap-5 items-center shadow-sm border border-amber-100">

                    <img
                        src={modeloSeleccionado.imagen}
                        alt={modeloSeleccionado.nombre}
                        className="w-full sm:w-40 h-36 object-cover rounded-xl"
                    />

                    <div>

                        <p className="text-sm font-bold text-red-500">
                            {nombreTipo}
                        </p>

                        <h1 className="text-2xl font-bold text-blue-800 mt-1">
                            {modeloSeleccionado.nombre}
                        </h1>

                        <p className="text-gray-600 mt-2">
                            {modeloSeleccionado.descripcion}
                        </p>

                        <p className="text-sm text-gray-600 mt-2">
                            <strong>Material de referencia:</strong> {modeloSeleccionado.material}
                        </p>

                    </div>

                </div>

                <div className="mb-7">

                    <h2 className="text-3xl font-bold text-blue-800">
                        Solicitar cotización
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Completa los datos para que podamos preparar tu pedido.
                    </p>

                </div>

                <form
                    onSubmit={manejarEnvio}
                    className="max-w-2xl mx-auto bg-blue-200 shadow-md border border-amber-100 rounded-2xl p-6 md:p-7 space-y-6"
                >

                    <div>

                        <h3 className="text-xl font-bold text-blue-800 mb-4">
                            Datos del cliente
                        </h3>

                        <label className="block font-semibold text-blue-900 mb-2">
                            Nombre completo
                        </label>

                        <input
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder="Ingresa tu nombre"
                            required
                            minLength={3}
                            className="w-full border rounded-xl p-3 outline-none focus:border-blue-500"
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
                            className="w-full border rounded-xl p-3 outline-none focus:border-blue-500"
                        />

                    </div>

                    <div className="border-t pt-6">

                        <h3 className="text-xl font-bold text-blue-800 mb-4">
                            Características del pedido
                        </h3>

                        <label className="block font-semibold text-blue-900 mb-2">
                            {tipo === "mochilas"
                                ? "Cantidad de docenas"
                                : tipo === "pinatas"
                                    ? "Cantidad de piñatas"
                                    : "Cantidad de murales"}
                        </label>

                        <input
                            type="number"
                            min="1"
                            step="1"
                            value={cantidad}
                            onChange={(e) => setCantidad(e.target.value)}
                            placeholder="Ingresa la cantidad"
                            required
                            className="w-full border rounded-xl p-3 outline-none focus:border-blue-500"
                        />

                    </div>

                    <div>

                        <label className="block font-semibold text-blue-900 mb-2">
                            Describe el diseño que deseas
                        </label>

                        <textarea
                            value={diseno}
                            onChange={(e) => setDiseno(e.target.value)}
                            placeholder="Describe colores, personajes, nombres y otros detalles..."
                            required
                            rows={4}
                            className="w-full border rounded-xl p-3 outline-none focus:border-blue-500"
                        />

                    </div>

                    <div className="border-t pt-6">

                        <h3 className="text-xl font-bold text-blue-800 mb-4">
                            Imágenes de referencia
                        </h3>

                        <div>

                            <label className="block font-semibold text-blue-900 mb-2">
                                Imagen del diseño (opcional)
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImagen(e.target.files[0])}
                                className="w-full border rounded-xl p-3"
                            />

                            {imagen && (
                                <p className="text-sm text-green-700 mt-2">
                                    Archivo seleccionado: {imagen.name}
                                </p>
                            )}

                        </div>

                        <div className="mt-5">

                            <label className="block font-semibold text-blue-900 mb-2">
                                Fotografía adicional (opcional)
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImagenAdicional(e.target.files[0])}
                                className="w-full border rounded-xl p-3"
                            />

                            {imagenAdicional && (
                                <p className="text-sm text-green-700 mt-2">
                                    Archivo seleccionado: {imagenAdicional.name}
                                </p>
                            )}

                        </div>

                    </div>

                    <div className="border-t pt-6">

                        <label className="block font-semibold text-blue-900 mb-2">
                            Fecha deseada de entrega
                        </label>

                        <input
                            type="date"
                            value={fecha}
                            onChange={(e) => setFecha(e.target.value)}
                            min={new Date().toLocaleDateString("en-CA")}
                            className="w-full border rounded-xl p-3"
                        />

                        <p className="text-xs text-gray-500 mt-2">
                            La fecha solicitada deberá ser confirmada por el personal.
                        </p>

                    </div>

                    <div>

                        <label className="block font-semibold text-blue-900 mb-2">
                            Comentarios adicionales
                        </label>

                        <textarea
                            value={comentarios}
                            onChange={(e) => setComentarios(e.target.value)}
                            placeholder="Escribe cualquier detalle adicional..."
                            rows={3}
                            className="w-full border rounded-xl p-3 outline-none focus:border-blue-500"
                        />

                    </div>

                    {mensaje && (
                        <div className="bg-blue-50 text-blue-800 p-4 rounded-xl">
                            {mensaje}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold py-3 rounded-xl transition"
                    >
                        <Send size={19} />
                        Preparar solicitud
                    </button>

                </form>

            </div>

        </main>

    );

}

export default CotizacionPedido;
