
import { Link } from "react-router-dom";
import { Eye, ShoppingCart } from "lucide-react";
import { useCarrito } from "../context/CarritoContext";

function TarjetaProducto({ producto }) {

    const { agregarProducto, setCarritoAbierto } = useCarrito();

    function manejarAgregar() {
        agregarProducto(producto);
        setCarritoAbierto(true);
    }

    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-blue-900 hover:shadow-xl transition">

            <img
                src={producto.imagen}
                alt={producto.nombre}
                className="w-full aspect-square md:aspect-auto md:h-52 object-cover"
            />

            <div className="p-2 sm:p-3">

                <h3 className="text-sm sm:text-base font-bold text-blue-800 line-clamp-2 min-h-10">
                    {producto.nombre}
                </h3>

                <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                    {producto.presentacion}
                </p>

                <p className="text-lg sm:text-xl font-bold text-red-500 mt-2">
                    Bs {producto.precio.toFixed(2)}
                </p>

                <div className="grid grid-cols-2 gap-1 sm:gap-2 mt-3">

                    <Link
                        to={`/catalogo/${producto.id}`}
                        className="flex items-center justify-center gap-1 border border-blue-700 text-blue-700 hover:bg-blue-50 font-bold py-2 rounded-xl text-[10px] sm:text-xs whitespace-nowrap"
                    >
                        <Eye size={14} />
                        Detalles
                    </Link>

                    <button
                        onClick={manejarAgregar}
                        className="flex items-center justify-center gap-1 bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold py-2 rounded-xl text-[10px] sm:text-xs whitespace-nowrap"
                    >
                        <ShoppingCart size={14} />
                        Agregar
                    </button>

                </div>

            </div>
        </div>
    );
}

export default TarjetaProducto;
