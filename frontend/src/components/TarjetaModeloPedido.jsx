
import { Link } from "react-router-dom";
import { ClipboardList } from "lucide-react";

function TarjetaModeloPedido({ modelo, tipo }) {

    return (

        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200 hover:shadow-xl transition">

            <img
                src={modelo.imagen}
                alt={modelo.nombre}
                className="w-full aspect-square md:aspect-auto md:h-52 object-cover"
            />

            <div className="p-2 sm:p-3">

                <h2 className="text-sm sm:text-base font-bold text-blue-800 line-clamp-2 min-h-10">
                    {modelo.nombre}
                </h2>

                <p className="text-gray-500 text-xs mt-1 line-clamp-2 min-h-8">
                    {modelo.descripcion}
                </p>

                <p className="text-xs text-gray-600 mt-2 line-clamp-1">
                    <strong>Material:</strong> {modelo.material}
                </p>

                <Link
                    to={`/pedidos/${tipo}/${modelo.slug}`}
                    className="mt-3 w-full flex items-center justify-center gap-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-xl text-xs transition"
                >
                    <ClipboardList size={15} />
                    Solicitar cotización
                </Link>

            </div>

        </div>

    );

}

export default TarjetaModeloPedido;
