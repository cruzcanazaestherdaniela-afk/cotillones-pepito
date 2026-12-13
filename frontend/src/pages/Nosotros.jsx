import { Link } from "react-router-dom";
import { MapPin, Clock, Users, Camera, MessageCircle, Store, Heart } from "lucide-react";
import CarruselMasVendidos from "../components/CarruselMasVendidos";

function Nosotros() {
    return (
        <main className="bg-white">
            <section className="bg-linear-to-r from-blue-700 via-blue-600 to-blue-500 text-white py-16 px-6">

                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
                    <div>
                        <p className="text-yellow-300 font-bold mb-3 tracking-wider">
                            COTILLONES PEPITO
                        </p>

                        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
                            ¡Conoce nuestro mundo de celebraciones!
                        </h1>

                        <p className="text-blue-100 text-lg leading-relaxed mb-7">
                            Descubre la magia de Cotillones Pepito, donde cada detalle cuenta para hacer de tus celebraciones momentos inolvidables. Desde decoraciones encantadoras hasta productos únicos, estamos aquí para ayudarte a crear recuerdos que durarán toda la vida.
                        </p>

                        <Link
                            to="/productos"
                            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold px-7 py-3 rounded-full transition"
                        >
                            Explorar productos
                        </Link>

                    </div>

                    <div className="flex justify-center">

                        <img
                            src="/IMG/logo.jpg"
                            alt="Logo Cotillones Pepito"
                            className="h-70 md:h-70 w-auto object-contain rounded-xl shadow-lg"
                        />

                    </div>

                </div>

            </section>

            <section className="max-w-6xl mx-auto px-6 py-16">

                <div className="text-center max-w-3xl mx-auto">

                    <div className="flex justify-center mb-4">
                        <Heart size={42} className="text-red-500" />
                    </div>

                    <h2 className="text-3xl font-bold text-blue-900 mb-5">
                        NUESTRA HISTORIA
                    </h2>

                    <p className="text-gray-600 text-lg leading-relaxed">
                        Cotillones Pepito nacio en 2010, en La Paz en la calle illampu dentro de la galeria Catalina local 12,
                        en un principio tuvimos el objetivo de ofrecer productos de cotillon y decoracion para los cumpleaños infantiles, y con el tiempo decidimos
                        expandir el inventario para incluir productos y servicios para diferentes celebraciones. Sin embargo, Durante la pandemia
                        del COVID-19, tuvimos que adaptarnos a las dificiles circuntancias, de alli surgio la idea de hacer mochilas a pedidos
                        y luego ampliar la idea con las piñatas y murales. Hoy en dia seguimos con el mismo objetivo pero expandiendo nuestras ideas
                        para inovar y ofrecer productos y servicios novedosos para nuestros clientes.
                    </p>

                </div>

            </section>

            <section className="bg-slate-50 py-16 px-6">

                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-10">

                        <MapPin size={40} className="mx-auto text-blue-700 mb-3" />

                        <h2 className="text-3xl font-bold text-blue-900">
                            ¿Donde Encontranos?
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Visítanos en nuestra tienda física y descubre todo lo que tenemos para ofrecerte.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-8 items-stretch">

                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-blue-900">

                            <h3 className="text-xl font-bold text-blue-900 mb-5">
                                Nuestra dirección
                            </h3>

                            <div className="flex gap-3 mb-5">

                                <MapPin className="text-red-500 shrink-0" size={24} />

                                <div>
                                    <p className="font-bold text-gray-800">
                                        Dirección del negocio
                                    </p>

                                    <p className="text-gray-500">
                                        Galeria Catalina, Local 12, La Paz-Bolivia
                                    </p>
                                </div>

                            </div>

                            <div className="flex gap-3">

                                <Store className="text-blue-600 shrink-0" size={24} />

                                <div>
                                    <p className="font-bold text-gray-800">
                                        Referencia
                                    </p>

                                    <p className="text-gray-500">
                                        Entre la plaza Eguino y la Av. Illampu, a media cuadra de la Iglesia de Nuestra Señora del Rosario
                                    </p>
                                </div>

                            </div>

                        </div>


                        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-blue-200">

                            <iframe
                                src="https://www.google.com/maps?q=Galeria+Catalina+Local+12+La+Paz+Bolivia&output=embed"
                                width="100%"
                                height="350"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Ubicación de Cotillones Pepito"
                            />

                        </div>


                    </div>

                </div>

            </section>


            <section className="max-w-6xl mx-auto px-6 py-16">

                <div className="text-center mb-10">

                    <Clock size={40} className="mx-auto text-blue-700 mb-3" />

                    <h2 className="text-3xl font-bold text-blue-900">
                        Horarios de atención
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Conoce nuestros días y horarios de atención.
                    </p>

                </div>

                <div className="max-w-2xl mx-auto bg-white border border-blue-900 shadow-sm rounded-2xl overflow-hidden">

                    {[
                        "Lunes",
                        "Martes",
                        "Miércoles",
                        "Jueves",
                        "Viernes",
                        "Sábado",
                        "Domingo"
                    ].map((dia) => (

                        <div
                            key={dia}
                            className="flex justify-between items-center px-6 py-4 border-b last:border-b-0"
                        >

                            <span className="font-semibold text-gray-700">
                                {dia}
                            </span>

                            <span className="text-gray-500 text-sm">
                                {dia === "Domingo" ? "Cerrado" : "08:00 - 21:00"}
                            </span>

                        </div>

                    ))}

                </div>

            </section>


            <section className="max-w-6xl mx-auto px-6 py-16">

                <div className="text-center mb-10">

                    <Camera size={42} className="mx-auto text-blue-700 mb-3" />

                    <h2 className="text-3xl font-bold text-blue-900">
                        Nuestra galería
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Un vistazo a nuestro negocio y todo lo que ofrecemos.
                    </p>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {[
                        {
                            imagen: "/IMG/tienda.png",
                            titulo: "Nuestro local",
                            descripcion: "Conoce nuestra tienda física."
                        },
                        {
                            imagen: "/IMG/productos.png",
                            titulo: "Nuestros productos",
                            descripcion: "Variedad de artículos para tus celebraciones."
                        },
                        {
                            imagen: "/IMG/articulos.jpg",
                            titulo: "Nuestros pedidos",
                            descripcion: "Variedad de modelos hechos a tu gusto."
                        }
                    ].map((foto) => (

                        <div
                            key={foto.titulo}
                            className="group rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-white"
                        >

                            <div className="h-64 overflow-hidden">

                                <img
                                    src={foto.imagen}
                                    alt={foto.titulo}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                />

                            </div>

                            <div className="p-5 text-center">

                                <h3 className="font-bold text-blue-900 text-lg">
                                    {foto.titulo}
                                </h3>

                                <p className="text-gray-500 text-sm mt-2">
                                    {foto.descripcion}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            <CarruselMasVendidos />

        </main>
    );
}

export default Nosotros;
