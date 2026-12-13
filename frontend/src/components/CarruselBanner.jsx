
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

function CarruselBanner() {

    const banners = [
        {
            id: 1,
            titulo: "¡Se viene Navidad!",
            descripcion: "Encuentra todo para decorar y celebrar esta Navidad.",
            boton: "Ver combos navideños",
            imagen: "/IMG/banners/navidad.jpg",
            enlace: "/combos/navidad",
            fondo: "from-red-600 to-red-900"
        },
        {
            id: 2,
            titulo: "¡Celebra a lo grande!",
            descripcion: "Todo lo que necesitas para cumpleaños inolvidables.",
            boton: "Ver combos de cumpleaños",
            imagen: "/IMG/banners/cumpleanos.jpg",
            enlace: "/combos/cumpleanos",
            fondo: "from-blue-600 to-purple-800"
        },
        {
            id: 3,
            titulo: "¡Pasa el Año Nuevo!",
            descripcion: "Prepara tus fiestas con nuestros artículos de año nuevo.",
            boton: "Ver combos de año nuevo",
            imagen: "/IMG/banners/anonuevo.jpg",
            enlace: "/combos/ano-nuevo",
            fondo: "from-yellow-500 to-orange-600"
        }
    ];

    const [bannerActual, setBannerActual] = useState(0);

    function siguienteBanner() {

        setBannerActual((anterior) =>
            (anterior + 1) % banners.length
        );

    }

    function anteriorBanner() {

        setBannerActual((anterior) =>
            (anterior - 1 + banners.length) % banners.length
        );

    }

    useEffect(() => {

        const intervalo = setInterval(() => {
            siguienteBanner();
        }, 2000);

        return () => clearInterval(intervalo);

    }, []);

    const banner = banners[bannerActual];

    return (

        <section className="w-full">

            <div className={`
                relative h-[280px] sm:h-[350px] md:h-[430px]
                overflow-hidden bg-gradient-to-r ${banner.fondo}
            `}>

                <img
                    key={banner.id}
                    src={banner.imagen}
                    alt={banner.titulo}
                    onError={(evento) => {
                        evento.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />

                <div className="relative z-10 max-w-7xl mx-auto h-full px-8 md:px-16 flex items-center">

                    <div className="max-w-2xl text-white">

                        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight">
                            {banner.titulo}
                        </h1>

                        <p className="text-sm sm:text-base md:text-xl mt-4 mb-7">
                            {banner.descripcion}
                        </p>

                        <Link
                            to={banner.enlace}
                            className="inline-flex items-center bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold px-6 py-3 rounded-full transition"
                        >
                            {banner.boton}
                        </Link>

                    </div>

                </div>

                <button
                    onClick={anteriorBanner}
                    aria-label="Banner anterior"
                    className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/70 text-white hover:text-blue-900 rounded-full p-2 transition"
                >
                    <ChevronLeft size={28} />
                </button>

                <button
                    onClick={siguienteBanner}
                    aria-label="Banner siguiente"
                    className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/70 text-white hover:text-blue-900 rounded-full p-2 transition"
                >
                    <ChevronRight size={28} />
                </button>

                <div className="absolute bottom-5 left-0 right-0 z-20 flex justify-center gap-2">

                    {banners.map((elemento, indice) => (

                        <button
                            key={elemento.id}
                            onClick={() => setBannerActual(indice)}
                            aria-label={`Ir al banner ${indice + 1}`}
                            className={`
                                h-2.5 rounded-full transition-all
                                ${bannerActual === indice
                                    ? "bg-yellow-400 w-8"
                                    : "bg-white/70 w-2.5 hover:bg-white"
                                }
                            `}
                        />

                    ))}

                </div>

            </div>

        </section>

    );

}

export default CarruselBanner;
