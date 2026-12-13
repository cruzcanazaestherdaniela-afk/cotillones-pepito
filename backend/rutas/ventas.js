
import { Router } from "express";
import { db } from "../db.js";
import { soloAdmin } from "../seguridad.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Ventas
 *   description: Registro, consulta y estadísticas de ventas
 */

/**
 * @swagger
 * /api/ventas:
 *   post:
 *     summary: Registrar una venta
 *     description: Registra una venta con los productos y combos seleccionados y calcula el total automáticamente.
 *     tags: [Ventas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - telefono
 *               - items
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: María López
 *               telefono:
 *                 type: string
 *                 example: "76543210"
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - id
 *                     - cantidad
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: "18"
 *                     cantidad:
 *                       type: integer
 *                       example: 2
 *     responses:
 *       201:
 *         description: Venta registrada correctamente.
 *       400:
 *         description: Faltan datos o hay un artículo no válido.
 */
router.post("/", async (req, res) => {
    const { nombre, telefono, items } = req.body ?? {};

    if (!nombre || !/^[0-9]{7,15}$/.test(telefono) || !Array.isArray(items) || !items.length) {
        return res.status(400).json({ mensaje: "Faltan datos del pedido." });
    }

    const detalle = [];
    for (const item of items) {
        const esCombo = String(item.id).startsWith("combo-");
        const [filas] = await db.query(
            esCombo
                ? "SELECT nombre, precio FROM combos WHERE codigo = ? AND activo = 1"
                : "SELECT nombre, precio FROM productos WHERE id = ? AND activo = 1",
            [item.id]
        );
        if (!filas.length || !Number.isInteger(item.cantidad) || item.cantidad < 1) {
            return res.status(400).json({ mensaje: "Hay un artículo no válido." });
        }
        detalle.push({ codigo: String(item.id), cantidad: item.cantidad, ...filas[0] });
    }

    const total = detalle.reduce((suma, d) => suma + d.precio * d.cantidad, 0);

    const conexion = await db.getConnection();
    try {
        await conexion.beginTransaction();
        const [venta] = await conexion.query(
            "INSERT INTO ventas (nombre, telefono, total) VALUES (?, ?, ?)",
            [nombre, telefono, total]
        );
        for (const d of detalle) {
            await conexion.query(
                `INSERT INTO detalle_ventas (venta_id, codigo, nombre, cantidad, precio)
                 VALUES (?, ?, ?, ?, ?)`,
                [venta.insertId, d.codigo, d.nombre, d.cantidad, d.precio]
            );
        }
        await conexion.commit();
        res.status(201).json({ id: venta.insertId, total });
    } catch (error) {
        await conexion.rollback();
        throw error;
    } finally {
        conexion.release();
    }
});

/**
 * @swagger
 * /api/ventas:
 *   get:
 *     summary: Listar ventas
 *     description: Obtiene todas las ventas registradas, ordenadas de la más reciente a la más antigua. Solo administradores.
 *     tags: [Ventas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de ventas.
 *       401:
 *         description: Token no válido o no proporcionado.
 *       403:
 *         description: Acceso permitido únicamente al administrador.
 */
router.get("/", soloAdmin, async (req, res) => {
    const [filas] = await db.query("SELECT * FROM ventas ORDER BY id DESC");
    res.json(filas);
});

/**
 * @swagger
 * /api/ventas/estadisticas/articulos:
 *   get:
 *     summary: Consultar estadísticas de artículos vendidos
 *     description: Obtiene la cantidad total vendida de cada artículo, ordenada de mayor a menor. Solo administradores.
 *     tags: [Ventas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Estadísticas de artículos vendidos.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   nombre:
 *                     type: string
 *                     example: Globos de colores
 *                   cantidad_vendida:
 *                     type: integer
 *                     example: 15
 *       401:
 *         description: Token no válido o no proporcionado.
 *       403:
 *         description: Acceso permitido únicamente al administrador.
 *       500:
 *         description: No se pudieron obtener las estadísticas.
 */
router.get("/estadisticas/articulos", soloAdmin, async (req, res) => {

    try {

        const [filas] = await db.query(`
            SELECT
                nombre,
                SUM(cantidad) AS cantidad_vendida
            FROM detalle_ventas
            GROUP BY codigo, nombre
            ORDER BY cantidad_vendida DESC
        `);

        res.json(filas);

    } catch (error) {

        console.error("Error al obtener estadísticas:", error);

        res.status(500).json({
            mensaje: "No se pudieron obtener las estadísticas."
        });

    }

});

export default router;
