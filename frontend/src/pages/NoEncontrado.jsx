import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";

function NoEncontrado() {

    return (
        <main className="min-h-[60vh] flex flex-col items-center justify-center text-center px-5">

            <SearchX size={80} className="text-red-500" />

            <h1 className="text-4xl font-bold text-blue-800 mt-5">
                ¡Ups! Página no encontrada
            </h1>

            <p className="text-gray-500 mt-3">
                La página que buscas no existe o ha sido movida.
            </p>

            <Link
                to="/"
                className="bg-blue-700 text-white px-7 py-3 rounded-full mt-6 font-bold"
            >
                Volver al inicio
            </Link>

        </main>
    );

}

export default NoEncontrado;
