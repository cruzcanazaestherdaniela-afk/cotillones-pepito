
import { Router } from "express";
import { writeFile, mkdir } from "node:fs/promises";
import crypto from "node:crypto";
import { db } from "../db.js";
import { soloAdmin } from "../seguridad.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Cotizaciones
 *   description: Gestión de solicitudes de cotización
 */

/**
 * @swagger
 * /api/cotizaciones:
 *   get:
 *     summary: Listar cotizaciones activas
 *     description: Obtiene todas las cotizaciones activas. Solo administradores.
 *     tags: [Cotizaciones]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de cotizaciones.
 *       401:
 *         description: Token no válido o no proporcionado.
 *       403:
 *         description: Acceso permitido únicamente al administrador.
 */
router.get("/", soloAdmin, async (req, res) => {

    const [filas] = await db.query(
        "SELECT * FROM cotizaciones WHERE activo = 1 ORDER BY id DESC"
    );

    res.json(filas);

});

/**
 * @swagger
 * /api/cotizaciones:
 *   post:
 *     summary: Registrar una cotización
 *     description: Registra una nueva solicitud de cotización. Permite enviar imágenes en formato base64.
 *     tags: [Cotizaciones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tipo
 *               - modelo
 *               - nombre
 *               - telefono
 *               - cantidad
 *               - diseno
 *             properties:
 *               tipo:
 *                 type: string
 *                 example: mochilas
 *               modelo:
 *                 type: string
 *                 example: Mochila lonchera
 *               nombre:
 *                 type: string
 *                 example: María López
 *               telefono:
 *                 type: string
 *                 example: "76543210"
 *               cantidad:
 *                 type: integer
 *                 example: 20
 *               diseno:
 *                 type: string
 *                 example: Diseño personalizado
 *               fecha:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 example: "2026-12-20"
 *               comentarios:
 *                 type: string
 *                 example: Color azul y amarillo
 *               imagen:
 *                 type: string
 *                 description: Imagen principal en base64 con prefijo data:image.
 *               imagenAdicional:
 *                 type: string
 *                 description: Imagen adicional en base64 con prefijo data:image.
 *     responses:
 *       201:
 *         description: Solicitud enviada correctamente.
 *       400:
 *         description: Datos del formulario no válidos.
 */
router.post("/", async (req, res) => {

    const d = req.body ?? {};

    if (
        !d.tipo ||
        !d.modelo ||
        !d.nombre ||
        !d.diseno ||
        !/^[0-9]{7,15}$/.test(d.telefono) ||
        !(Number(d.cantidad) > 0)
    ) {

        return res.status(400).json({
            mensaje: "Revisa los datos del formulario."
        });

    }

    const imagen = await guardarImagen(d.imagen);
    const imagenAdicional = await guardarImagen(d.imagenAdicional);

    await db.query(
        `INSERT INTO cotizaciones
        (tipo, modelo, nombre, telefono, cantidad, diseno,
         fecha_entrega, comentarios, imagen, imagen_adicional, activo)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
        [
            d.tipo,
            d.modelo,
            d.nombre.trim(),
            d.telefono,
            Number(d.cantidad),
            d.diseno,
            d.fecha || null,
            d.comentarios || "",
            imagen,
            imagenAdicional
        ]
    );

    res.status(201).json({
        mensaje: "Solicitud enviada correctamente."
    });

});

/**
 * @swagger
 * /api/cotizaciones/{id}:
 *   patch:
 *     summary: Actualizar una cotización
 *     description: Modifica los datos de una cotización activa. Solo administradores.
 *     tags: [Cotizaciones]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador de la cotización.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tipo
 *               - modelo
 *               - nombre
 *               - telefono
 *               - cantidad
 *               - diseno
 *             properties:
 *               tipo:
 *                 type: string
 *                 example: mochilas
 *               modelo:
 *                 type: string
 *                 example: Mochila lonchera
 *               nombre:
 *                 type: string
 *                 example: María López
 *               telefono:
 *                 type: string
 *                 example: "76543210"
 *               cantidad:
 *                 type: integer
 *                 example: 20
 *               diseno:
 *                 type: string
 *                 example: Diseño personalizado
 *               fecha:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *               comentarios:
 *                 type: string
 *     responses:
 *       200:
 *         description: Cotización actualizada correctamente.
 *       400:
 *         description: Datos del formulario no válidos.
 *       401:
 *         description: Token no válido o no proporcionado.
 *       403:
 *         description: Acceso permitido únicamente al administrador.
 *       404:
 *         description: Cotización no encontrada.
 */
router.patch("/:id", soloAdmin, async (req, res) => {

    const d = req.body ?? {};

    if (
        !d.tipo ||
        !d.modelo ||
        !d.nombre ||
        !d.diseno ||
        !/^[0-9]{7,15}$/.test(d.telefono) ||
        !(Number(d.cantidad) > 0)
    ) {

        return res.status(400).json({
            mensaje: "Revisa los datos del formulario."
        });

    }

    await db.query(
        `UPDATE cotizaciones SET
            tipo = ?,
            modelo = ?,
            nombre = ?,
            telefono = ?,
            cantidad = ?,
            diseno = ?,
            fecha_entrega = ?,
            comentarios = ?
         WHERE id = ? AND activo = 1`,
        [
            d.tipo,
            d.modelo,
            d.nombre.trim(),
            d.telefono,
            Number(d.cantidad),
            d.diseno,
            d.fecha || null,
            d.comentarios || "",
            req.params.id
        ]
    ).then(([resultado]) => {

        if (!resultado.affectedRows) {
            throw Object.assign(
                new Error("Cotización no encontrada."),
                { status: 404 }
            );
        }

    });

    res.json({
        mensaje: "Cotización actualizada correctamente."
    });

});

/**
 * @swagger
 * /api/cotizaciones/{id}:
 *   delete:
 *     summary: Eliminar una cotización
 *     description: Realiza una eliminación lógica cambiando el campo activo a 0. Solo administradores.
 *     tags: [Cotizaciones]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador de la cotización.
 *     responses:
 *       200:
 *         description: Cotización eliminada correctamente.
 *       401:
 *         description: Token no válido o no proporcionado.
 *       403:
 *         description: Acceso permitido únicamente al administrador.
 *       404:
 *         description: Cotización no encontrada.
 */
router.delete("/:id", soloAdmin, async (req, res) => {

    const [resultado] = await db.query(
        "UPDATE cotizaciones SET activo = 0 WHERE id = ? AND activo = 1",
        [req.params.id]
    );

    if (!resultado.affectedRows) {

        return res.status(404).json({
            mensaje: "Cotización no encontrada."
        });

    }

    res.json({
        mensaje: "Cotización eliminada correctamente."
    });

});

async function guardarImagen(base64) {

    if (!base64) return null;

    const partes = /^data:image\/(png|jpeg|webp);base64,(.+)$/.exec(base64);

    if (!partes) {
        throw Object.assign(new Error("Imagen no válida"), { status: 400 });
    }

    await mkdir("uploads", { recursive: true });

    const archivo = `${crypto.randomUUID()}.${partes[1]}`;

    await writeFile(
        `uploads/${archivo}`,
        Buffer.from(partes[2], "base64")
    );

    return `/uploads/${archivo}`;

}

export default router;
