
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Trophy } from "lucide-react";

import api from "../services/api";
import TarjetaProducto from "./TarjetaProducto";

function CarruselMasVendidos() {

    const carruselRef = useRef(null);

    const [productos, setProductos] = useState([]);

    useEffect(() => {

        async function cargarProductos() {

            try {

                const respuesta = await api.get("/productos");

                setProductos(respuesta.data);

            } catch (error) {

                console.error("Error al cargar más vendidos:", error);

            }

        }

        cargarProductos();

    }, []);

    const masVendidos = productos.filter(
        (producto) => producto.activo && producto.masVendido === true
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

        <section className="
            w-full
            bg-linear-to-r from-gray-100 via-gray-50 to-gray-100
            py-8 md:py-16
        ">

            <div className="max-w-7xl mx-auto px-4 md:px-10">

                <div className="
                    flex flex-col md:flex-row
                    items-start md:items-center
                    justify-between
                    gap-4 md:gap-5
                    mb-7 md:mb-9
                ">

                    <div>

                        <span className="text-red-700 font-bold text-xs md:text-sm uppercase tracking-wider">
                            <Trophy className="inline w-4 h-4 mr-1" />
                            FAVORITOS DE NUESTROS CLIENTES
                        </span>

                        <h2 className="text-2xl md:text-4xl font-bold text-blue-900 mt-2">
                            Más vendidos
                        </h2>

                        <p className="text-blue-900 text-sm md:text-base mt-2 md:mt-3">
                            Descubre los productos favoritos de nuestra tienda.
                        </p>

                    </div>

                    <Link
                        to="/productos"
                        className="
                            bg-red-600
                            text-white
                            font-bold
                            px-5 md:px-7
                            py-2.5 md:py-3
                            text-sm md:text-base
                            rounded-full
                            shadow-lg
                            shadow-red-900/30
                            border-b-4 border-red-800
                            hover:bg-red-700
                            hover:scale-105
                            transition-all
                        "
                    >
                        Ver todos los productos
                    </Link>

                </div>

                {masVendidos.length > 0 ? (

                    <div className="
                        relative
                        rounded-2xl
                        border-2 border-blue-900
                        p-2 md:p-5
                        shadow-sm
                    ">

                        <button
                            type="button"
                            onClick={() => desplazar(-1)}
                            className="
                                absolute left-0 md:-left-3 top-1/2 -translate-y-1/2
                                z-10
                                bg-white
                                text-blue-800
                                p-1.5 md:p-3
                                rounded-full
                                shadow-lg
                                hover:bg-blue-100
                                transition
                            "
                            aria-label="Productos anteriores"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <div
                            ref={carruselRef}
                            className="
                                flex
                                gap-3 md:gap-6
                                overflow-x-auto
                                scroll-smooth
                                snap-x snap-mandatory
                                pb-4
                                px-2
                            "
                            style={{ scrollbarWidth: "none" }}
                        >

                            {masVendidos.map((producto) => (

                                <div
                                    key={producto.id}
                                    className="
                                        min-w-[165px]
                                        max-w-[180px]
                                        sm:min-w-[210px]
                                        sm:max-w-[230px]
                                        md:min-w-[250px]
                                        md:max-w-[280px]
                                        flex-shrink-0
                                        snap-start
                                    "
                                >

                                    <TarjetaProducto producto={producto} />

                                </div>

                            ))}

                        </div>

                        <button
                            type="button"
                            onClick={() => desplazar(1)}
                            className="
                                absolute right-0 md:-right-3 top-1/2 -translate-y-1/2
                                z-10
                                bg-white
                                text-blue-800
                                p-1.5 md:p-3
                                rounded-full
                                shadow-lg
                                hover:bg-blue-100
                                transition
                            "
                            aria-label="Productos siguientes"
                        >
                            <ChevronRight size={20} />
                        </button>

                    </div>

                ) : (

                    <p className="text-center text-blue-900 py-8 md:py-10">
                        Próximamente tendremos productos destacados.
                    </p>

                )}

            </div>

        </section>

    );

}

export default CarruselMasVendidos;
