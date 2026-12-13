import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Inicio from "./pages/Inicio";
import Productos from "./pages/Productos";
import DetalleProducto from "./pages/DetalleProducto";
import Combos from "./pages/Combos";
import DetalleCombo from "./pages/DetalleCombo";
import CatalogoPedidos from "./pages/CatalogoPedidos";
import CotizacionPedido from "./pages/CotizacionPedido";
import Nosotros from "./pages/Nosotros";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import NoEncontrado from "./pages/NoEncontrado";
import RecuperarPassword from "./pages/RecuperarPassword";
import CarritoLateral from "./components/CarritoLateral";
import ProteccionAdmin from "./components/ProteccionAdmin";
import AdminInicio from "./pages/AdminInicio";
import AdminProductos from "./pages/AdminProductos";
import AdminCombos from "./pages/AdminCombos";
import AdminCotizaciones from "./pages/AdminCotizaciones";
import AdminAccesos from "./pages/AdminAccesos";
import RestablecerPassword from "./pages/RestablecerPassword";
import AdminVentas from "./pages/AdminVentas";
import AdminModelos from "./pages/AdminModelos";

function App() {

  return (

    <div className="min-h-screen flex flex-col">

      <Navbar />

      <div className="flex-1">

        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/:categoria" element={<Productos />} />
          <Route path="/catalogo/:id" element={<DetalleProducto />} />
          <Route path="/combos" element={<Combos />} />
          <Route path="/combos/:categoria" element={<Combos />} />
          <Route path="/combos/detalle/:id" element={<DetalleCombo />} />
          <Route path="/pedidos/:tipo" element={<CatalogoPedidos />} />
          <Route path="/pedidos/:tipo/:modelo" element={<CotizacionPedido />} />
          <Route path="/Nosotros" element={<Nosotros />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="*" element={<NoEncontrado />} />
          <Route path="/recuperar-password" element={<RecuperarPassword />} />
          <Route path="/restablecer-password" element={<RestablecerPassword />} />
          <Route path="/admin" element={<ProteccionAdmin><AdminInicio /></ProteccionAdmin>}/>
          <Route path="/admin/productos" element={<ProteccionAdmin> <AdminProductos /> </ProteccionAdmin>} />
          <Route path="/admin/combos" element={<ProteccionAdmin> <AdminCombos /> </ProteccionAdmin>} />
          <Route path="/admin/modelos" element={<ProteccionAdmin> <AdminModelos /> </ProteccionAdmin>} />
          <Route path="/admin/cotizaciones" element={<ProteccionAdmin> <AdminCotizaciones /> </ProteccionAdmin>} />
          <Route path="/admin/ventas" element={<ProteccionAdmin> <AdminVentas /> </ProteccionAdmin>} />
          <Route path="/admin/accesos" element={<ProteccionAdmin> <AdminAccesos /> </ProteccionAdmin>} />
          
        </Routes>

      </div>

      <Footer />
      <CarritoLateral />

    </div>

  );

}

export default App;
