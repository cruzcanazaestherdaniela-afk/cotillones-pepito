
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

import { nombresTiposPedido } from "../data/modelosPedidos";
import TarjetaModeloPedido from "../components/TarjetaModeloPedido";
import api from "../services/api";

function CatalogoPedidos() {

    const { tipo } = useParams();

    const [modelos, setModelos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const nombre = nombresTiposPedido[tipo];

    useEffect(() => {

        async function obtenerModelos() {

            if (!nombre) {
                setError("Catálogo no encontrado.");
                setCargando(false);
                return;
            }

            try {

                setCargando(true);
                setError("");

                const respuesta = await api.get(`/modelos/${tipo}`);

                setModelos(respuesta.data);

            } catch (error) {

                console.log("Error al obtener modelos:", error);

                setError("No se pudieron cargar los modelos.");

            } finally {

                setCargando(false);

            }

        }

        obtenerModelos();

    }, [tipo, nombre]);

    if (cargando) {

        return (
            <main className="text-center py-20">

                <h1 className="text-2xl font-bold text-blue-800">
                    Cargando modelos...
                </h1>

            </main>
        );

    }

    if (error) {

        return (
            <main className="text-center py-20">

                <h1 className="text-2xl font-bold text-blue-800">
                    {error}
                </h1>

            </main>
        );

    }

    return (

        <main className="max-w-7xl mx-auto px-5 md:px-8 py-12">

            <div className="mb-8">

                <h1 className="text-3xl md:text-4xl font-bold text-blue-800">
                    {nombre}
                </h1>

                <p className="text-gray-500 mt-2">
                    Selecciona el modelo que deseas personalizar y solicita una cotización.
                </p>

            </div>

            <p className="text-gray-600 mb-6">
                Tenemos <strong>{modelos.length}</strong> modelos disponibles.
            </p>

            <div className="
                bg-yellow-400
                gradient-to-r
                border border-slate-200
                rounded-3xl
                p-4 md:p-7
            ">

                {modelos.length > 0 ? (

                    <div className="
                        grid
                        grid-cols-2
                        sm:grid-cols-3
                        xl:grid-cols-4
                        gap-4 md:gap-6
                    ">

                        {modelos.map((modelo) => (

                            <TarjetaModeloPedido
                                key={modelo.id}
                                modelo={modelo}
                                tipo={tipo}
                            />

                        ))}

                    </div>

                ) : (

                    <div className="bg-white rounded-2xl text-center py-16">

                        <h2 className="text-xl font-bold text-gray-600">
                            No hay modelos disponibles.
                        </h2>

                    </div>

                )}

            </div>

        </main>

    );

}

export default CatalogoPedidos;
