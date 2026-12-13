import { Router } from "express";
import { db } from "../db.js";
import { soloAdmin } from "../seguridad.js";

const router = Router();

/**
 * @openapi
 * tags:
 *   - name: Combos
 *     description: Administración de combos
 *   - name: Modelos
 *     description: Administración de modelos para pedidos personalizados
 */

function aCombo(combo) {

    return {
        ...combo,
        id: combo.codigo,
        incluye: (combo.incluye || "").split("|").filter(Boolean),
        activo: Boolean(combo.activo)
    };

}

function prepararIncluye(incluye) {

    if (Array.isArray(incluye)) {
        return incluye.join("|");
    }

    return incluye || "";

}

function valido(datos) {

    return datos &&
        typeof datos.nombre === "string" &&
        datos.nombre.trim().length >= 3 &&
        typeof datos.categoria === "string" &&
        datos.categoria.trim() !== "" &&
        Number(datos.precio) > 0;

}

function validoModelo(datos) {

    return datos &&
        typeof datos.tipo === "string" &&
        datos.tipo.trim() !== "" &&
        typeof datos.nombre === "string" &&
        datos.nombre.trim().length >= 3 &&
        typeof datos.slug === "string" &&
        datos.slug.trim() !== "";

}

async function generarCodigo() {

    const [filas] = await db.query(
        "SELECT codigo FROM combos WHERE codigo LIKE 'combo-%'"
    );

    let mayor = 0;

    for (const fila of filas) {

        const numero = Number(fila.codigo.replace("combo-", ""));

        if (Number.isInteger(numero) && numero > mayor) {
            mayor = numero;
        }

    }

    return `combo-${mayor + 1}`;

}


/* =========================
   RUTAS DE COMBOS
========================= */

/**
 * @openapi
 * /api/combos:
 *   get:
 *     summary: Obtener combos activos
 *     tags: [Combos]
 *     responses:
 *       200:
 *         description: Lista de combos obtenida correctamente.
 */
router.get("/combos", async (req, res) => {

    const [filas] = await db.query(
        "SELECT * FROM combos WHERE activo = 1 ORDER BY codigo"
    );

    res.json(filas.map(aCombo));

});


/**
 * @openapi
 * /api/combos:
 *   post:
 *     summary: Registrar un combo
 *     tags: [Combos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, categoria, precio]
 *             properties:
 *               nombre:
 *                 type: string
 *               categoria:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               incluye:
 *                 type: array
 *                 items:
 *                   type: string
 *               precio:
 *                 type: number
 *               imagen:
 *                 type: string
 *     responses:
 *       201:
 *         description: Combo registrado correctamente.
 */
router.post("/combos", soloAdmin, async (req, res) => {

    const datos = req.body;

    if (!valido(datos)) {
        return res.status(400).json({
            mensaje: "Revisa el nombre, categoría y precio del combo."
        });
    }

    const codigo = await generarCodigo();

    await db.query(
        `INSERT INTO combos
        (codigo, nombre, categoria, descripcion, incluye, precio, imagen, activo)
        VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
        [
            codigo,
            datos.nombre.trim(),
            datos.categoria.trim(),
            datos.descripcion || "",
            prepararIncluye(datos.incluye),
            Number(datos.precio),
            datos.imagen || ""
        ]
    );

    res.status(201).json({
        id: codigo,
        mensaje: "Combo registrado correctamente."
    });

});


/**
 * @openapi
 * /api/combos/{id}:
 *   patch:
 *     summary: Modificar un combo
 *     tags: [Combos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, categoria, precio]
 *             properties:
 *               nombre:
 *                 type: string
 *               categoria:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               incluye:
 *                 type: array
 *                 items:
 *                   type: string
 *               precio:
 *                 type: number
 *               imagen:
 *                 type: string
 *     responses:
 *       200:
 *         description: Combo actualizado correctamente.
 */
router.patch("/combos/:id", soloAdmin, async (req, res) => {

    const datos = req.body;

    if (!valido(datos)) {
        return res.status(400).json({
            mensaje: "Revisa el nombre, categoría y precio del combo."
        });
    }

    const [resultado] = await db.query(
        `UPDATE combos SET
            nombre = ?,
            categoria = ?,
            descripcion = ?,
            incluye = ?,
            precio = ?,
            imagen = ?
         WHERE codigo = ? AND activo = 1`,
        [
            datos.nombre.trim(),
            datos.categoria.trim(),
            datos.descripcion || "",
            prepararIncluye(datos.incluye),
            Number(datos.precio),
            datos.imagen || "",
            req.params.id
        ]
    );

    if (!resultado.affectedRows) {
        return res.status(404).json({
            mensaje: "Combo no encontrado."
        });
    }

    res.json({
        mensaje: "Combo actualizado correctamente."
    });

});


/**
 * @openapi
 * /api/combos/{id}:
 *   delete:
 *     summary: Eliminar un combo lógicamente
 *     tags: [Combos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Combo eliminado correctamente.
 */
router.delete("/combos/:id", soloAdmin, async (req, res) => {

    const [resultado] = await db.query(
        "UPDATE combos SET activo = 0 WHERE codigo = ? AND activo = 1",
        [req.params.id]
    );

    if (!resultado.affectedRows) {
        return res.status(404).json({
            mensaje: "Combo no encontrado."
        });
    }

    res.json({
        mensaje: "Combo eliminado correctamente."
    });

});


/* =========================
   RUTAS DE MODELOS
========================= */

/**
 * @openapi
 * /api/modelos/{tipo}:
 *   get:
 *     summary: Obtener modelos activos por tipo
 *     tags: [Modelos]
 *     parameters:
 *       - in: path
 *         name: tipo
 *         required: true
 *         schema:
 *           type: string
 *         example: mochilas
 *     responses:
 *       200:
 *         description: Lista de modelos obtenida correctamente.
 */
router.get("/modelos/:tipo", async (req, res) => {

    const [filas] = await db.query(
        "SELECT * FROM modelos WHERE tipo = ? AND activo = 1",
        [req.params.tipo]
    );

    res.json(filas);

});


/**
 * @openapi
 * /api/modelos:
 *   post:
 *     summary: Registrar un modelo
 *     tags: [Modelos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [tipo, nombre, slug]
 *             properties:
 *               tipo:
 *                 type: string
 *                 example: mochilas
 *               nombre:
 *                 type: string
 *                 example: Mochila Lonchera
 *               slug:
 *                 type: string
 *                 example: lonchera
 *               descripcion:
 *                 type: string
 *               material:
 *                 type: string
 *               imagen:
 *                 type: string
 *     responses:
 *       201:
 *         description: Modelo registrado correctamente.
 */
router.post("/modelos", soloAdmin, async (req, res) => {

    const datos = req.body;

    if (!validoModelo(datos)) {
        return res.status(400).json({
            mensaje: "Revisa el tipo, nombre y slug del modelo."
        });
    }

    const [resultado] = await db.query(
        `INSERT INTO modelos
        (tipo, nombre, slug, descripcion, material, imagen, activo)
        VALUES (?, ?, ?, ?, ?, ?, 1)`,
        [
            datos.tipo.trim(),
            datos.nombre.trim(),
            datos.slug.trim(),
            datos.descripcion || "",
            datos.material || "",
            datos.imagen || ""
        ]
    );

    res.status(201).json({
        id: resultado.insertId,
        mensaje: "Modelo registrado correctamente."
    });

});


/**
 * @openapi
 * /api/modelos/{id}:
 *   patch:
 *     summary: Modificar un modelo
 *     tags: [Modelos]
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
 *             required: [tipo, nombre, slug]
 *             properties:
 *               tipo:
 *                 type: string
 *               nombre:
 *                 type: string
 *               slug:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               material:
 *                 type: string
 *               imagen:
 *                 type: string
 *     responses:
 *       200:
 *         description: Modelo actualizado correctamente.
 */
router.patch("/modelos/:id", soloAdmin, async (req, res) => {

    const datos = req.body;

    if (!validoModelo(datos)) {
        return res.status(400).json({
            mensaje: "Revisa el tipo, nombre y slug del modelo."
        });
    }

    const [resultado] = await db.query(
        `UPDATE modelos SET
            tipo = ?,
            nombre = ?,
            slug = ?,
            descripcion = ?,
            material = ?,
            imagen = ?
         WHERE id = ? AND activo = 1`,
        [
            datos.tipo.trim(),
            datos.nombre.trim(),
            datos.slug.trim(),
            datos.descripcion || "",
            datos.material || "",
            datos.imagen || "",
            req.params.id
        ]
    );

    if (!resultado.affectedRows) {
        return res.status(404).json({
            mensaje: "Modelo no encontrado."
        });
    }

    res.json({
        mensaje: "Modelo actualizado correctamente."
    });

});


/**
 * @openapi
 * /api/modelos/{id}:
 *   delete:
 *     summary: Eliminar un modelo lógicamente
 *     tags: [Modelos]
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
 *         description: Modelo eliminado correctamente.
 */
router.delete("/modelos/:id", soloAdmin, async (req, res) => {

    const [resultado] = await db.query(
        "UPDATE modelos SET activo = 0 WHERE id = ? AND activo = 1",
        [req.params.id]
    );

    if (!resultado.affectedRows) {
        return res.status(404).json({
            mensaje: "Modelo no encontrado."
        });
    }

    res.json({
        mensaje: "Modelo eliminado correctamente."
    });

});

export default router;
