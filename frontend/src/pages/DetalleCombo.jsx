
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    ArrowLeft,
    ShoppingCart,
    Check
} from "lucide-react";

import api from "../services/api";
import { useCarrito } from "../context/CarritoContext";

function DetalleCombo() {

    const { id } = useParams();

    const { agregarProducto, setCarritoAbierto } = useCarrito();

    const [combo, setCombo] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function obtenerCombo() {

            try {

                setCargando(true);
                setError("");

                const respuesta = await api.get("/combos");

                const comboEncontrado = respuesta.data.find(
                    (elemento) =>
                        String(elemento.id) === String(id) &&
                        elemento.activo
                );

                if (comboEncontrado) {

                    setCombo(comboEncontrado);

                } else {

                    setError("Combo no encontrado.");

                }

            } catch (error) {

                console.log("Error al obtener el combo:", error);
                setError("No se pudo cargar el combo.");

            } finally {

                setCargando(false);

            }

        }

        obtenerCombo();

    }, [id]);

    function manejarAgregar() {

        agregarProducto(combo);
        setCarritoAbierto(true);

    }

    if (cargando) {

        return (
            <main className="text-center py-20">
                <p className="text-xl font-bold text-blue-800">
                    Cargando combo...
                </p>
            </main>
        );

    }

    if (error || !combo) {

        return (
            <main className="max-w-7xl mx-auto px-5 py-20 text-center">

                <h1 className="text-3xl font-bold text-blue-800">
                    {error || "Combo no encontrado"}
                </h1>

                <Link
                    to="/combos"
                    className="inline-block mt-6 bg-yellow-400 text-blue-900 font-bold px-6 py-3 rounded-full"
                >
                    Volver a los combos
                </Link>

            </main>
        );

    }

    const listaIncluye = Array.isArray(combo.incluye)
        ? combo.incluye
        : typeof combo.incluye === "string"
            ? combo.incluye.split("|").filter(item => item.trim() !== "")
            : [];

    return (

        <main className="max-w-7xl mx-auto px-5 md:px-8 py-12">

            <Link
                to="/combos"
                className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-red-500 mb-8"
            >
                <ArrowLeft size={20} />
                Volver a los combos
            </Link>

            <div className="
                grid
                grid-cols-1
                md:grid-cols-2
                gap-10
                items-start
                bg-slate-50
                border border-slate-200
                rounded-3xl
                p-5 md:p-8
            ">

                <div className="bg-white rounded-2xl overflow-hidden shadow-sm">

                    {combo.imagen ? (

                        <img
                            src={combo.imagen}
                            alt={combo.nombre}
                            className="w-full h-[350px] md:h-[480px] object-contain"
                        />

                    ) : (

                        <div className="w-full h-[350px] md:h-[480px] flex items-center justify-center text-gray-400">
                            Imagen no disponible
                        </div>

                    )}

                </div>

                <div className="py-2">

                    <span className="inline-block bg-yellow-100 text-yellow-800 font-bold text-sm px-4 py-2 rounded-full">
                        Combo especial
                    </span>

                    <h1 className="text-3xl md:text-4xl font-bold text-blue-800 mt-5">
                        {combo.nombre}
                    </h1>

                    <p className="text-gray-600 mt-4 leading-relaxed">
                        {combo.descripcion}
                    </p>

                    <p className="text-3xl font-bold text-red-600 mt-6">
                        Bs. {Number(combo.precio).toFixed(2)}
                    </p>

                    <div className="mt-8">

                        <h2 className="text-xl font-bold text-blue-800 mb-4">
                            ¿Qué incluye este combo?
                        </h2>

                        {listaIncluye.length > 0 ? (

                            <ul className="space-y-3">

                                {listaIncluye.map((elemento, indice) => (

                                    <li
                                        key={indice}
                                        className="flex items-center gap-3 text-gray-700"
                                    >
                                        <span className="bg-green-100 text-green-700 p-1 rounded-full">
                                            <Check size={17} />
                                        </span>

                                        {elemento}

                                    </li>

                                ))}

                            </ul>

                        ) : (

                            <p className="text-gray-500">
                                No se registraron artículos para este combo.
                            </p>

                        )}

                    </div>

                    <button
                        onClick={manejarAgregar}
                        className="
                            w-full
                            mt-9
                            flex items-center justify-center gap-2
                            bg-yellow-400
                            hover:bg-yellow-300
                            text-blue-900
                            font-bold
                            py-4
                            rounded-full
                            shadow-md
                            border-b-4 border-yellow-600
                            transition-all
                        "
                    >
                        <ShoppingCart size={20} />
                        Agregar combo al carrito
                    </button>

                </div>

            </div>

        </main>

    );

}

export default DetalleCombo;
