import { Link } from "react-router-dom";
import {
    PartyPopper,
    Gift,
    ArrowRight,
    Sparkles
} from "lucide-react";

function PromocionesInicio() {

    return (
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-14">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

                <div className="
                    relative
                    overflow-hidden
                    bg-linear-to-br from-blue-600 via-blue-700 to-blue-950
                    rounded-3xl
                    shadow-xl shadow-blue-900/20
                    p-8 md:p-10
                    min-h-[280px]
                    flex flex-col justify-between
                    group
                ">

                    <div className="
                        absolute -right-10 -top-10
                        w-48 h-48
                        rounded-full
                        bg-white/10
                    "></div>

                    <div className="relative z-10">

                        <span className="text-yellow-300 font-bold text-sm uppercase tracking-wider">
                            <Sparkles className="inline w-4 h-4 mr-1" />
                            DISEÑAMOS PARA TI
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
                            ¡Creamos tus ideas!
                        </h2>

                        <p className="text-blue-100 mt-4 max-w-sm">
                            Mochilas, murales y piñatas personalizadas
                            para hacer de tu celebración algo especial.
                        </p>

                    </div>

                    <div className="relative z-10 flex items-end justify-between mt-8">

                        <Link
                            to="/pedidos/mochilas"
                            className="
                                inline-flex items-center gap-2
                                bg-yellow-400
                                text-blue-950
                                font-bold
                                px-6 py-3
                                rounded-full
                                shadow-lg
                                border-b-4 border-yellow-600
                                hover:bg-yellow-300
                                hover:scale-105
                                transition-all
                            "
                        >
                            Personalizar
                            <ArrowRight size={18} />
                        </Link>

                        <PartyPopper
                            size={75}
                            className="
                                text-yellow-300
                                opacity-90
                                group-hover:rotate-12
                                transition-transform
                                hidden sm:block
                            "
                        />

                    </div>

                </div>

                <div className="
                    relative
                    overflow-hidden
                    bg-linear-to-br from-red-600 via-red-700 to-red-950
                    rounded-3xl
                    shadow-xl shadow-red-900/20
                    p-8 md:p-10
                    min-h-[280px]
                    flex flex-col justify-between
                    group
                ">

                    <div className="
                        absolute -right-10 -top-10
                        w-48 h-48
                        rounded-full
                        bg-white/10
                    "></div>

                    <div className="relative z-10">

                        <span className="text-yellow-300 font-bold text-sm uppercase tracking-wider">
                            <Sparkles className="inline w-4 h-4 mr-1" />
                            CELEBRA SIN COMPLICACIONES
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
                            ¡Todo en un solo combo!
                        </h2>

                        <p className="text-red-100 mt-4 max-w-sm">
                            Encuentra combos especiales con todo lo necesario
                            para tus fiestas y celebraciones.
                        </p>

                    </div>

                    <div className="relative z-10 flex items-end justify-between mt-8">

                        <Link
                            to="/combos"
                            className="
                                inline-flex items-center gap-2
                                bg-yellow-400
                                text-red-950
                                font-bold
                                px-6 py-3
                                rounded-full
                                shadow-lg
                                border-b-4 border-yellow-600
                                hover:bg-yellow-300
                                hover:scale-105
                                transition-all
                            "
                        >
                            Ver combos
                            <ArrowRight size={18} />
                        </Link>

                        <Gift
                            size={75}
                            className="
                                text-yellow-300
                                opacity-90
                                group-hover:rotate-12
                                transition-transform
                                hidden sm:block
                            "
                        />

                    </div>

                </div>

            </div>

        </section>
    );
}

export default PromocionesInicio;
