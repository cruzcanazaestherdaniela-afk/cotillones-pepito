
import "dotenv/config";
import express from "express";
import cors from "cors";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

import auth from "./rutas/auth.js";
import productos from "./rutas/productos.js";
import catalogo from "./rutas/catalogo.js";
import cotizaciones from "./rutas/cotizaciones.js";
import ventas from "./rutas/ventas.js";

const app = express();

// DIRECCIONES PERMITIDAS PARA CONECTARSE
const origenesPermitidos = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || origenesPermitidos.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Origen no permitido por CORS"));
        }
    }
}));

app.use(express.json({ limit: "10mb" }));
app.use("/uploads", express.static("uploads"));

// RUTA PARA COMPROBAR QUE EL SERVIDOR FUNCIONA
app.get("/healthz", (req, res) => {
    res.json({ mensaje: "Servidor funcionando correctamente." });
});

// CONFIGURACIÓN DE SWAGGER
const opcionesSwagger = {
    definition: {
        tags: [
            { name: "Productos", description: "Gestión de productos" },
            { name: "Combos", description: "Gestión de combos" },
            { name: "Modelos", description: "Consulta de modelos" },
            { name: "Cotizaciones", description: "Gestión de solicitudes de cotización" },
            { name: "Ventas", description: "Registro y consulta de ventas" },
            { name: "Autenticación", description: "Registro y seguridad de usuarios" }
        ],
        openapi: "3.0.0",
        info: {
            title: "API Cotillones Pepito",
            version: "1.0.0",
            description: "Documentación de la API del sistema Cotillones Pepito"
        },
        servers: [
            {
                url: process.env.RENDER_EXTERNAL_URL || `http://localhost:${process.env.PORT || 3001}`,
                description: "Servidor de Cotillones Pepito"
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        }
    },
    apis: ["./rutas/*.js"]
};

const documentacionSwagger = swaggerJsdoc(opcionesSwagger);

// MOSTRAR DOCUMENTACIÓN
app.use("/swagger.css", express.static("public/swagger.css"));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(documentacionSwagger, {
    customCssUrl: "/swagger.css",
    swaggerOptions: {
        operationsSorter: "alpha"
    }
}));

// RUTAS DE LA API
app.use("/api/auth", auth);
app.use("/api/productos", productos);
app.use("/api", catalogo);
app.use("/api/cotizaciones", cotizaciones);
app.use("/api/ventas", ventas);

// MANEJO DE RUTAS NO ENCONTRADAS
app.use((req, res) => {
    res.status(404).json({ mensaje: "Ruta no encontrada." });
});

// MANEJO DE ERRORES
app.use((error, req, res, next) => {
    console.error(error);
    res.status(error.status || 500).json({
        mensaje: "Ocurrió un error en el servidor."
    });
});

// INICIAR SERVIDOR
const puerto = process.env.PORT || 3001;

app.listen(puerto, () => {
    console.log(`Servidor funcionando en el puerto ${puerto}`);
});
