
import { Link } from "react-router-dom";
import {
    Package,
    Gift,
    ClipboardList,
    ArrowRight,
    LayoutDashboard,
    ShieldCheck,
    FileBarChart,
    BookOpen,
    Images
} from "lucide-react";

function AdminInicio() {

    const opciones = [
        {
            titulo: "Gestionar productos",
            descripcion: "Registra nuevos productos, modifica información y administra el catálogo.",
            ruta: "/admin/productos",
            icono: Package,
            color: "bg-blue-100 text-blue-800"
        },
        {
            titulo: "Gestionar combos",
            descripcion: "Administra los combos, sus precios, descripciones y productos incluidos.",
            ruta: "/admin/combos",
            icono: Gift,
            color: "bg-red-100 text-red-800"
        },
        {
            titulo: "Gestionar modelos",
            descripcion: "Registra y modifica modelos de mochilas, piñatas y murales, incluyendo sus imágenes.",
            ruta: "/admin/modelos",
            icono: Images,
            color: "bg-indigo-100 text-indigo-800"
        },
        {
            titulo: "Gestionar cotizaciones",
            descripcion: "Consulta, revisa y administra las solicitudes de pedidos personalizados.",
            ruta: "/admin/cotizaciones",
            icono: ClipboardList,
            color: "bg-purple-100 text-purple-800"
        },
        {
            titulo: "Reporte de ventas",
            descripcion: "Consulta las ventas registradas y genera reportes en formato PDF.",
            ruta: "/admin/ventas",
            icono: FileBarChart,
            color: "bg-orange-100 text-orange-800"
        },
        {
            titulo: "Registro de accesos",
            descripcion: "Consulta los inicios y cierres de sesión de los usuarios, sus direcciones IP y fechas.",
            ruta: "/admin/accesos",
            icono: ShieldCheck,
            color: "bg-green-100 text-green-800"
        }
    ];

    return (
        <main className="max-w-7xl mx-auto px-6 py-12">

            <div className="mb-10">

                <div className="flex items-center gap-3 mb-3">

                    <div className="bg-blue-950 text-white p-3 rounded-xl">
                        <LayoutDashboard size={28} />
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold text-blue-950">
                            Panel de administración
                        </h1>

                        <p className="text-gray-500">
                            Cotillones Pepito
                        </p>
                    </div>

                </div>

                <p className="text-gray-600 mt-5">
                    Bienvenido al área de administración. Selecciona el módulo
                    que deseas gestionar.
                </p>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {opciones.map((opcion) => {

                    const Icono = opcion.icono;

                    return (
                        <Link
                            key={opcion.ruta}
                            to={opcion.ruta}
                            className="bg-white rounded-2xl shadow-md border border-gray-100 p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >

                            <div className="flex justify-between items-start mb-6">

                                <div className={`p-4 rounded-xl ${opcion.color}`}>
                                    <Icono size={30} />
                                </div>

                                <ArrowRight
                                    className="text-gray-400"
                                    size={22}
                                />

                            </div>

                            <h2 className="text-xl font-bold text-blue-950 mb-3">
                                {opcion.titulo}
                            </h2>

                            <p className="text-gray-600 text-sm leading-6">
                                {opcion.descripcion}
                            </p>

                            <div className="mt-6 text-blue-800 font-semibold text-sm">
                                Acceder al módulo
                            </div>

                        </Link>
                    );

                })}

                {/* DOCUMENTACIÓN API */}

                <a
                    href="http://localhost:3001/api-docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white rounded-2xl shadow-md border border-gray-100 p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >

                    <div className="flex justify-between items-start mb-6">

                        <div className="p-4 rounded-xl bg-yellow-100 text-yellow-800">
                            <BookOpen size={30} />
                        </div>

                        <ArrowRight
                            className="text-gray-400"
                            size={22}
                        />

                    </div>

                    <h2 className="text-xl font-bold text-blue-950 mb-3">
                        Documentación API
                    </h2>

                    <p className="text-gray-600 text-sm leading-6">
                        Consulta y prueba los métodos y servicios de la API de Cotillones Pepito.
                    </p>

                    <div className="mt-6 text-blue-800 font-semibold text-sm">
                        Abrir Swagger
                    </div>

                </a>

            </div>

        </main>
    );
}

export default AdminInicio;
