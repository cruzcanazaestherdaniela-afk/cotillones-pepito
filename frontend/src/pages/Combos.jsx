
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
    ArrowUpDown,
    RotateCcw
} from "lucide-react";

import api from "../services/api";
import { categoriasCombos } from "../data/combos";
import TarjetaCombo from "../components/TarjetaCombo";

function Combos() {

    const { categoria } = useParams();

    const [combos, setCombos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [orden, setOrden] = useState("original");

    useEffect(() => {

        async function obtenerCombos() {
            try {
                setCargando(true);
                setError("");

                const respuesta = await api.get("/combos");

                console.log("Combos recibidos:", respuesta.data);

                setCombos(
                    Array.isArray(respuesta.data) ? respuesta.data : []
                );

            } catch (error) {
                console.log("Error al obtener combos:", error);
                setError("No se pudieron cargar los combos.");
            } finally {
                setCargando(false);
            }
        }

        obtenerCombos();

    }, []);

    const categoriaActual = categoriasCombos.find(
        (elemento) => elemento.slug === categoria
    );

    const opcionesOrden = [
        { valor: "original", texto: "Ordenar combos" },
        { valor: "menor", texto: "Precio: menor a mayor" },
        { valor: "mayor", texto: "Precio: mayor a menor" },
        { valor: "az", texto: "Nombre: A-Z" },
        { valor: "za", texto: "Nombre: Z-A" }
    ];

    const combosFiltrados = useMemo(() => {

        let resultado = combos.filter(
            (combo) => combo && combo.activo
        );

        if (categoria) {
            resultado = resultado.filter(
                (combo) => combo.categoria === categoria
            );
        }

        if (orden === "menor") {
            resultado.sort(
                (a, b) => Number(a.precio) - Number(b.precio)
            );
        } else if (orden === "mayor") {
            resultado.sort(
                (a, b) => Number(b.precio) - Number(a.precio)
            );
        } else if (orden === "az") {
            resultado.sort(
                (a, b) => (a.nombre || "").localeCompare(b.nombre || "")
            );
        } else if (orden === "za") {
            resultado.sort(
                (a, b) => (b.nombre || "").localeCompare(a.nombre || "")
            );
        }

        return resultado;

    }, [combos, categoria, orden]);

    function cambiarOrden() {

        const indiceActual = opcionesOrden.findIndex(
            (opcion) => opcion.valor === orden
        );

        const siguienteIndice =
            (indiceActual + 1) % opcionesOrden.length;

        setOrden(opcionesOrden[siguienteIndice].valor);
    }

    function limpiarFiltros() {
        setOrden("original");
    }

    const textoOrden = opcionesOrden.find(
        (opcion) => opcion.valor === orden
    )?.texto;

    return (
        <main className="max-w-7xl mx-auto px-5 md:px-8 py-12">

            <div className="mb-8">

                <h1 className="text-3xl md:text-4xl font-bold text-blue-800">
                    {categoriaActual
                        ? categoriaActual.nombre
                        : "Nuestros combos"}
                </h1>

                <p className="text-gray-500 mt-2">
                    Encuentra los mejores combos para tus celebraciones.
                </p>

            </div>

            <div className="flex flex-wrap items-center gap-3 mb-7">

                <button
                    onClick={cambiarOrden}
                    className="flex items-center gap-2 bg-yellow-400 text-blue-950 font-bold px-5 py-3 rounded-full shadow-md border-b-4 border-yellow-600 hover:bg-yellow-300"
                >
                    <ArrowUpDown size={18} />
                    {textoOrden}
                </button>

            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

                <p className="text-gray-600">
                    Se encontraron <strong>{combosFiltrados.length}</strong> combos.
                </p>

                {orden !== "original" && (
                    <button
                        onClick={limpiarFiltros}
                        className="flex items-center gap-2 text-red-500 font-semibold"
                    >
                        <RotateCcw size={16} />
                        Limpiar filtros
                    </button>
                )}

            </div>

            <div className="bg-gradient-to-r from-red-600 via-red-500 to-red-800 border border-slate-200 rounded-3xl p-4 md:p-7">

                {cargando ? (

                    <div className="bg-white rounded-2xl text-center py-16">
                        <p className="text-xl font-bold text-blue-800">
                            Cargando combos...
                        </p>
                    </div>

                ) : error ? (

                    <div className="bg-white rounded-2xl text-center py-16">
                        <p className="text-xl font-bold text-red-600">
                            {error}
                        </p>
                    </div>

                ) : combosFiltrados.length > 0 ? (

                    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">

                        {combosFiltrados.map((combo) => (
                            <TarjetaCombo
                                key={combo.id}
                                combo={combo}
                            />
                        ))}

                    </div>

                ) : (

                    <div className="text-center py-16 bg-white rounded-2xl">

                        <p className="text-xl font-bold text-gray-600">
                            No se encontraron combos.
                        </p>

                        <p className="text-gray-500 mt-2">
                            Prueba con otra categoría.
                        </p>

                        <button
                            onClick={limpiarFiltros}
                            className="mt-5 bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold px-6 py-3 rounded-full"
                        >
                            Ver todos los combos
                        </button>

                    </div>

                )}

            </div>

        </main>
    );
}

export default Combos;
