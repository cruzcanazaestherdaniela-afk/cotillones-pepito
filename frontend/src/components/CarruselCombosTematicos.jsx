
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

import api from "../services/api";
import { categoriasCombos } from "../data/combos";

function CarruselCombosTematicos() {

    const [combos, setCombos] = useState([]);

    useEffect(() => {

        async function cargarCombos() {

            try {

                const respuesta = await api.get("/combos");

                setCombos(respuesta.data);

            } catch (error) {

                console.error("Error al cargar combos temáticos:", error);

            }

        }

        cargarCombos();

    }, []);

    return (

        <section className="w-full bg-linear-to-r from-red-600 via-red-700 to-red-900 shadow-2xl shadow-red-950/30 py-8 md:py-16">

            <div className="max-w-7xl mx-auto px-4 md:px-10">

                <div className="mb-8 md:mb-12">

                    <div>

                        <span className="text-white font-bold text-xs md:text-sm uppercase tracking-wider">
                            <Sparkles className="inline w-4 h-4 mr-1" />
                            CELEBRA A TU MANERA
                        </span>

                        <h2 className="text-2xl md:text-4xl font-bold text-yellow-400 mt-2">
                            Combos por temática
                        </h2>

                        <p className="text-red-100 text-sm md:text-base mt-3">
                            Encuentra el combo perfecto para cada ocasión.
                        </p>

                    </div>

                </div>

                {/* CATEGORÍAS DE COMBOS */}

                <div className="
                    grid
                    grid-cols-3
                    sm:grid-cols-4
                    md:grid-cols-5
                    xl:grid-cols-9
                    gap-x-3
                    gap-y-7
                    md:gap-x-7
                    md:gap-y-10
                    justify-items-center
                ">

                    {categoriasCombos.map((categoria) => {

                        const comboEncontrado = combos.find(
                            (combo) =>
                                combo.categoria === categoria.slug &&
                                combo.activo === true
                        );

                        return (

                            <Link
                                to={`/combos/${categoria.slug}`}
                                key={categoria.slug}
                                className="flex flex-col items-center group w-full"
                            >

                                <div className="
                                    w-20 h-20
                                    sm:w-24 sm:h-24
                                    md:w-28 md:h-28
                                    rounded-full overflow-hidden
                                    border-4 border-yellow-300
                                    shadow-md
                                    group-hover:scale-110
                                    group-hover:border-yellow-400
                                    group-hover:shadow-lg
                                    transition-all duration-300
                                ">

                                    {comboEncontrado?.imagen ? (

                                        <img
                                            src={comboEncontrado.imagen}
                                            alt={categoria.nombre}
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                        />

                                    ) : (

                                        <div className="w-full h-full bg-red-950 flex items-center justify-center text-white text-xs text-center p-2">
                                            Próximamente
                                        </div>

                                    )}

                                </div>

                                <h3 className="
                                    mt-2 md:mt-3
                                    text-xs sm:text-sm md:text-base
                                    text-white text-center
                                    group-hover:text-yellow-400
                                    transition-colors
                                ">
                                    {categoria.nombre}
                                </h3>

                            </Link>

                        );

                    })}

                </div>

            </div>

        </section>

    );

}

export default CarruselCombosTematicos;
