
import { useMemo, useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import {
    ChevronDown,
    SlidersHorizontal,
    ArrowUpDown,
    RotateCcw
} from "lucide-react";

import api from "../services/api";
import { categorias } from "../data/categorias";
import TarjetaProducto from "../components/TarjetaProducto";

function Productos() {

    const { categoria } = useParams();

    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const [searchParams, setSearchParams] = useSearchParams();
    const [busqueda, setBusqueda] = useState("");
    const [materialSeleccionado, setMaterialSeleccionado] = useState("Todos");
    const [orden, setOrden] = useState("original");
    const [materialAbierto, setMaterialAbierto] = useState(false);

    useEffect(() => {
        async function obtenerProductos() {
            try {
                setCargando(true);
                setError("");

                const respuesta = await api.get("/productos");

                console.log("Productos recibidos:", respuesta.data);

                setProductos(Array.isArray(respuesta.data) ? respuesta.data : []);
            } catch (error) {
                console.log("Error al obtener productos:", error);
                setError("No se pudieron cargar los productos.");
            } finally {
                setCargando(false);
            }
        }

        obtenerProductos();
    }, []);

    useEffect(() => {
        setBusqueda(searchParams.get("buscar") || "");
    }, [searchParams]);

    const categoriaActual = categorias.find(
        (elemento) => elemento.slug === categoria
    );

    const materiales = [
        "Todos",
        ...new Set(
            productos
                .filter((producto) => producto && producto.activo)
                .filter((producto) =>
                    !categoria || producto.categoria === categoria
                )
                .map((producto) => producto.material)
                .filter(Boolean)
        )
    ];

    const opcionesOrden = [
        { valor: "original", texto: "Ordenar productos" },
        { valor: "menor", texto: "Precio: menor a mayor" },
        { valor: "mayor", texto: "Precio: mayor a menor" },
        { valor: "az", texto: "Nombre: A-Z" },
        { valor: "za", texto: "Nombre: Z-A" }
    ];

    const productosFiltrados = useMemo(() => {

        let resultado = productos.filter(
            (producto) => producto && producto.activo
        );

        if (categoria) {
            resultado = resultado.filter(
                (producto) => producto.categoria === categoria
            );
        }

        if (busqueda.trim() !== "") {
            resultado = resultado.filter((producto) => {
                const textoProducto = `
                    ${producto.nombre || ""}
                    ${producto.material || ""}
                    ${producto.descripcion || ""}
                `.toLowerCase();

                return textoProducto.includes(busqueda.toLowerCase().trim());
            });
        }

        if (materialSeleccionado !== "Todos") {
            resultado = resultado.filter(
                (producto) => producto.material === materialSeleccionado
            );
        }

        if (orden === "menor") {
            resultado.sort((a, b) => Number(a.precio) - Number(b.precio));
        } else if (orden === "mayor") {
            resultado.sort((a, b) => Number(b.precio) - Number(a.precio));
        } else if (orden === "az") {
            resultado.sort((a, b) =>
                (a.nombre || "").localeCompare(b.nombre || "")
            );
        } else if (orden === "za") {
            resultado.sort((a, b) =>
                (b.nombre || "").localeCompare(a.nombre || "")
            );
        }

        return resultado;

    }, [productos, categoria, busqueda, materialSeleccionado, orden]);

    function cambiarOrden() {
        const indiceActual = opcionesOrden.findIndex(
            (opcion) => opcion.valor === orden
        );

        const siguienteIndice =
            (indiceActual + 1) % opcionesOrden.length;

        setOrden(opcionesOrden[siguienteIndice].valor);
    }

    function limpiarFiltros() {
        setBusqueda("");
        setSearchParams({});
        setMaterialSeleccionado("Todos");
        setOrden("original");
        setMaterialAbierto(false);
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
                        : "Nuestro catálogo"}
                </h1>

                <p className="text-gray-500 mt-2">
                    Encuentra todo lo que necesitas para tus celebraciones.
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-7">

                <div className="relative">
                    <button
                        onClick={() => setMaterialAbierto(!materialAbierto)}
                        className="flex items-center gap-2 bg-white border-2 border-blue-900 text-blue-900 font-bold px-5 py-3 rounded-full shadow-sm hover:bg-blue-50"
                    >
                        <SlidersHorizontal size={18} />
                        Filtrar por material
                        <ChevronDown
                            size={18}
                            className={materialAbierto ? "rotate-180" : ""}
                        />
                    </button>

                    {materialAbierto && (
                        <div className="absolute top-full left-0 mt-2 w-60 bg-white border border-blue-100 rounded-2xl shadow-xl p-2 z-30">

                            <p className="text-xs font-bold text-gray-400 uppercase px-3 py-2">
                                Selecciona un material
                            </p>

                            {materiales.map((material) => (
                                <button
                                    key={material}
                                    onClick={() => {
                                        setMaterialSeleccionado(material);
                                        setMaterialAbierto(false);
                                    }}
                                    className={`w-full text-left px-4 py-3 rounded-xl font-medium ${
                                        materialSeleccionado === material
                                            ? "bg-blue-100 text-blue-800"
                                            : "text-gray-700 hover:bg-gray-100"
                                    }`}
                                >
                                    {material}
                                </button>
                            ))}

                        </div>
                    )}
                </div>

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
                    Se encontraron <strong>{productosFiltrados.length}</strong> productos.
                </p>

                {(busqueda ||
                    materialSeleccionado !== "Todos" ||
                    orden !== "original") && (
                    <button
                        onClick={limpiarFiltros}
                        className="flex items-center gap-2 text-red-500 font-semibold"
                    >
                        <RotateCcw size={16} />
                        Limpiar filtros
                    </button>
                )}

            </div>

            <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-900 border border-slate-200 rounded-3xl p-4 md:p-7">

                {cargando ? (
                    <div className="bg-white rounded-2xl text-center py-16">
                        <p className="text-xl font-bold text-blue-800">
                            Cargando productos...
                        </p>
                    </div>

                ) : error ? (
                    <div className="bg-white rounded-2xl text-center py-16">
                        <p className="text-xl font-bold text-red-600">
                            {error}
                        </p>
                    </div>

                ) : productosFiltrados.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">

                        {productosFiltrados.map((producto) => (
                            <TarjetaProducto
                                key={producto.id}
                                producto={producto}
                            />
                        ))}

                    </div>

                ) : (
                    <div className="text-center py-16 bg-white rounded-2xl">
                        <p className="text-xl font-bold text-gray-600">
                            No se encontraron productos.
                        </p>

                        <p className="text-gray-500 mt-2">
                            Prueba con otro material o cambia los filtros.
                        </p>

                        <button
                            onClick={limpiarFiltros}
                            className="mt-5 bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold px-6 py-3 rounded-full"
                        >
                            Ver todos los productos
                        </button>
                    </div>
                )}

            </div>

        </main>
    );
}

export default Productos;
