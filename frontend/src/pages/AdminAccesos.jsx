
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { ShieldCheck, LogIn, LogOut, RefreshCw } from "lucide-react";

function AdminAccesos() {

    const { usuario } = useAuth();

    const [accesos, setAccesos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");

    async function cargarAccesos() {

        try {

            setCargando(true);
            setMensaje("");

            const respuesta = await api.get("/auth/accesos", {
                headers: {
                    Authorization: `Bearer ${usuario.token}`
                }
            });

            setAccesos(respuesta.data);

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudo cargar el registro de accesos."
            );

        } finally {

            setCargando(false);

        }

    }

    useEffect(() => {
        cargarAccesos();
    }, []);

    function formatoFecha(fecha) {

        return new Date(fecha).toLocaleString("es-BO", {
            dateStyle: "short",
            timeStyle: "short"
        });

    }

    return (

        <div className="p-6">

            <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">

                <div>
                    <h1 className="text-2xl font-bold text-blue-950">
                        Registro de accesos
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Historial de inicios y cierres de sesión.
                    </p>
                </div>

                <button
                    onClick={cargarAccesos}
                    className="flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded-lg"
                >
                    <RefreshCw size={18} />
                    Actualizar
                </button>

            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">

                {cargando ? (

                    <p className="p-8 text-center text-gray-500">
                        Cargando registros...
                    </p>

                ) : mensaje ? (

                    <p className="p-8 text-center text-red-600">
                        {mensaje}
                    </p>

                ) : accesos.length === 0 ? (

                    <p className="p-8 text-center text-gray-500">
                        Todavía no hay registros de accesos.
                    </p>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-sm text-left">

                            <thead className="bg-blue-950 text-white">

                                <tr>
                                    <th className="p-4">Usuario</th>
                                    <th className="p-4">Acción</th>
                                    <th className="p-4">Dirección IP</th>
                                    <th className="p-4">Navegador</th>
                                    <th className="p-4">Fecha y hora</th>
                                </tr>

                            </thead>

                            <tbody>

                                {accesos.map((acceso) => (

                                    <tr
                                        key={acceso.id}
                                        className="border-b hover:bg-blue-50"
                                    >

                                        <td className="p-4 font-medium text-gray-800">
                                            {acceso.correo}
                                        </td>

                                        <td className="p-4">

                                            {acceso.accion === "LOGIN" ? (

                                                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                                                    <LogIn size={15} />
                                                    Inicio
                                                </span>

                                            ) : (

                                                <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-semibold">
                                                    <LogOut size={15} />
                                                    Cierre
                                                </span>

                                            )}

                                        </td>

                                        <td className="p-4 text-gray-600">
                                            {acceso.ip || "No disponible"}
                                        </td>

                                        <td className="p-4 text-gray-600 max-w-xs break-words">
                                            {acceso.navegador || "No disponible"}
                                        </td>

                                        <td className="p-4 text-gray-600 whitespace-nowrap">
                                            {formatoFecha(acceso.fecha_hora)}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

            <div className="mt-4 text-gray-500 text-sm flex items-center gap-2">
                <ShieldCheck size={17} />
                Total de registros: {accesos.length}
            </div>

        </div>

    );

}

export default AdminAccesos;
