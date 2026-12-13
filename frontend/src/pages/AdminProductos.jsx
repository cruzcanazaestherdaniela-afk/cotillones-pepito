import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Plus, X, Power } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function AdminProductos() {

    const { usuario } = useAuth();

    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");
    const [editando, setEditando] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    const formularioInicial = {
        nombre: "",
        categoria: "",
        material: "",
        precio: "",
        presentacion: "",
        tipoVenta: "",
        imagen: "",
        nuevo: false,
        masVendido: false
    };

    const [formulario, setFormulario] = useState(formularioInicial);

    const configuracion = {
        headers: {
            Authorization: `Bearer ${usuario.token}`
        }
    };

    async function cargarProductos() {

        try {
            setCargando(true);

            const respuesta = await api.get("/productos/admin/todos", configuracion);

            setProductos(respuesta.data);

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudieron cargar los productos."
            );

        } finally {
            setCargando(false);
        }

    }

    useEffect(() => {
        cargarProductos();
    }, []);

    function manejarCambio(e) {

        const { name, value, type, checked } = e.target;

        setFormulario({
            ...formulario,
            [name]: type === "checkbox" ? checked : value
        });

    }

    function nuevoProducto() {

        setEditando(null);
        setFormulario(formularioInicial);
        setMensaje("");
        setMostrarFormulario(true);

    }

    function editarProducto(producto) {

        setEditando(producto.id);

        setFormulario({
            nombre: producto.nombre || "",
            categoria: producto.categoria || "",
            material: producto.material || "",
            precio: producto.precio || "",
            presentacion: producto.presentacion || "",
            tipoVenta: producto.tipoVenta || "",
            imagen: producto.imagen || "",
            nuevo: Boolean(producto.nuevo),
            masVendido: Boolean(producto.masVendido)
        });

        setMensaje("");
        setMostrarFormulario(true);

    }

    async function guardarProducto(e) {

        e.preventDefault();
        setMensaje("");

        if (
            formulario.nombre.trim() === "" ||
            formulario.categoria.trim() === "" ||
            Number(formulario.precio) <= 0
        ) {
            setMensaje("Completa el nombre, la categoría y un precio válido.");
            return;
        }

        const datosProducto = {
            ...formulario,
            nombre: formulario.nombre.trim(),
            categoria: formulario.categoria.trim(),
            precio: Number(formulario.precio)
        };

        try {

            if (editando !== null) {

                await api.patch(
                    `/productos/${editando}`,
                    datosProducto,
                    configuracion
                );

                setMensaje("Producto actualizado correctamente.");

            } else {

                await api.post(
                    "/productos",
                    datosProducto,
                    configuracion
                );

                setMensaje("Producto registrado correctamente.");

            }

            setMostrarFormulario(false);
            setFormulario(formularioInicial);
            setEditando(null);

            await cargarProductos();

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudo guardar el producto."
            );

        }

    }

    async function eliminarProducto(id) {

        const confirmar = window.confirm(
            "¿Estás seguro de que deseas eliminar este producto?"
        );

        if (!confirmar) {
            return;
        }

        try {

            await api.delete(
                `/productos/${id}`,
                configuracion
            );

            setMensaje("Producto eliminado correctamente.");

            await cargarProductos();

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudo eliminar el producto."
            );

        }

    }

    async function cambiarEstadoProducto(producto) {

        const nuevoEstado = !producto.activo;

        const confirmar = window.confirm(
            nuevoEstado
                ? "¿Deseas volver a activar este producto?"
                : "¿Deseas inactivar este producto?"
        );

        if (!confirmar) {
            return;
        }

        try {

            await api.patch(
                `/productos/${producto.id}/estado`,
                { activo: nuevoEstado },
                configuracion
            );

            setMensaje(
                nuevoEstado
                    ? "Producto activado correctamente."
                    : "Producto inactivado correctamente."
            );

            await cargarProductos();

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudo cambiar el estado del producto."
            );

        }

    }

    function cancelarFormulario() {

        setMostrarFormulario(false);
        setEditando(null);
        setFormulario(formularioInicial);

    }

    return (

        <main className="max-w-7xl mx-auto px-6 py-10">

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-blue-950">
                        Administración de productos
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Registra, modifica y administra los productos de la tienda.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">

                    <Link
                        to="/admin"
                        className="bg-blue-950 text-white px-5 py-3 rounded-lg"
                    >
                        Productos
                    </Link>

                    <Link
                        to="/admin/combos"
                        className="bg-red-800 text-white px-5 py-3 rounded-lg hover:bg-red-700"
                    >
                        Combos
                    </Link>

                    <button
                        onClick={nuevoProducto}
                        className="flex items-center gap-2 bg-blue-950 text-white px-5 py-3 rounded-lg hover:bg-blue-800"
                    >
                        <Plus size={20} />
                        Nuevo producto
                    </button>

                </div>

            </div>

            {mensaje && (
                <div className="mb-6 p-4 rounded-lg bg-blue-50 text-blue-900">
                    {mensaje}
                </div>
            )}

            {mostrarFormulario && editando === null && (

                <section className="bg-white shadow-md rounded-xl p-6 mb-10 border">

                    <h2 className="text-xl font-bold text-blue-950 mb-6">
                        Registrar nuevo producto
                    </h2>

                    <form onSubmit={guardarProducto}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block mb-2 font-medium">Nombre *</label>
                                <input
                                    type="text"
                                    name="nombre"
                                    value={formulario.nombre}
                                    onChange={manejarCambio}
                                    className="w-full border rounded-lg p-3"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">Categoría *</label>
                                <input
                                    type="text"
                                    name="categoria"
                                    value={formulario.categoria}
                                    onChange={manejarCambio}
                                    className="w-full border rounded-lg p-3"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">Material</label>
                                <input
                                    type="text"
                                    name="material"
                                    value={formulario.material}
                                    onChange={manejarCambio}
                                    className="w-full border rounded-lg p-3"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">Precio *</label>
                                <input
                                    type="number"
                                    name="precio"
                                    value={formulario.precio}
                                    onChange={manejarCambio}
                                    min="0.01"
                                    step="0.01"
                                    className="w-full border rounded-lg p-3"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">Presentación</label>
                                <input
                                    type="text"
                                    name="presentacion"
                                    value={formulario.presentacion}
                                    onChange={manejarCambio}
                                    className="w-full border rounded-lg p-3"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">Tipo de venta</label>
                                <input
                                    type="text"
                                    name="tipoVenta"
                                    value={formulario.tipoVenta}
                                    onChange={manejarCambio}
                                    className="w-full border rounded-lg p-3"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block mb-2 font-medium">Imagen</label>
                                <input
                                    type="text"
                                    name="imagen"
                                    value={formulario.imagen}
                                    onChange={manejarCambio}
                                    className="w-full border rounded-lg p-3"
                                />
                            </div>

                        </div>

                        <div className="flex gap-6 mt-6">

                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    name="nuevo"
                                    checked={formulario.nuevo}
                                    onChange={manejarCambio}
                                />
                                Producto nuevo
                            </label>

                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    name="masVendido"
                                    checked={formulario.masVendido}
                                    onChange={manejarCambio}
                                />
                                Más vendido
                            </label>

                        </div>

                        <div className="flex gap-3 mt-8">

                            <button
                                type="submit"
                                className="bg-blue-950 text-white px-6 py-3 rounded-lg"
                            >
                                Registrar producto
                            </button>

                            <button
                                type="button"
                                onClick={cancelarFormulario}
                                className="bg-gray-200 px-6 py-3 rounded-lg"
                            >
                                Cancelar
                            </button>

                        </div>

                    </form>

                </section>

            )}

            <section className="bg-white rounded-xl shadow-md overflow-hidden">

                <div className="p-5 border-b">
                    <h2 className="text-xl font-bold text-blue-950">
                        Productos registrados
                    </h2>
                </div>

                {cargando ? (

                    <p className="p-6 text-gray-600">
                        Cargando productos...
                    </p>

                ) : productos.length === 0 ? (

                    <p className="p-6 text-gray-600">
                        No hay productos registrados.
                    </p>

                ) : (

                    <div className="overflow-x-auto">



                        <table className="w-full text-left">

                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-4">Producto</th>
                                    <th className="p-4">Categoría</th>
                                    <th className="p-4">Precio</th>
                                    <th className="p-4">Estado</th>
                                    <th className="p-4">Acciones</th>
                                </tr>
                            </thead>

                            <tbody>

                                {productos.map((producto) => (

                                    <React.Fragment key={producto.id}>

                                        <tr className={`border-t ${!producto.activo ? "bg-gray-50" : ""}`}>

                                            <td className="p-4">
                                                <div className="flex items-center gap-3">

                                                    {producto.imagen && (
                                                        <img
                                                            src={producto.imagen}
                                                            alt={producto.nombre}
                                                            className={`w-14 h-14 object-contain rounded ${!producto.activo ? "opacity-50" : ""}`}
                                                        />
                                                    )}

                                                    <span className={`font-medium ${!producto.activo ? "text-gray-500" : ""}`}>
                                                        {producto.nombre}
                                                    </span>

                                                </div>
                                            </td>

                                            <td className="p-4">
                                                {producto.categoria}
                                            </td>

                                            <td className="p-4">
                                                Bs. {Number(producto.precio).toFixed(2)}
                                            </td>

                                            <td className="p-4">

                                                {producto.activo ? (

                                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                                                        Activo
                                                    </span>

                                                ) : (

                                                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                                                        Inactivo
                                                    </span>

                                                )}

                                            </td>

                                            <td className="p-4">

                                                <div className="flex gap-3 items-center">

                                                    <button
                                                        onClick={() => editarProducto(producto)}
                                                        className="text-blue-700 hover:text-blue-900"
                                                        title="Editar"
                                                    >
                                                        <Pencil size={20} />
                                                    </button>

                                                    <button
                                                        onClick={() => cambiarEstadoProducto(producto)}
                                                        className={
                                                            producto.activo
                                                                ? "text-red-600 hover:text-red-800"
                                                                : "text-green-600 hover:text-green-800"
                                                        }
                                                        title={producto.activo ? "Inactivar producto" : "Activar producto"}
                                                    >
                                                        <Power size={21} />
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                        {mostrarFormulario && editando === producto.id && (

                                            <tr>

                                                <td colSpan="5" className="p-5 bg-blue-50">

                                                    <div className="bg-white rounded-xl border p-6">

                                                        <div className="flex justify-between items-center mb-6">

                                                            <h2 className="text-xl font-bold text-blue-950">
                                                                Editar producto: {producto.nombre}
                                                            </h2>

                                                            <button
                                                                type="button"
                                                                onClick={cancelarFormulario}
                                                                className="text-gray-500 hover:text-red-600"
                                                            >
                                                                <X size={24} />
                                                            </button>

                                                        </div>

                                                        <form onSubmit={guardarProducto}>

                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                                                <div>
                                                                    <label className="block mb-2 font-medium">
                                                                        Nombre del producto *
                                                                    </label>

                                                                    <input
                                                                        type="text"
                                                                        name="nombre"
                                                                        value={formulario.nombre}
                                                                        onChange={manejarCambio}
                                                                        className="w-full border rounded-lg p-3"
                                                                        required
                                                                    />
                                                                </div>

                                                                <div>
                                                                    <label className="block mb-2 font-medium">
                                                                        Categoría *
                                                                    </label>

                                                                    <input
                                                                        type="text"
                                                                        name="categoria"
                                                                        value={formulario.categoria}
                                                                        onChange={manejarCambio}
                                                                        className="w-full border rounded-lg p-3"
                                                                        required
                                                                    />
                                                                </div>

                                                                <div>
                                                                    <label className="block mb-2 font-medium">
                                                                        Material
                                                                    </label>

                                                                    <input
                                                                        type="text"
                                                                        name="material"
                                                                        value={formulario.material}
                                                                        onChange={manejarCambio}
                                                                        className="w-full border rounded-lg p-3"
                                                                    />
                                                                </div>

                                                                <div>
                                                                    <label className="block mb-2 font-medium">
                                                                        Precio *
                                                                    </label>

                                                                    <input
                                                                        type="number"
                                                                        name="precio"
                                                                        value={formulario.precio}
                                                                        onChange={manejarCambio}
                                                                        min="0.01"
                                                                        step="0.01"
                                                                        className="w-full border rounded-lg p-3"
                                                                        required
                                                                    />
                                                                </div>

                                                                <div>
                                                                    <label className="block mb-2 font-medium">
                                                                        Presentación
                                                                    </label>

                                                                    <input
                                                                        type="text"
                                                                        name="presentacion"
                                                                        value={formulario.presentacion}
                                                                        onChange={manejarCambio}
                                                                        className="w-full border rounded-lg p-3"
                                                                    />
                                                                </div>

                                                                <div>
                                                                    <label className="block mb-2 font-medium">
                                                                        Tipo de venta
                                                                    </label>

                                                                    <input
                                                                        type="text"
                                                                        name="tipoVenta"
                                                                        value={formulario.tipoVenta}
                                                                        onChange={manejarCambio}
                                                                        className="w-full border rounded-lg p-3"
                                                                    />
                                                                </div>

                                                                <div className="md:col-span-2">
                                                                    <label className="block mb-2 font-medium">
                                                                        Imagen
                                                                    </label>

                                                                    <input
                                                                        type="text"
                                                                        name="imagen"
                                                                        value={formulario.imagen}
                                                                        onChange={manejarCambio}
                                                                        className="w-full border rounded-lg p-3"
                                                                    />
                                                                </div>

                                                            </div>

                                                            <div className="flex flex-wrap gap-6 mt-6">

                                                                <label className="flex items-center gap-2">
                                                                    <input
                                                                        type="checkbox"
                                                                        name="nuevo"
                                                                        checked={formulario.nuevo}
                                                                        onChange={manejarCambio}
                                                                    />
                                                                    Producto nuevo
                                                                </label>

                                                                <label className="flex items-center gap-2">
                                                                    <input
                                                                        type="checkbox"
                                                                        name="masVendido"
                                                                        checked={formulario.masVendido}
                                                                        onChange={manejarCambio}
                                                                    />
                                                                    Más vendido
                                                                </label>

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
                                                                    onClick={cancelarFormulario}
                                                                    className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300"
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

export default AdminProductos;
