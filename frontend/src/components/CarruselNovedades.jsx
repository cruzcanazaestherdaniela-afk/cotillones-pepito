
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

import api from "../services/api";
import TarjetaProducto from "./TarjetaProducto";

function CarruselNovedades() {

    const carruselRef = useRef(null);

    const [productos, setProductos] = useState([]);

    useEffect(() => {

        async function cargarProductos() {

            try {

                const respuesta = await api.get("/productos");

                setProductos(respuesta.data);

            } catch (error) {

                console.error("Error al cargar novedades:", error);

            }

        }

        cargarProductos();

    }, []);

    const novedades = productos.filter(
        (producto) => producto.activo && producto.nuevo === true
    );

    function desplazar(direccion) {

        if (carruselRef.current) {

            carruselRef.current.scrollBy({
                left: direccion * carruselRef.current.clientWidth * 0.8,
                behavior: "smooth"
            });

        }

    }

    return (

        <section className="w-full bg-linear-to-r from-blue-700 via-blue-600 to-blue-900 shadow-2xl shadow-blue-950/30 py-8 md:py-16">

            <div className="max-w-7xl mx-auto px-4 md:px-10">

                <div className="flex flex-col md:flex-row md:flex-wrap items-start md:items-end justify-between gap-4 mb-7">

                    <div>

                        <div className="flex items-center gap-2 text-white font-bold mb-2 text-xs md:text-sm">
                            <Sparkles size={18} />
                            RECIÉN LLEGADOS
                        </div>

                        <h2 className="text-2xl md:text-4xl font-bold text-yellow-400">
                            Novedades
                        </h2>

                        <p className="text-white text-sm md:text-base mt-2">
                            Descubre los últimos productos que llegaron a nuestra tienda.
                        </p>

                    </div>

                    <Link
                        to="/productos"
                        className="bg-yellow-400 text-blue-950 font-bold px-5 md:px-7 py-2.5 md:py-3 text-sm md:text-base rounded-full shadow-lg shadow-blue-950/40 border-b-4 border-yellow-600 hover:bg-yellow-300 hover:scale-105 transition-all"
                    >
                        Ver todos los productos
                    </Link>

                </div>

                {novedades.length > 0 ? (

                    <div className="relative">

                        <button
                            type="button"
                            onClick={() => desplazar(-1)}
                            aria-label="Ver novedades anteriores"
                            className="absolute left-0 md:-left-5 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg hover:bg-yellow-300 text-blue-800 rounded-full p-1.5 md:p-2 transition"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <div
                            ref={carruselRef}
                            className="flex gap-3 md:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 px-1"
                            style={{ scrollbarWidth: "none" }}
                        >

                            {novedades.map((producto) => (

                                <div
                                    key={producto.id}
                                    className="min-w-[165px] max-w-[180px] sm:min-w-[210px] sm:max-w-[230px] md:min-w-[250px] md:max-w-[280px] flex-shrink-0 snap-start"
                                >

                                    <TarjetaProducto producto={producto} />

                                </div>

                            ))}

                        </div>

                        <button
                            type="button"
                            onClick={() => desplazar(1)}
                            aria-label="Ver siguientes novedades"
                            className="absolute right-0 md:-right-5 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg hover:bg-yellow-300 text-blue-800 rounded-full p-1.5 md:p-2 transition"
                        >
                            <ChevronRight size={20} />
                        </button>

                    </div>

                ) : (

                    <div className="bg-blue-50 rounded-2xl p-6 md:p-8 text-center">

                        <Sparkles size={35} className="mx-auto text-blue-500 mb-3" />

                        <h3 className="text-lg md:text-xl font-bold text-blue-800">
                            ¡Próximamente tendremos novedades!
                        </h3>

                        <p className="text-gray-600 text-sm md:text-base mt-2">
                            Estamos preparando nuevos productos para tus celebraciones.
                        </p>

                    </div>

                )}

            </div>

        </section>

    );

}

export default CarruselNovedades;
