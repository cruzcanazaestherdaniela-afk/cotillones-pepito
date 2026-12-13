
import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import { FaFacebook, FaTiktok } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";

function Footer() {
    return (
        <footer className="bg-blue-950 text-white mt-16">

            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 md:py-12">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">

                    {/* PRODUCTOS */}
                    <div>
                        <h3 className="text-yellow-400 font-bold text-lg mb-4">
                            Productos
                        </h3>

                        <ul className="space-y-2 text-sm text-blue-100">
                            <li><Link to="/productos">Ver catálogo</Link></li>
                            <li><Link to="/productos/globos">Globos</Link></li>
                            <li><Link to="/productos/platillos">Platillos</Link></li>
                            <li><Link to="/productos/vasos">Vasos</Link></li>
                            <li><Link to="/productos/decoracion">Decoración</Link></li>
                        </ul>
                    </div>

                    {/* COMBOS */}
                    <div>
                        <h3 className="text-yellow-400 font-bold text-lg mb-4">
                            Combos
                        </h3>

                        <ul className="space-y-2 text-sm text-blue-100">
                            <li><Link to="/combos/cumpleanos">Cumpleaños</Link></li>
                            <li><Link to="/combos/matrimonio">Matrimonio</Link></li>
                            <li><Link to="/combos/baby-shower">Baby Shower</Link></li>
                            <li><Link to="/combos/navidad">Navidad</Link></li>
                            <li><Link to="/combos/carnaval">Carnaval</Link></li>
                        </ul>
                    </div>

                    {/* CONTACTO */}
                    <div>
                        <h3 className="text-yellow-400 font-bold text-lg mb-4">
                            Contáctanos
                        </h3>

                        <div className="space-y-3 text-sm text-blue-100">

                            <a
                                href="https://maps.app.goo.gl/ekXGFLbWMu9r9Kxo8"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-yellow-400 transition"
                            >
                                <MapPin size={18} />
                                Nuestra ubicación
                            </a>

                            <a
                                href="tel:+59169967623"
                                className="flex items-center gap-2 hover:text-yellow-400 transition"
                            >
                                <Phone size={18} />
                                69967623
                            </a>

                            {/* REDES SOCIALES */}
                            <div className="flex gap-5 pt-3">

                                <a
                                    href="https://www.facebook.com/soledad.cruzcanaza/about?locale=es_LA"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                    className="hover:text-yellow-400 transition"
                                >
                                    <FaFacebook size={28} />
                                </a>

                                <a
                                    href="https://www.tiktok.com/@cotillones.pepito?is_from_webapp=1&sender_device=pc"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="TikTok"
                                    className="hover:text-yellow-400 transition"
                                >
                                    <FaTiktok size={28} />
                                </a>

                                <a
                                    href="https://wa.me/59169967623"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="WhatsApp"
                                    className="hover:text-yellow-400 transition"
                                >
                                    <IoLogoWhatsapp size={28} />
                                </a>

                            </div>
                        </div>
                    </div>

                    {/* LOGO */}
                    <div className="flex flex-col items-center lg:items-start gap-3">
                        <img
                            src="/IMG/logo.jpg"
                            alt="Cotillones Pepito"
                            className="w-36 sm:w-40 md:w-44 h-auto object-contain rounded-2xl"
                        />
                    </div>

                </div>

            </div>

            <div className="border-t border-blue-800 px-4 py-5 text-center text-xs sm:text-sm text-blue-200">
                © {new Date().getFullYear()} Esther Cruz - Daiana Cornejo
                Todos los derechos reservados.
            </div>

        </footer>
    );
}

export default Footer;
