import { Link } from "react-router-dom";
import CarruselBanner from "../components/CarruselBanner";
import CarruselNovedades from "../components/CarruselNovedades";
import CarruselCombosTematicos from "../components/CarruselCombosTematicos";
import CarruselMasVendidos from "../components/CarruselMasVendidos";
import PromocionesInicio from "../components/PromocionesInicio";
function Inicio() {
    return (
        <main>
            <CarruselBanner />
            <CarruselNovedades />
            <CarruselMasVendidos />
            <CarruselCombosTematicos />
            <PromocionesInicio />
        </main>
    );
}

export default Inicio;
