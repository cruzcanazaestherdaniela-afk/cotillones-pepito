import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileDown, RefreshCw } from "lucide-react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

// Registrar los elementos necesarios para el gráfico
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function AdminVentas() {

    const { usuario } = useAuth();

    const [ventas, setVentas] = useState([]);
    const [articulos, setArticulos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");

    const configuracion = {
        headers: {
            Authorization: `Bearer ${usuario.token}`
        }
    };

    async function cargarVentas() {

        try {

            setCargando(true);
            setMensaje("");

            const respuesta = await api.get(
                "/ventas",
                configuracion
            );

            setVentas(respuesta.data);

            const respuestaEstadisticas = await api.get(
                "/ventas/estadisticas/articulos",
                configuracion
            );

            setArticulos(respuestaEstadisticas.data);

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudieron cargar los datos."
            );

        } finally {

            setCargando(false);

        }

    }

    useEffect(() => {
        cargarVentas();
    }, []);

    function generarPDF() {

        if (ventas.length === 0) {
            setMensaje("No hay ventas para generar el reporte.");
            return;
        }

        const documento = new jsPDF();

        documento.setFontSize(18);
        documento.text("COTILLONES PEPITO", 14, 20);

        documento.setFontSize(14);
        documento.text("Reporte de ventas", 14, 30);

        documento.setFontSize(10);
        documento.text(
            "Fecha del reporte: " + new Date().toLocaleDateString("es-BO"),
            14,
            38
        );

        const filas = ventas.map((venta) => [
            venta.id,
            venta.nombre,
            venta.telefono,
            new Date(venta.creado).toLocaleDateString("es-BO"),
            "Bs. " + Number(venta.total).toFixed(2)
        ]);

        autoTable(documento, {
            startY: 45,
            head: [[
                "N°",
                "Cliente",
                "Telefono",
                "Fecha",
                "Total"
            ]],
            body: filas,
            theme: "grid",
            styles: {
                fontSize: 9
            },
            headStyles: {
                fillColor: [30, 58, 138]
            }
        });

        const totalGeneral = ventas.reduce(
            (suma, venta) => suma + Number(venta.total),
            0
        );

        const posicionFinal = documento.lastAutoTable.finalY + 10;

        documento.setFontSize(12);
        documento.text(
            "Cantidad de ventas: " + ventas.length,
            14,
            posicionFinal
        );

        documento.text(
            "Total general: Bs. " + totalGeneral.toFixed(2),
            14,
            posicionFinal + 8
        );

        documento.save("Reporte_Ventas_Cotillones_Pepito.pdf");

    }

    const totalGeneral = ventas.reduce(
        (suma, venta) => suma + Number(venta.total),
        0
    );

    // Datos que se mostrarán en el gráfico
    const datosGrafico = {
        labels: articulos.map((articulo) => articulo.nombre),

        datasets: [
            {
                label: "Unidades vendidas",
                data: articulos.map((articulo) =>
                    Number(articulo.cantidad_vendida)
                ),
                backgroundColor: "rgba(37, 99, 235, 0.7)",
                borderColor: "rgb(30, 58, 138)",
                borderWidth: 1
            }
        ]
    };

    const opcionesGrafico = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true
            },
            title: {
                display: true,
                text: "Cantidad de unidades vendidas por artículo"
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    precision: 0
                }
            }
        }
    };

    return (

        <main className="max-w-7xl mx-auto px-6 py-10">

            <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-blue-950">
                        Administración de ventas
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Consulta las ventas registradas y genera reportes.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">

                    <Link
                        to="/admin"
                        className="bg-blue-950 text-white px-5 py-3 rounded-lg"
                    >
                        Panel administrativo
                    </Link>

                    <button
                        onClick={cargarVentas}
                        className="flex items-center gap-2 bg-gray-200 px-5 py-3 rounded-lg"
                    >
                        <RefreshCw size={18} />
                        Actualizar
                    </button>

                    <button
                        onClick={generarPDF}
                        className="flex items-center gap-2 bg-red-800 text-white px-5 py-3 rounded-lg hover:bg-red-700"
                    >
                        <FileDown size={18} />
                        Generar PDF
                    </button>

                </div>

            </div>

            {mensaje && (
                <div className="bg-blue-50 text-blue-900 p-4 rounded-lg mb-6">
                    {mensaje}
                </div>
            )}

            <div className="bg-white shadow-md rounded-xl p-6 mb-8">

                <p className="text-gray-600">
                    Total de ventas registradas
                </p>

                <p className="text-3xl font-bold text-blue-950 mt-2">
                    Bs. {totalGeneral.toFixed(2)}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                    {ventas.length} ventas
                </p>

            </div>

            {/* Gráfico estadístico */}
            <section className="bg-white rounded-xl shadow-md p-6 mb-8">

                <h2 className="text-xl font-bold text-blue-950 mb-5">
                    Estadísticas de ventas
                </h2>

                {cargando ? (

                    <p className="text-gray-600">
                        Cargando gráfico...
                    </p>

                ) : articulos.length === 0 ? (

                    <p className="text-gray-600">
                        Todavía no hay artículos vendidos para mostrar.
                    </p>

                ) : (

                    <div className="h-96">
                        <Bar
                            data={datosGrafico}
                            options={opcionesGrafico}
                        />
                    </div>

                )}

            </section>

            <section className="bg-white rounded-xl shadow-md overflow-hidden">

                <div className="p-5 border-b">
                    <h2 className="text-xl font-bold text-blue-950">
                        Ventas registradas
                    </h2>
                </div>

                {cargando ? (

                    <p className="p-6 text-gray-600">
                        Cargando ventas...
                    </p>

                ) : ventas.length === 0 ? (

                    <p className="p-6 text-gray-600">
                        Todavía no hay ventas registradas.
                    </p>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-4">N°</th>
                                    <th className="p-4">Cliente</th>
                                    <th className="p-4">Teléfono</th>
                                    <th className="p-4">Fecha</th>
                                    <th className="p-4">Total</th>
                                </tr>
                            </thead>

                            <tbody>

                                {ventas.map((venta) => (

                                    <tr key={venta.id} className="border-t">

                                        <td className="p-4">{venta.id}</td>
                                        <td className="p-4">{venta.nombre}</td>
                                        <td className="p-4">{venta.telefono}</td>

                                        <td className="p-4">
                                            {new Date(venta.creado).toLocaleDateString("es-BO")}
                                        </td>

                                        <td className="p-4 font-semibold">
                                            Bs. {Number(venta.total).toFixed(2)}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

        </main>

    );

}

export default AdminVentas;
