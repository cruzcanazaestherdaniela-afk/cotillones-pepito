
import React, { useEffect, useState } from "react";
import { Pencil, Trash2, X, Eye } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function AdminCotizaciones() {

    const { usuario } = useAuth();

    const [cotizaciones, setCotizaciones] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");
    const [editando, setEditando] = useState(null);
    const [seleccionada, setSeleccionada] = useState(null);

    const formularioInicial = {
        tipo: "",
        modelo: "",
        nombre: "",
        telefono: "",
        cantidad: "",
        diseno: "",
        fecha: "",
        comentarios: ""
    };

    const [formulario, setFormulario] = useState(formularioInicial);

    const configuracion = {
        headers: {
            Authorization: `Bearer ${usuario.token}`
        }
    };

    async function cargarCotizaciones() {

        try {

            setCargando(true);

            const respuesta = await api.get(
                "/cotizaciones",
                configuracion
            );

            setCotizaciones(respuesta.data);

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudieron cargar las cotizaciones."
            );

        } finally {
            setCargando(false);
        }

    }

    useEffect(() => {
        cargarCotizaciones();
    }, []);

    // CONTROLAR LOS CAMPOS
    function manejarCambio(e) {

        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });

    }

    function editarCotizacion(cotizacion) {

        setEditando(cotizacion.id);

        setFormulario({
            tipo: cotizacion.tipo || "",
            modelo: cotizacion.modelo || "",
            nombre: cotizacion.nombre || "",
            telefono: cotizacion.telefono || "",
            cantidad: cotizacion.cantidad || "",
            diseno: cotizacion.diseno || "",
            fecha: cotizacion.fecha_entrega
                ? String(cotizacion.fecha_entrega).slice(0, 10)
                : "",
            comentarios: cotizacion.comentarios || ""
        });

        setMensaje("");
        setSeleccionada(null);

    }

    async function guardarCotizacion(e) {

        e.preventDefault();
        setMensaje("");

        if (
            formulario.nombre.trim().length < 3 ||
            !/^[0-9]{7,15}$/.test(formulario.telefono) ||
            Number(formulario.cantidad) <= 0 ||
            formulario.diseno.trim() === ""
        ) {

            setMensaje("Revisa los datos de la cotización.");
            return;

        }

        const datos = {
            ...formulario,
            nombre: formulario.nombre.trim(),
            cantidad: Number(formulario.cantidad)
        };

        try {

            await api.patch(
                `/cotizaciones/${editando}`,
                datos,
                configuracion
            );

            setMensaje("Cotización actualizada correctamente.");

            setEditando(null);
            setFormulario(formularioInicial);

            await cargarCotizaciones();

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudo actualizar la cotización."
            );

        }

    }

    async function eliminarCotizacion(id) {

        const confirmar = window.confirm(
            "¿Estás seguro de que deseas eliminar esta cotización?"
        );

        if (!confirmar) return;

        try {

            await api.delete(
                `/cotizaciones/${id}`,
                configuracion
            );

            setMensaje("Cotización eliminada correctamente.");

            if (seleccionada?.id === id) {
                setSeleccionada(null);
            }

            await cargarCotizaciones();

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudo eliminar la cotización."
            );

        }

    }

    function cancelarEdicion() {

        setEditando(null);
        setFormulario(formularioInicial);

    }

    function direccionImagen(imagen) {

        if (!imagen) return "";

        if (imagen.startsWith("http")) return imagen;

        return `http://localhost:3001${imagen}`;

    }

    return (

        <main className="max-w-7xl mx-auto px-6 py-10">

            <div className="mb-8">

                <h1 className="text-3xl font-bold text-blue-950">
                    Administración de cotizaciones
                </h1>

                <p className="text-gray-600 mt-2">
                    Revisa y administra las solicitudes de pedidos personalizados.
                </p>

            </div>


            {mensaje && (

                <div className="mb-6 p-4 rounded-lg bg-blue-50 text-blue-900">
                    {mensaje}
                </div>

            )}

            <section className="bg-white rounded-xl shadow-md overflow-hidden">

                <div className="p-5 border-b">

                    <h2 className="text-xl font-bold text-blue-950">
                        Solicitudes recibidas
                    </h2>

                </div>

                {cargando ? (

                    <p className="p-6 text-gray-600">
                        Cargando cotizaciones...
                    </p>

                ) : cotizaciones.length === 0 ? (

                    <p className="p-6 text-gray-600">
                        No hay solicitudes registradas.
                    </p>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-blue-50">

                                <tr>
                                    <th className="p-4">Cliente</th>
                                    <th className="p-4">Pedido</th>
                                    <th className="p-4">Cantidad</th>
                                    <th className="p-4">Fecha</th>
                                    <th className="p-4">Acciones</th>
                                </tr>

                            </thead>

                            <tbody>

                                {cotizaciones.map((cotizacion) => (

                                    <React.Fragment key={cotizacion.id}>

                                        <tr className="border-t">

                                            <td className="p-4">

                                                <p className="font-semibold">
                                                    {cotizacion.nombre}
                                                </p>

                                                <p className="text-sm text-gray-500">
                                                    {cotizacion.telefono}
                                                </p>

                                            </td>

                                            <td className="p-4">

                                                <p className="font-medium">
                                                    {cotizacion.modelo}
                                                </p>

                                                <p className="text-sm text-gray-500">
                                                    {cotizacion.tipo}
                                                </p>

                                            </td>

                                            <td className="p-4">
                                                {cotizacion.cantidad}
                                            </td>

                                            <td className="p-4">
                                                {cotizacion.fecha_entrega
                                                    ? String(cotizacion.fecha_entrega).slice(0, 10)
                                                    : "No especificada"}
                                            </td>

                                            <td className="p-4">

                                                <div className="flex gap-3">

                                                    <button
                                                        onClick={() => setSeleccionada(
                                                            seleccionada?.id === cotizacion.id
                                                                ? null
                                                                : cotizacion
                                                        )}
                                                        className="text-blue-700 hover:text-blue-900"
                                                        title="Ver detalles"
                                                    >
                                                        <Eye size={20} />
                                                    </button>

                                                    <button
                                                        onClick={() => editarCotizacion(cotizacion)}
                                                        className="text-blue-700 hover:text-blue-900"
                                                        title="Editar"
                                                    >
                                                        <Pencil size={20} />
                                                    </button>

                                                    <button
                                                        onClick={() => eliminarCotizacion(cotizacion.id)}
                                                        className="text-red-600 hover:text-red-800"
                                                        title="Eliminar"
                                                    >
                                                        <Trash2 size={20} />
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>


                                        {seleccionada?.id === cotizacion.id && (

                                            <tr>

                                                <td colSpan="5" className="p-5 bg-blue-50">

                                                    <div className="bg-white rounded-xl border p-6">

                                                        <h3 className="text-xl font-bold text-blue-950 mb-4">
                                                            Detalles de la solicitud
                                                        </h3>

                                                        <p>
                                                            <strong>Diseño solicitado:</strong>
                                                        </p>

                                                        <p className="text-gray-700 mb-4">
                                                            {cotizacion.diseno}
                                                        </p>

                                                        <p>
                                                            <strong>Comentarios:</strong>
                                                        </p>

                                                        <p className="text-gray-700 mb-4">
                                                            {cotizacion.comentarios || "Sin comentarios"}
                                                        </p>

                                                        <p>
                                                            <strong>Fecha de solicitud:</strong>{" "}
                                                            {String(cotizacion.creado)}
                                                        </p>

                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">

                                                            {cotizacion.imagen && (

                                                                <div>

                                                                    <p className="font-semibold mb-2">
                                                                        Imagen del diseño
                                                                    </p>

                                                                    <img
                                                                        src={direccionImagen(cotizacion.imagen)}
                                                                        alt="Diseño de referencia"
                                                                        className="w-full max-w-sm h-64 object-contain rounded-lg border"
                                                                    />

                                                                </div>

                                                            )}

                                                            {cotizacion.imagen_adicional && (

                                                                <div>

                                                                    <p className="font-semibold mb-2">
                                                                        Imagen adicional
                                                                    </p>

                                                                    <img
                                                                        src={direccionImagen(cotizacion.imagen_adicional)}
                                                                        alt="Imagen adicional"
                                                                        className="w-full max-w-sm h-64 object-contain rounded-lg border"
                                                                    />

                                                                </div>

                                                            )}

                                                        </div>

                                                    </div>

                                                </td>

                                            </tr>

                                        )}

                                        {/* FORMULARIO DE EDICIÓN */}

                                        {editando === cotizacion.id && (

                                            <tr>

                                                <td colSpan="5" className="p-5 bg-blue-50">

                                                    <div className="bg-white rounded-xl border p-6">

                                                        <div className="flex justify-between items-center mb-6">

                                                            <h3 className="text-xl font-bold text-blue-950">
                                                                Editar cotización
                                                            </h3>

                                                            <button
                                                                onClick={cancelarEdicion}
                                                                className="text-gray-500 hover:text-red-600"
                                                            >
                                                                <X size={24} />
                                                            </button>

                                                        </div>

                                                        <form onSubmit={guardarCotizacion}>

                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                                                <div>
                                                                    <label className="block mb-2 font-medium">Nombre del cliente</label>
                                                                    <input
                                                                        name="nombre"
                                                                        value={formulario.nombre}
                                                                        onChange={manejarCambio}
                                                                        className="w-full border rounded-lg p-3"
                                                                        required
                                                                    />
                                                                </div>

                                                                <div>
                                                                    <label className="block mb-2 font-medium">Teléfono</label>
                                                                    <input
                                                                        name="telefono"
                                                                        value={formulario.telefono}
                                                                        onChange={manejarCambio}
                                                                        className="w-full border rounded-lg p-3"
                                                                        required
                                                                    />
                                                                </div>

                                                                <div>
                                                                    <label className="block mb-2 font-medium">Tipo de pedido</label>
                                                                    <input
                                                                        name="tipo"
                                                                        value={formulario.tipo}
                                                                        onChange={manejarCambio}
                                                                        className="w-full border rounded-lg p-3"
                                                                        required
                                                                    />
                                                                </div>

                                                                <div>
                                                                    <label className="block mb-2 font-medium">Modelo</label>
                                                                    <input
                                                                        name="modelo"
                                                                        value={formulario.modelo}
                                                                        onChange={manejarCambio}
                                                                        className="w-full border rounded-lg p-3"
                                                                        required
                                                                    />
                                                                </div>

                                                                <div>
                                                                    <label className="block mb-2 font-medium">Cantidad</label>
                                                                    <input
                                                                        type="number"
                                                                        name="cantidad"
                                                                        value={formulario.cantidad}
                                                                        onChange={manejarCambio}
                                                                        min="1"
                                                                        step="1"
                                                                        className="w-full border rounded-lg p-3"
                                                                        required
                                                                    />
                                                                </div>

                                                                <div>
                                                                    <label className="block mb-2 font-medium">Fecha de entrega</label>
                                                                    <input
                                                                        type="date"
                                                                        name="fecha"
                                                                        value={formulario.fecha}
                                                                        onChange={manejarCambio}
                                                                        className="w-full border rounded-lg p-3"
                                                                    />
                                                                </div>

                                                                <div className="md:col-span-2">
                                                                    <label className="block mb-2 font-medium">Diseño solicitado</label>
                                                                    <textarea
                                                                        name="diseno"
                                                                        value={formulario.diseno}
                                                                        onChange={manejarCambio}
                                                                        rows="4"
                                                                        className="w-full border rounded-lg p-3"
                                                                        required
                                                                    />
                                                                </div>

                                                                <div className="md:col-span-2">
                                                                    <label className="block mb-2 font-medium">Comentarios</label>
                                                                    <textarea
                                                                        name="comentarios"
                                                                        value={formulario.comentarios}
                                                                        onChange={manejarCambio}
                                                                        rows="3"
                                                                        className="w-full border rounded-lg p-3"
                                                                    />
                                                                </div>

                                                            </div>

                                                            <div className="flex gap-3 mt-8">

                                                                <button
                                                                    type="submit"
                                                                    className="bg-blue-950 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
                                                                >
                                                                    Guardar cambios
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    onClick={cancelarEdicion}
                                                                    className="bg-gray-200 px-6 py-3 rounded-lg hover:bg-gray-300"
                                                                >
                                                                    Cancelar
                                                                </button>

                                                            </div>

                                                        </form>

                                                    </div>

                                                </td>

                                            </tr>

                                        )}

                                    </React.Fragment>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

        </main>

    );

}

export default AdminCotizaciones;
