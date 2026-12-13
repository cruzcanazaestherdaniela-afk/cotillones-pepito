import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {ShoppingCart,CircleUserRound,Search,Menu,X,ChevronDown,UserPlus} from "lucide-react";
import { categorias } from "../data/categorias";
import { categoriasCombos } from "../data/combos";
import { useCarrito } from "../context/CarritoContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const [menuAbierto, setMenuAbierto] = useState(false);
    const [menuDesplegable, setMenuDesplegable] = useState("");
    const [busqueda, setBusqueda] = useState("");

    const { cantidadTotal, setCarritoAbierto } = useCarrito();
    const { usuario, cerrarSesion } = useAuth();

    const location = useLocation();
    const navigate = useNavigate();

    const productosActivo =
        location.pathname.startsWith("/productos") ||
        location.pathname.startsWith("/catalogo/");

    const combosActivo =
        location.pathname.startsWith("/combos");

    const inicioActivo = location.pathname === "/";
    const pedidosActivo = location.pathname.startsWith("/pedidos");
    const nosotrosActivo = location.pathname === "/nosotros";

    useEffect(() => {
        setMenuDesplegable("");
        setMenuAbierto(false);
    }, [location.pathname, location.search]);

    function claseEnlace(activo) {
        return `relative py-2 font-bold transition-colors
            ${activo ? "text-blue-700" : "text-gray-800 hover:text-red-500"}
            after:content-[''] after:absolute after:left-0 after:bottom-0
            after:h-[3px] after:rounded-full after:bg-red-500
            after:transition-all
            ${activo ? "after:w-full" : "after:w-0 hover:after:w-full"}`;
    }

    function seccionActiva(nombre, activoPagina) {

        if (menuDesplegable !== "") {
            return menuDesplegable === nombre;
        }

        return activoPagina;
    }

    function cambiarDesplegable(nombre) {

        if (menuDesplegable === nombre) {
            setMenuDesplegable("");
        } else {
            setMenuDesplegable(nombre);
        }

    }

    function manejarBusqueda(evento) {

        evento.preventDefault();

        const texto = busqueda.trim();

        if (texto === "") {
            navigate("/productos");
        } else {
            navigate(`/productos?buscar=${encodeURIComponent(texto)}`);
        }

        setMenuAbierto(false);
    }

    async function manejarCerrarSesion() {

        await cerrarSesion();

        setMenuAbierto(false);

        navigate("/");
    }

    return (

        <header className="bg-white shadow-md sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-4 py-3">

                <div className="flex items-center justify-between gap-4">

                    <Link to="/" className="flex items-center shrink-0">

                        <img
                            src="/IMG/logo.jpg"
                            alt="Logo Cotillones Pepito"
                            className="h-20 md:h-28 w-auto object-contain rounded-full bg-blue-700 p-1"
                        />

                    </Link>

                    {/* BUSCADOR */}

                    <form
                        onSubmit={manejarBusqueda}
                        className="hidden md:flex flex-1 max-w-md relative md:ml-50"
                    >

                        <input
                            type="text"
                            value={busqueda}
                            onChange={(evento) => setBusqueda(evento.target.value)}
                            placeholder="¿Qué estás buscando?"
                            className="w-full border border-gray-300 rounded-full py-2 px-4 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />

                        <button
                            type="submit"
                            aria-label="Buscar productos"
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-blue-700"
                        >
                            <Search size={20} />
                        </button>

                    </form>

                    <div className="flex items-center gap-3">

                        <button
                            type="button"
                            onClick={() => setCarritoAbierto(true)}
                            className="relative p-2 hover:bg-blue-50 rounded-full"
                            aria-label="Abrir carrito"
                        >
                            <ShoppingCart size={24} className="text-blue-700" />

                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                {cantidadTotal}
                            </span>
                        </button>

                        {usuario ? (

                            <div className="hidden sm:flex items-center gap-3">

                                <span className="text-blue-900 font-semibold">
                                    Hola, {usuario.nombre}
                                </span>

                                {usuario.rol === "admin" && (
                                    <Link
                                        to="/admin"
                                        className="text-blue-700 font-bold hover:underline"
                                    >
                                        Panel admin
                                    </Link>
                                )}

                                <button
                                    type="button"
                                    onClick={manejarCerrarSesion}
                                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full font-bold transition"
                                >
                                    Cerrar sesión
                                </button>

                            </div>

                        ) : (

                            <>
                                <Link
                                    to="/login"
                                    className="hidden sm:flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 px-4 py-2 rounded-full text-blue-900 font-bold"
                                >
                                    <CircleUserRound size={19} />
                                    Ingresar
                                </Link>

                                <Link
                                    to="/registro"
                                    className="hidden lg:flex items-center gap-2 border-2 border-blue-700 text-blue-700 px-4 py-2 rounded-full font-bold hover:bg-blue-50"
                                >
                                    <UserPlus size={19} />
                                    Registrarse
                                </Link>
                            </>

                        )}


                        <button
                            type="button"
                            onClick={() => setMenuAbierto(!menuAbierto)}
                            className="md:hidden p-2 text-blue-700"
                            aria-label="Abrir menú"
                        >
                            {menuAbierto ? <X /> : <Menu />}
                        </button>

                    </div>

                </div>


                <nav className={`
                    ${menuAbierto ? "flex" : "hidden"}
                    md:flex flex-col md:flex-row
                    items-start md:items-center justify-center
                    gap-3 md:gap-5
                    mt-3 md:mt-4
                    border-t pt-3 md:pt-4 pb-4
                    overflow-visible
                `}>

                    {/* OPCIONES DE USUARIO PARA CELULARES */}

                    <div className="flex flex-col gap-3 w-full border-b border-gray-200 pb-4 mb-2 md:hidden">

                        {usuario ? (

                            <>
                                <p className="font-semibold text-blue-950">
                                    Hola, {usuario.nombre}
                                </p>

                                {usuario.rol === "admin" && (
                                    <Link
                                        to="/admin"
                                        onClick={() => setMenuAbierto(false)}
                                        className="font-semibold text-blue-700"
                                    >
                                        Panel administrativo
                                    </Link>
                                )}

                                <button
                                    type="button"
                                    onClick={manejarCerrarSesion}
                                    className="text-left font-semibold text-red-600"
                                >
                                    Cerrar sesión
                                </button>
                            </>

                        ) : (

                            <>
                                <Link
                                    to="/login"
                                    onClick={() => setMenuAbierto(false)}
                                    className="flex items-center gap-2 font-semibold text-blue-700"
                                >
                                    <CircleUserRound size={19} />
                                    Iniciar sesión
                                </Link>

                                <Link
                                    to="/registro"
                                    onClick={() => setMenuAbierto(false)}
                                    className="flex items-center gap-2 font-semibold text-blue-700"
                                >
                                    <UserPlus size={19} />
                                    Registrarse
                                </Link>
                            </>

                        )}

                    </div>

                    {/* INICIO */}

                    <Link
                        to="/"
                        className={claseEnlace(inicioActivo)}
                    >
                        Inicio
                    </Link>

                    {/* PRODUCTOS */}

                    <div className="relative w-full md:w-auto">

                        <button
                            type="button"
                            onClick={() => cambiarDesplegable("productos")}
                            className={`
                                flex items-center gap-1
                                ${claseEnlace(
                                seccionActiva("productos", productosActivo)
                            )}
                            `}
                        >
                            Productos

                            <ChevronDown
                                size={17}
                                className={`transition-transform ${menuDesplegable === "productos" ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        {menuDesplegable === "productos" && (

                            <div className="
                                md:absolute md:top-full md:left-0
                                mt-2 bg-white shadow-xl
                                border border-gray-200 rounded-xl
                                p-4
                                w-full md:w-[700px] max-w-[90vw]
                                grid grid-cols-2 md:grid-cols-4
                                gap-x-3 gap-y-2
                                z-50
                            ">

                                {categorias.map((categoria) => (

                                    <Link
                                        key={categoria.slug}
                                        to={`/productos/${categoria.slug}`}
                                        onClick={() => setMenuAbierto(false)}
                                        className="
                                            text-sm text-gray-700
                                            hover:text-blue-600
                                            hover:bg-blue-50
                                            p-3 rounded-lg
                                            transition
                                        "
                                    >
                                        {categoria.nombre}
                                    </Link>

                                ))}

                                <Link
                                    to="/productos"
                                    onClick={() => setMenuAbierto(false)}
                                    className="
                                        col-span-2 md:col-span-4
                                        bg-red-200 text-gray-700
                                        text-center font-bold
                                        p-3 rounded-lg
                                        hover:bg-red-400
                                        transition
                                    "
                                >
                                    Ver todos los productos
                                </Link>

                            </div>

                        )}

                    </div>

                    {/* COMBOS */}

                    <div className="relative w-full md:w-auto">

                        <button
                            type="button"
                            onClick={() => cambiarDesplegable("combos")}
                            className={`
                                flex items-center gap-1
                                ${claseEnlace(
                                seccionActiva("combos", combosActivo)
                            )}
                            `}
                        >
                            Combos

                            <ChevronDown
                                size={17}
                                className={`transition-transform ${menuDesplegable === "combos" ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        {menuDesplegable === "combos" && (

                            <div className="
                                md:absolute md:top-full md:left-0
                                mt-2 bg-white shadow-xl
                                border border-gray-200 rounded-xl
                                p-4
                                w-full md:w-[560px] max-w-[90vw]
                                grid grid-cols-2 md:grid-cols-3
                                gap-x-3 gap-y-2
                                z-50
                            ">

                                {categoriasCombos.map((elemento) => (

                                    <Link
                                        key={elemento.slug}
                                        to={`/combos/${elemento.slug}`}
                                        onClick={() => setMenuAbierto(false)}
                                        className="
                                            text-sm text-gray-700
                                            hover:text-blue-600
                                            hover:bg-blue-50
                                            p-3 rounded-lg
                                            transition
                                        "
                                    >
                                        {elemento.nombre}
                                    </Link>

                                ))}

                                <Link
                                    to="/combos"
                                    onClick={() => setMenuAbierto(false)}
                                    className="
                                        col-span-2 md:col-span-3
                                        bg-red-200 text-gray-700
                                        text-center font-bold
                                        p-3 rounded-lg
                                        hover:bg-red-400
                                        transition
                                    "
                                >
                                    Ver todos los combos
                                </Link>

                            </div>

                        )}

                    </div>

                    {/* PEDIDOS PERSONALIZADOS */}

                    <div className="relative w-full md:w-auto">

                        <button
                            type="button"
                            onClick={() => cambiarDesplegable("pedidos")}
                            className={`
                                flex items-center gap-1
                                ${claseEnlace(
                                seccionActiva("pedidos", pedidosActivo)
                            )}
                            `}
                        >
                            Pedidos personalizados

                            <ChevronDown
                                size={17}
                                className={`transition-transform ${menuDesplegable === "pedidos" ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        {menuDesplegable === "pedidos" && (

                            <div className="
                                md:absolute md:top-full md:left-0
                                mt-2 bg-white shadow-xl
                                border border-gray-200 rounded-xl
                                p-3
                                w-full md:w-[480px] max-w-[90vw]
                                grid grid-cols-1 md:grid-cols-3
                                gap-2
                                z-50
                            ">

                                <Link
                                    to="/pedidos/mochilas"
                                    onClick={() => setMenuAbierto(false)}
                                    className="
                                        text-sm text-gray-700 text-center
                                        p-3 rounded-lg
                                        hover:bg-blue-50 hover:text-blue-700
                                        transition
                                    "
                                >
                                    Mochilas
                                </Link>

                                <Link
                                    to="/pedidos/pinatas"
                                    onClick={() => setMenuAbierto(false)}
                                    className="
                                        text-sm text-gray-700 text-center
                                        p-3 rounded-lg
                                        hover:bg-blue-50 hover:text-blue-700
                                        transition
                                    "
                                >
                                    Piñatas
                                </Link>

                                <Link
                                    to="/pedidos/murales"
                                    onClick={() => setMenuAbierto(false)}
                                    className="
                                        text-sm text-gray-700 text-center
                                        p-3 rounded-lg
                                        hover:bg-blue-50 hover:text-blue-700
                                        transition
                                    "
                                >
                                    Murales
                                </Link>

                            </div>

                        )}

                    </div>

                    {/* NOSOTROS */}

                    <Link
                        to="/nosotros"
                        className={claseEnlace(nosotrosActivo)}
                    >
                        Nosotros
                    </Link>

                </nav>

            </div>

        </header>
    );
}

export default Navbar;
