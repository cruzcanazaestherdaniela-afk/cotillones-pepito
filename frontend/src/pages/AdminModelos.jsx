
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function AdminModelos() {

    const { usuario } = useAuth();

    const [modelos, setModelos] = useState([]);
    const [tipoSeleccionado, setTipoSeleccionado] = useState("mochilas");
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");
    const [editando, setEditando] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    const formularioInicial = {
        tipo: "mochilas",
        nombre: "",
        slug: "",
        descripcion: "",
        material: "",
        imagen: ""
    };

    const [formulario, setFormulario] = useState(formularioInicial);

    const configuracion = {
        headers: {
            Authorization: `Bearer ${usuario.token}`
        }
    };

    async function cargarModelos() {

        try {

            setCargando(true);

            const respuesta = await api.get(
                `/modelos/${tipoSeleccionado}`
            );

            setModelos(respuesta.data);

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudieron cargar los modelos."
            );

        } finally {

            setCargando(false);

        }

    }

    useEffect(() => {
        cargarModelos();
    }, [tipoSeleccionado]);

    function manejarCambio(e) {

        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });

    }

    function nuevoModelo() {

        setEditando(null);

        setFormulario({
            ...formularioInicial,
            tipo: tipoSeleccionado
        });

        setMensaje("");
        setMostrarFormulario(true);

    }

    function editarModelo(modelo) {

        setEditando(modelo.id);

        setFormulario({
            tipo: modelo.tipo || tipoSeleccionado,
            nombre: modelo.nombre || "",
            slug: modelo.slug || "",
            descripcion: modelo.descripcion || "",
            material: modelo.material || "",
            imagen: modelo.imagen || ""
        });

        setMensaje("");
        setMostrarFormulario(true);

    }

    async function guardarModelo(e) {

        e.preventDefault();
        setMensaje("");

        if (
            formulario.nombre.trim().length < 3 ||
            formulario.slug.trim() === ""
        ) {

            setMensaje("Completa el nombre y el identificador del modelo.");
            return;

        }

        const datosModelo = {
            ...formulario,
            nombre: formulario.nombre.trim(),
            slug: formulario.slug.trim(),
            descripcion: formulario.descripcion.trim(),
            material: formulario.material.trim(),
            imagen: formulario.imagen.trim()
        };

        try {

            if (editando !== null) {

                await api.patch(
                    `/modelos/${editando}`,
                    datosModelo,
                    configuracion
                );

                setMensaje("Modelo actualizado correctamente.");

            } else {

                await api.post(
                    "/modelos",
                    datosModelo,
                    configuracion
                );

                setMensaje("Modelo registrado correctamente.");

            }

            setMostrarFormulario(false);
            setFormulario(formularioInicial);
            setEditando(null);

            await cargarModelos();

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudo guardar el modelo."
            );

        }

    }

    async function eliminarModelo(id) {

        const confirmar = window.confirm(
            "¿Estás seguro de que deseas eliminar este modelo?"
        );

        if (!confirmar) {
            return;
        }

        try {

            await api.delete(
                `/modelos/${id}`,
                configuracion
            );

            setMensaje("Modelo eliminado correctamente.");

            await cargarModelos();

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudo eliminar el modelo."
            );

        }

    }

    function cancelarFormulario() {

        setMostrarFormulario(false);
        setEditando(null);
        setFormulario(formularioInicial);

    }

    function formularioModelo(titulo, textoBoton) {

        return (

            <section className="bg-white shadow-md rounded-xl p-6 border border-indigo-100">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-xl font-bold text-red-950">
                        {titulo}
                    </h2>

                    <button
                        type="button"
                        onClick={cancelarFormulario}
                        className="text-gray-500 hover:text-red-600"
                    >
                        <X size={24} />
                    </button>

                </div>

                <form onSubmit={guardarModelo}>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block mb-2 font-medium">
                                Tipo de modelo *
                            </label>

                            <select
                                name="tipo"
                                value={formulario.tipo}
                                onChange={manejarCambio}
                                className="w-full border rounded-lg p-3"
                                required
                            >
                                <option value="mochilas">Mochilas</option>
                                <option value="pinatas">Piñatas</option>
                                <option value="murales">Murales</option>
                            </select>
                        </div>

                        <div>
                            <label className="block mb-2 font-medium">
                                Nombre del modelo *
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
                                Identificador del modelo *
                            </label>

                            <input
                                type="text"
                                name="slug"
                                value={formulario.slug}
                                onChange={manejarCambio}
                                placeholder="Ej. lonchera"
                                className="w-full border rounded-lg p-3"
                                required
                            />

                            <p className="text-sm text-gray-500 mt-1">
                                Este identificador se utiliza para abrir el modelo.
                            </p>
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
                                placeholder="Ej. Cartón"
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
                                placeholder="/IMG/modelos/imagen.jpg"
                                className="w-full border rounded-lg p-3"
                            />

                            <p className="text-sm text-gray-500 mt-2">
                                Escribe la ruta de la imagen ubicada en la carpeta public.
                            </p>

                            {formulario.imagen && (
                                <div className="mt-3">
                                    <p className="text-sm font-medium mb-2">
                                        Vista previa:
                                    </p>

                                    <img
                                        src={formulario.imagen}
                                        alt="Vista previa del modelo"
                                        className="w-32 h-32 object-contain rounded-lg border"
                                    />
                                </div>
                            )}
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

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

                <div>

                    <h1 className="text-3xl font-bold text-red-950">
                        Administración de modelos
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Registra, modifica y administra los modelos de pedidos personalizados.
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
                        className="bg-red-800 text-white px-5 py-3 rounded-lg hover:bg-red-700"
                    >
                        Combos
                    </Link>

                    <button
                        onClick={nuevoModelo}
                        className="flex items-center gap-2 bg-red-800 text-white px-5 py-3 rounded-lg hover:bg-red-700"
                    >
                        <Plus size={20} />
                        Nuevo modelo
                    </button>

                </div>

            </div>

            <div className="mb-6">

                <label className="block mb-2 font-medium">
                    Seleccionar tipo de modelo
                </label>

                <select
                    value={tipoSeleccionado}
                    onChange={(e) => {
                        setTipoSeleccionado(e.target.value);
                        setMensaje("");
                        setMostrarFormulario(false);
                        setEditando(null);
                    }}
                    className="w-full sm:w-72 border rounded-lg p-3 bg-white"
                >
                    <option value="mochilas">Mochilas</option>
                    <option value="pinatas">Piñatas</option>
                    <option value="murales">Murales</option>
                </select>

            </div>

            {mensaje && (

                <div className="mb-6 p-4 rounded-lg bg-red-50 text-red-900">
                    {mensaje}
                </div>

            )}

            {mostrarFormulario && editando === null && (

                <div className="mb-10">

                    {formularioModelo(
                        "Registrar nuevo modelo",
                        "Registrar modelo"
                    )}

                </div>

            )}

            <section className="bg-white rounded-xl shadow-md overflow-hidden">

                <div className="p-5 border-b">

                    <h2 className="text-xl font-bold text-red-950">
                        Modelos registrados
                    </h2>

                </div>

                {cargando ? (

                    <p className="p-6 text-gray-600">
                        Cargando modelos...
                    </p>

                ) : modelos.length === 0 ? (

                    <p className="p-6 text-gray-600">
                        No hay modelos registrados.
                    </p>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-red-50">

                                <tr>
                                    <th className="p-4">Modelo</th>
                                    <th className="p-4">Material</th>
                                    <th className="p-4">Identificador</th>
                                    <th className="p-4">Acciones</th>
                                </tr>

                            </thead>

                            <tbody>

                                {modelos.map((modelo) => (

                                    <React.Fragment key={modelo.id}>

                                        <tr className="border-t">

                                            <td className="p-4">

                                                <div className="flex items-center gap-3">

                                                    {modelo.imagen && (

                                                        <img
                                                            src={modelo.imagen}
                                                            alt={modelo.nombre}
                                                            className="w-14 h-14 object-contain rounded"
                                                        />

                                                    )}

                                                    <span className="font-medium">
                                                        {modelo.nombre}
                                                    </span>

                                                </div>

                                            </td>

                                            <td className="p-4">
                                                {modelo.material || "Sin especificar"}
                                            </td>

                                            <td className="p-4">
                                                {modelo.slug}
                                            </td>

                                            <td className="p-4">

                                                <div className="flex gap-3">

                                                    <button
                                                        onClick={() => editarModelo(modelo)}
                                                        className="text-red-700 hover:text-red-900"
                                                        title="Editar"
                                                    >
                                                        <Pencil size={20} />
                                                    </button>

                                                    <button
                                                        onClick={() => eliminarModelo(modelo.id)}
                                                        className="text-red-600 hover:text-red-800"
                                                        title="Eliminar"
                                                    >
                                                        <Trash2 size={20} />
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                        {mostrarFormulario && editando === modelo.id && (

                                            <tr>

                                                <td colSpan="4" className="p-5 bg-red-50">

                                                    {formularioModelo(
                                                        `Editar modelo: ${modelo.nombre}`,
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

export default AdminModelos;
