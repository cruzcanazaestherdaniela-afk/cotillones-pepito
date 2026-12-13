import { useState } from "react";
import { ShoppingCart, X, Plus, Minus, Trash2 } from "lucide-react";

import { useCarrito } from "../context/CarritoContext";
import api from "../services/api";

function CarritoLateral() {

    const {
        carrito,
        carritoAbierto,
        setCarritoAbierto,
        aumentarCantidad,
        disminuirCantidad,
        eliminarProducto,
        vaciarCarrito,
        precioTotal
    } = useCarrito();

    const [mostrarCompra, setMostrarCompra] = useState(false);
    const [nombre, setNombre] = useState("");
    const [telefono, setTelefono] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(false);

    if (!carritoAbierto) {
        return null;
    }

    async function confirmarCompra(e) {

        e.preventDefault();
        setMensaje("");

        if (nombre.trim().length < 3) {
            setMensaje("Ingresa un nombre válido.");
            return;
        }

        if (!/^[0-9]{7,15}$/.test(telefono)) {
            setMensaje("El teléfono debe tener entre 7 y 15 números.");
            return;
        }

        try {

            setCargando(true);

            const datosCompra = {
                nombre: nombre.trim(),
                telefono: telefono,
                items: carrito.map((producto) => ({
                    id: producto.id,
                    cantidad: producto.cantidad
                }))
            };

            const respuesta = await api.post("/ventas", datosCompra);

            setMensaje(
                "¡Compra registrada correctamente! Número de venta: " +
                respuesta.data.id
            );

            vaciarCarrito();

            setNombre("");
            setTelefono("");
            setMostrarCompra(false);

        } catch (error) {

            setMensaje(
                error.response?.data?.mensaje ||
                "No se pudo registrar la compra. Intenta nuevamente."
            );

        } finally {

            setCargando(false);

        }

    }

    return (

        <div className="fixed inset-0 z-[100]">

            <div
                className="absolute inset-0 bg-black/40"
                onClick={() => setCarritoAbierto(false)}
            ></div>

            <aside className="absolute right-0 top-0 h-full w-[85vw] max-w-sm bg-white shadow-2xl flex flex-col">

                <div className="flex items-center justify-between p-5 border-b">

                    <div className="flex items-center gap-2">

                        <ShoppingCart className="text-blue-700" size={25} />

                        <h2 className="text-xl font-bold text-blue-800">
                            Mi carrito
                        </h2>

                    </div>

                    <button
                        onClick={() => setCarritoAbierto(false)}
                        className="p-2 hover:bg-gray-100 rounded-full"
                        aria-label="Cerrar carrito"
                    >
                        <X size={23} />
                    </button>

                </div>

                <div className="flex-1 overflow-y-auto p-5">

                    {mensaje && (

                        <div className="mb-5 p-3 rounded-lg bg-blue-50 text-blue-900 text-sm">
                            {mensaje}
                        </div>

                    )}

                    {carrito.length === 0 ? (

                        <div className="text-center py-16">

                            <ShoppingCart
                                size={55}
                                className="mx-auto text-gray-300"
                            />

                            <p className="text-gray-500 mt-4">
                                Tu carrito está vacío.
                            </p>

                            <button
                                onClick={() => setCarritoAbierto(false)}
                                className="mt-5 bg-blue-700 text-white px-5 py-2 rounded-xl"
                            >
                                Seguir comprando
                            </button>

                        </div>

                    ) : (

                        <div className="space-y-5">

                            {carrito.map((producto) => (

                                <div
                                    key={producto.id}
                                    className="flex gap-3 border-b pb-5"
                                >

                                    <img
                                        src={producto.imagen}
                                        alt={producto.nombre}
                                        className="w-20 h-20 object-cover rounded-xl"
                                    />

                                    <div className="flex-1">

                                        <h3 className="font-bold text-blue-800">
                                            {producto.nombre}
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            {producto.presentacion || "Paquete completo"}
                                        </p>

                                        <div className="flex items-center justify-between mt-3">

                                            <div className="flex items-center gap-3">

                                                <button
                                                    onClick={() => disminuirCantidad(producto.id)}
                                                    className="p-1 rounded-lg bg-gray-100 hover:bg-gray-200"
                                                    aria-label="Disminuir cantidad"
                                                >
                                                    <Minus size={16} />
                                                </button>

                                                <span className="font-bold">
                                                    {producto.cantidad}
                                                </span>

                                                <button
                                                    onClick={() => aumentarCantidad(producto.id)}
                                                    className="p-1 rounded-lg bg-gray-100 hover:bg-gray-200"
                                                    aria-label="Aumentar cantidad"
                                                >
                                                    <Plus size={16} />
                                                </button>

                                            </div>

                                            <button
                                                onClick={() => eliminarProducto(producto.id)}
                                                className="text-red-500 hover:text-red-700"
                                                aria-label="Eliminar producto"
                                            >
                                                <Trash2 size={18} />
                                            </button>

                                        </div>

                                        <p className="text-right font-bold text-red-500 mt-2">
                                            Bs {(producto.precio * producto.cantidad).toFixed(2)}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

                {carrito.length > 0 && (

                    <div className="border-t p-5">

                        {!mostrarCompra ? (

                            <>

                                <button
                                    onClick={vaciarCarrito}
                                    className="text-sm text-red-500 hover:underline mb-4"
                                >
                                    Vaciar carrito
                                </button>

                                <div className="flex justify-between text-xl font-bold text-blue-800 mb-5">

                                    <span>Total:</span>

                                    <span>
                                        Bs {precioTotal.toFixed(2)}
                                    </span>

                                </div>

                                <button
                                    onClick={() => {
                                        setMensaje("");
                                        setMostrarCompra(true);
                                    }}
                                    className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl"
                                >
                                    Continuar con la compra
                                </button>

                            </>

                        ) : (

                            <form onSubmit={confirmarCompra}>

                                <h3 className="text-lg font-bold text-blue-900 mb-4">
                                    Datos para realizar la compra
                                </h3>

                                <label className="block text-sm font-medium mb-2">
                                    Nombre completo
                                </label>

                                <input
                                    type="text"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)}
                                    className="w-full border rounded-lg p-3 mb-4"
                                    placeholder="Ingresa tu nombre"
                                    minLength="3"
                                    required
                                />

                                <label className="block text-sm font-medium mb-2">
                                    Número de teléfono
                                </label>

                                <input
                                    type="tel"
                                    value={telefono}
                                    onChange={(e) => setTelefono(e.target.value)}
                                    className="w-full border rounded-lg p-3 mb-4"
                                    placeholder="Ejemplo: 71234567"
                                    maxLength="15"
                                    required
                                />

                                <div className="flex justify-between text-lg font-bold text-blue-900 mb-4">

                                    <span>Total:</span>

                                    <span>
                                        Bs {precioTotal.toFixed(2)}
                                    </span>

                                </div>

                                <button
                                    type="submit"
                                    disabled={cargando}
                                    className="w-full bg-red-800 hover:bg-red-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-xl"
                                >
                                    {cargando ? "Registrando compra..." : "Confirmar compra"}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setMostrarCompra(false);
                                        setMensaje("");
                                    }}
                                    disabled={cargando}
                                    className="w-full mt-3 bg-gray-200 hover:bg-gray-300 py-3 rounded-xl"
                                >
                                    Volver al carrito
                                </button>

                            </form>

                        )}

                    </div>

                )}

            </aside>

        </div>

    );

}

export default CarritoLateral;
