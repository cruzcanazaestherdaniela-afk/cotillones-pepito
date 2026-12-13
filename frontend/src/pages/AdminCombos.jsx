import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function AdminCombos() {

    const { usuario } = useAuth();

    const [combos, setCombos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");
    const [editando, setEditando] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    const formularioInicial = {
        nombre: "",
        categoria: "",
        descripcion: "",
        incluye: "",
        precio: "",
        imagen: ""
    };

    const [formulario, setFormulario] = useState(formularioInicial);

    const configuracion = {
        headers: {
            Authorization: `Bearer ${usuario.token}`
        }
    };

    async function cargarCombos() {

        try {

            setCargando(true);

            const respuesta = await api.get("/combos");

            setCombos(respuesta.data);

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudieron cargar los combos."
            );

        } finally {
            setCargando(false);
        }

    }

    useEffect(() => {
        cargarCombos();
    }, []);

    function manejarCambio(e) {

        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });

    }

    function nuevoCombo() {

        setEditando(null);
        setFormulario(formularioInicial);
        setMensaje("");
        setMostrarFormulario(true);

    }

    function editarCombo(combo) {

        setEditando(combo.id);

        setFormulario({
            nombre: combo.nombre || "",
            categoria: combo.categoria || "",
            descripcion: combo.descripcion || "",
            incluye: Array.isArray(combo.incluye)
                ? combo.incluye.join("\n")
                : "",
            precio: combo.precio || "",
            imagen: combo.imagen || ""
        });

        setMensaje("");
        setMostrarFormulario(true);

    }

    async function guardarCombo(e) {

        e.preventDefault();
        setMensaje("");

        if (
            formulario.nombre.trim().length < 3 ||
            formulario.categoria.trim() === "" ||
            Number(formulario.precio) <= 0
        ) {

            setMensaje("Completa el nombre, la categoría y un precio válido.");
            return;

        }

        const datosCombo = {
            ...formulario,
            nombre: formulario.nombre.trim(),
            categoria: formulario.categoria.trim(),
            precio: Number(formulario.precio),
            incluye: formulario.incluye
                .split("\n")
                .map(item => item.trim())
                .filter(item => item !== "")
        };

        try {

            if (editando !== null) {

                await api.patch(
                    `/combos/${editando}`,
                    datosCombo,
                    configuracion
                );

                setMensaje("Combo actualizado correctamente.");

            } else {

                await api.post(
                    "/combos",
                    datosCombo,
                    configuracion
                );

                setMensaje("Combo registrado correctamente.");

            }

            setMostrarFormulario(false);
            setFormulario(formularioInicial);
            setEditando(null);

            await cargarCombos();

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudo guardar el combo."
            );

        }

    }

    async function eliminarCombo(id) {

        const confirmar = window.confirm(
            "¿Estás seguro de que deseas eliminar este combo?"
        );

        if (!confirmar) {
            return;
        }

        try {

            await api.delete(
                `/combos/${id}`,
                configuracion
            );

            setMensaje("Combo eliminado correctamente.");

            await cargarCombos();

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudo eliminar el combo."
            );

        }

    }

    function cancelarFormulario() {

        setMostrarFormulario(false);
        setEditando(null);
        setFormulario(formularioInicial);

    }

    function formularioCombo(titulo, textoBoton) {

        return (

            <section className="bg-white shadow-md rounded-xl p-6 border border-red-100">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-xl font-bold text-red-950">
                        {titulo}
                    </h2>

                    {editando !== null && (

                        <button
                            type="button"
                            onClick={cancelarFormulario}
                            className="text-gray-500 hover:text-red-600"
                        >
                            <X size={24} />
                        </button>

                    )}

                </div>

                <form onSubmit={guardarCombo}>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block mb-2 font-medium">
                                Nombre del combo *
                            </label>

                            <input
                                type="text"
                                name="nombre"
                                value={formulario.nombre}
                                onChange={manejarCambio}
                                className="w-full border rounded-lg p-3"
                                required
                                minLength="3"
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
                                placeholder="Ej. Cumpleaños"
                                className="w-full border rounded-lg p-3"
                                required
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
                                Imagen
                            </label>

                            <input
                                type="text"
                                name="imagen"
                                value={formulario.imagen}
                                onChange={manejarCambio}
                                placeholder="/IMG/combos/imagen.jpg"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block mb-2 font-medium">
                                Descripción
                            </label>

                            <textarea
                                name="descripcion"
                                value={formulario.descripcion}
                                onChange={manejarCambio}
                                rows="3"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block mb-2 font-medium">
                                ¿Qué incluye el combo?
                            </label>

                            <textarea
                                name="incluye"
                                value={formulario.incluye}
                                onChange={manejarCambio}
                                rows="5"
                                placeholder={"10 globos\n10 vasos\n10 platillos\n10 servilletas"}
                                className="w-full border rounded-lg p-3"
                            />

                            <p className="text-sm text-gray-500 mt-2">
                                Escribe cada artículo en una línea diferente.
                            </p>
                        </div>

                    </div>

                    <div className="flex flex-wrap gap-3 mt-8">

                        <button
                            type="submit"
                            className="bg-red-800 text-white px-6 py-3 rounded-lg hover:bg-red-700"
                        >
                            {textoBoton}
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

            </section>

        );

    }

    return (

        <main className="max-w-7xl mx-auto px-6 py-10">

            {/* ENCABEZADO */}

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

                <div>

                    <h1 className="text-3xl font-bold text-red-950">
                        Administración de combos
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Registra, modifica y administra los combos de la tienda.
                    </p>

                </div>

                <div className="flex flex-wrap gap-3">

                    <Link
                        to="/admin/productos"
                        className="bg-blue-950 text-white px-5 py-3 rounded-lg hover:bg-blue-800"
                    >
                        Productos
                    </Link>

                    <Link
                        to="/admin/combos"
                        className="bg-red-800 text-white px-5 py-3 rounded-lg"
                    >
                        Combos
                    </Link>

                    <button
                        onClick={nuevoCombo}
                        className="flex items-center gap-2 bg-red-800 text-white px-5 py-3 rounded-lg hover:bg-red-700"
                    >
                        <Plus size={20} />
                        Nuevo combo
                    </button>

                </div>

            </div>


            {mensaje && (

                <div className="mb-6 p-4 rounded-lg bg-red-50 text-red-900">
                    {mensaje}
                </div>

            )}


            {mostrarFormulario && editando === null && (

                <div className="mb-10">

                    {formularioCombo(
                        "Registrar nuevo combo",
                        "Registrar combo"
                    )}

                </div>

            )}


            <section className="bg-white rounded-xl shadow-md overflow-hidden">

                <div className="p-5 border-b">

                    <h2 className="text-xl font-bold text-red-950">
                        Combos registrados
                    </h2>

                </div>

                {cargando ? (

                    <p className="p-6 text-gray-600">
                        Cargando combos...
                    </p>

                ) : combos.length === 0 ? (

                    <p className="p-6 text-gray-600">
                        No hay combos registrados.
                    </p>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-red-50">

                                <tr>
                                    <th className="p-4">Combo</th>
                                    <th className="p-4">Categoría</th>
                                    <th className="p-4">Precio</th>
                                    <th className="p-4">Acciones</th>
                                </tr>

                            </thead>

                            <tbody>

                                {combos.map((combo) => (

                                    <React.Fragment key={combo.id}>

                                        <tr className="border-t">

                                            <td className="p-4">

                                                <div className="flex items-center gap-3">

                                                    {combo.imagen && (

                                                        <img
                                                            src={combo.imagen}
                                                            alt={combo.nombre}
                                                            className="w-14 h-14 object-contain rounded"
                                                        />

                                                    )}

                                                    <span className="font-medium">
                                                        {combo.nombre}
                                                    </span>

                                                </div>

                                            </td>

                                            <td className="p-4">
                                                {combo.categoria}
                                            </td>

                                            <td className="p-4">
                                                Bs. {Number(combo.precio).toFixed(2)}
                                            </td>

                                            <td className="p-4">

                                                <div className="flex gap-3">

                                                    <button
                                                        onClick={() => editarCombo(combo)}
                                                        className="text-red-700 hover:text-red-900"
                                                        title="Editar"
                                                    >
                                                        <Pencil size={20} />
                                                    </button>

                                                    <button
                                                        onClick={() => eliminarCombo(combo.id)}
                                                        className="text-red-600 hover:text-red-800"
                                                        title="Eliminar"
                                                    >
                                                        <Trash2 size={20} />
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>


                                        {mostrarFormulario && editando === combo.id && (

                                            <tr>

                                                <td colSpan="4" className="p-5 bg-red-50">

                                                    {formularioCombo(
                                                        `Editar combo: ${combo.nombre}`,
                                                        "Guardar cambios"
                                                    )}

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

export default AdminCombos;
