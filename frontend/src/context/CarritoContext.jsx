import { createContext, useContext, useState } from "react";

const CarritoContext = createContext();

export function CarritoProvider({ children }) {

    const [carrito, setCarrito] = useState([]);
    const [carritoAbierto, setCarritoAbierto] = useState(false);

    function agregarProducto(producto) {

        const productoExiste = carrito.find(
            (elemento) => elemento.id === producto.id
        );

        if (productoExiste) {

            setCarrito(
                carrito.map((elemento) =>
                    elemento.id === producto.id
                        ? { ...elemento, cantidad: elemento.cantidad + 1 }
                        : elemento
                )
            );

        } else {

            setCarrito([
                ...carrito,
                { ...producto, cantidad: 1 }
            ]);

        }

    }

    function aumentarCantidad(id) {

        setCarrito(
            carrito.map((producto) =>
                producto.id === id
                    ? { ...producto, cantidad: producto.cantidad + 1 }
                    : producto
            )
        );

    }

    function disminuirCantidad(id) {

        setCarrito(
            carrito
                .map((producto) =>
                    producto.id === id
                        ? { ...producto, cantidad: producto.cantidad - 1 }
                        : producto
                )
                .filter((producto) => producto.cantidad > 0)
        );

    }

    function eliminarProducto(id) {

        setCarrito(
            carrito.filter((producto) => producto.id !== id)
        );

    }

    function vaciarCarrito() {
        setCarrito([]);
    }

    const cantidadTotal = carrito.reduce(
        (total, producto) => total + producto.cantidad,
        0
    );

    const precioTotal = carrito.reduce(
        (total, producto) =>
            total + producto.precio * producto.cantidad,
        0
    );

    return (
        <CarritoContext.Provider
            value={{
                carrito,
                carritoAbierto,
                setCarritoAbierto,
                agregarProducto,
                aumentarCantidad,
                disminuirCantidad,
                eliminarProducto,
                vaciarCarrito,
                cantidadTotal,
                precioTotal
            }}
        >
            {children}
        </CarritoContext.Provider>
    );

}

export function useCarrito() {
    return useContext(CarritoContext);
}
