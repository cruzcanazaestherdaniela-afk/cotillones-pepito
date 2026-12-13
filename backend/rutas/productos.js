import { Router } from "express";
import { db } from "../db.js";
import { soloAdmin } from "../seguridad.js";

const router = Router();


/**
 * @swagger
 * tags:
 *   - name: Productos
 *     description: Administración de productos
 */

/**
 * @swagger
 * /api/productos:
 *   get:
 *     summary: Obtener productos activos
 *     tags: [Productos]
 *     parameters:
 *       - in: query
 *         name: categoria
 *         schema:
 *           type: string
 *         required: false
 *         description: Filtrar por categoría
 *     responses:
 *       200:
 *         description: Lista de productos
 *
 *   post:
 *     summary: Registrar un producto
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - categoria
 *               - precio
 *             properties:
 *               nombre:
 *                 type: string
 *               categoria:
 *                 type: string
 *               material:
 *                 type: string
 *               precio:
 *                 type: number
 *               presentacion:
 *                 type: string
 *               tipoVenta:
 *                 type: string
 *               imagen:
 *                 type: string
 *               activo:
 *                 type: boolean
 *               nuevo:
 *                 type: boolean
 *               masVendido:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Producto creado
 *       400:
 *         description: Faltan datos
 */

/**
 * @swagger
 * /api/productos/{id}:
 *   get:
 *     summary: Obtener un producto por ID
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto encontrado
 *       404:
 *         description: Producto no encontrado
 *
 *   patch:
 *     summary: Modificar un producto
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - categoria
 *               - precio
 *             properties:
 *               nombre:
 *                 type: string
 *               categoria:
 *                 type: string
 *               material:
 *                 type: string
 *               precio:
 *                 type: number
 *               presentacion:
 *                 type: string
 *               tipoVenta:
 *                 type: string
 *               imagen:
 *                 type: string
 *               activo:
 *                 type: boolean
 *               nuevo:
 *                 type: boolean
 *               masVendido:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Producto actualizado
 *       400:
 *         description: Faltan datos
 *       404:
 *         description: Producto no encontrado
 *
 *   delete:
 *     summary: Eliminar un producto lógicamente
 *     description: Cambia el estado activo a false sin borrar el registro de la base de datos.
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto eliminado
 *       404:
 *         description: Producto no encontrado
 */

const columnas = `id, nombre, categoria, material, precio, presentacion,
    tipo_venta AS tipoVenta, imagen, activo, nuevo, mas_vendido AS masVendido`;

const aProducto = (p) => ({
    ...p, activo: !!p.activo, nuevo: !!p.nuevo, masVendido: !!p.masVendido
});

const valores = (d) => [
    d.nombre, d.categoria, d.material ?? "", d.precio, d.presentacion ?? "",
    d.tipoVenta ?? "Unidad", d.imagen ?? "", d.activo ?? true,
    d.nuevo ?? false, d.masVendido ?? false
];

const valido = (d) => d && d.nombre && d.categoria && Number(d.precio) > 0;


router.get("/", async (req, res) => {
    const { categoria } = req.query;
    const [filas] = await db.query(
        `SELECT ${columnas} FROM productos WHERE activo = 1
         ${categoria ? "AND categoria = ?" : ""} ORDER BY id`,
        categoria ? [categoria] : []
    );
    res.json(filas.map(aProducto));
});


// CONSULTAR TODOS LOS PRODUCTOS PARA EL ADMINISTRADOR
router.get("/admin/todos", soloAdmin, async (req, res) => {

    const [filas] = await db.query(
        `SELECT ${columnas} FROM productos ORDER BY id`
    );

    res.json(filas.map(aProducto));

});


router.get("/:id", async (req, res) => {
    const [filas] = await db.query(
        `SELECT ${columnas} FROM productos WHERE id = ? AND activo = 1`, [req.params.id]
    );
    if (!filas.length) return res.status(404).json({ mensaje: "Producto no encontrado." });
    res.json(aProducto(filas[0]));
});

router.post("/", soloAdmin, async (req, res) => {

    if (!valido(req.body)) {
        return res.status(400).json({ mensaje: "Faltan datos." });
    }

    const [r] = await db.query(
        `INSERT INTO productos (nombre, categoria, material, precio, presentacion,
         tipo_venta, imagen, activo, nuevo, mas_vendido) VALUES (?,?,?,?,?,?,?,?,?,?)`,
        valores(req.body)
    );

    res.status(201).json({
        id: r.insertId,
        mensaje: "Producto creado."
    });

});


router.patch("/:id/estado", soloAdmin, async (req, res) => {

    const { activo } = req.body;

    if (typeof activo !== "boolean") {
        return res.status(400).json({
            mensaje: "El estado del producto no es válido."
        });
    }

    const [resultado] = await db.query(
        "UPDATE productos SET activo = ? WHERE id = ?",
        [activo ? 1 : 0, req.params.id]
    );

    if (!resultado.affectedRows) {
        return res.status(404).json({
            mensaje: "Producto no encontrado."
        });
    }

    res.json({
        mensaje: activo
            ? "Producto activado correctamente."
            : "Producto inactivado correctamente."
    });

});


router.patch("/:id", soloAdmin, async (req, res) => {
    if (!valido(req.body)) return res.status(400).json({ mensaje: "Faltan datos." });
    const [r] = await db.query(
        `UPDATE productos SET nombre=?, categoria=?, material=?, precio=?, presentacion=?,
         tipo_venta=?, imagen=?, activo=?, nuevo=?, mas_vendido=? WHERE id=?`,
        [...valores(req.body), req.params.id]
    );
    if (!r.affectedRows) return res.status(404).json({ mensaje: "Producto no encontrado." });
    res.json({ mensaje: "Producto actualizado." });
});

// No se borra de verdad: se desactiva
router.delete("/:id", soloAdmin, async (req, res) => {
    const [r] = await db.query("UPDATE productos SET activo = 0 WHERE id = ?", [req.params.id]);
    if (!r.affectedRows) return res.status(404).json({ mensaje: "Producto no encontrado." });
    res.json({ mensaje: "Producto eliminado." });
});

export default router;
