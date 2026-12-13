import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

import { ArrowLeft, ShoppingCart } from "lucide-react";

import { useCarrito } from "../context/CarritoContext";
import api from "../services/api";

function DetalleProducto() {

    const { id } = useParams();

    const [producto, setProducto] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const { agregarProducto, setCarritoAbierto } = useCarrito();

    useEffect(() => {

        async function obtenerProducto() {

            try {

                setCargando(true);
                setError("");

                const respuesta = await api.get(`/productos/${id}`);

                setProducto(respuesta.data);

            } catch (error) {

                console.log("Error al obtener producto:", error);

                if (error.response?.status === 404) {
                    setError("Producto no encontrado.");
                } else {
                    setError("No se pudo cargar el producto.");
                }

            } finally {

                setCargando(false);

            }

        }

        obtenerProducto();

    }, [id]);

    function manejarAgregar() {

        agregarProducto(producto);
        setCarritoAbierto(true);

    }

    if (cargando) {

        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-blue-800">
                    Cargando producto...
                </h2>
            </div>
        );

    }

    if (error || !producto) {

        return (
            <div className="text-center py-20">

                <h2 className="text-2xl font-bold text-blue-800">
                    {error || "Producto no encontrado"}
                </h2>

                <Link
                    to="/productos"
                    className="text-red-500 underline mt-4 inline-block"
                >
                    Volver al catálogo
                </Link>

            </div>
        );

    }

    return (

        <main className="max-w-6xl mx-auto px-4 py-12">

            <Link
                to="/productos"
                className="flex items-center gap-2 text-blue-700 font-semibold mb-8"
            >
                <ArrowLeft size={20} />
                Volver a productos
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    className="w-full rounded-2xl shadow-lg"
                />

                <div>

                    <p className="text-red-500 font-bold uppercase">
                        {producto.categoria.replaceAll("-", " ")}
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold text-blue-800 mt-2">
                        {producto.nombre}
                    </h1>

                    <p className="text-3xl font-bold text-red-500 mt-5">
                        Bs {Number(producto.precio).toFixed(2)}
                    </p>

                    <div className="mt-6 space-y-3 text-gray-600">

                        <p>
                            <strong>Material:</strong> {producto.material}
                        </p>

                        <p>
                            <strong>Presentación:</strong> {producto.presentacion}
                        </p>

                        <p>
                            <strong>Tipo de venta:</strong> {producto.tipoVenta}
                        </p>

                    </div>

                    <button
                        onClick={manejarAgregar}
                        className="mt-8 w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold py-3 rounded-xl transition"
                    >
                        <ShoppingCart size={20} />
                        Agregar al carrito
                    </button>

                </div>

            </div>

        </main>

    );

}

export default DetalleProducto;
