import { Router } from "express";
import { db } from "../db.js";
import {
    encriptar,
    verificar,
    crearToken,
    verificarToken,
    soloAdmin
} from "../seguridad.js";
import {
    randomUUID,
    randomBytes,
    createHash,
    randomInt
} from "node:crypto";
import { enviarCorreo } from "../correo.js";

const router = Router();
const captchas = new Map();

// OBTENER Y NORMALIZAR LA IP DEL CLIENTE

function obtenerIpCliente(req) {

    let ip = req.headers["x-forwarded-for"]?.split(",")[0].trim()
        || req.socket.remoteAddress
        || null;

    console.log("IP ORIGINAL:", ip);

    if (ip === "::1" || ip === "::") {
        ip = "127.0.0.1";
    }

    if (ip?.startsWith("::ffff:")) {
        ip = ip.replace("::ffff:", "");
    }

    console.log("IP QUE SE GUARDARA:", ip);

    return ip;

}


// GENERAR CÓDIGO CAPTCHA
function generarCodigoCaptcha() {

    const caracteres = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let codigo = "";

    for (let i = 0; i < 6; i++) {

        const posicion = randomInt(0, caracteres.length);
        codigo += caracteres[posicion];

    }

    return codigo;

}

// GENERAR IMAGEN CAPTCHA
function generarImagenCaptcha(codigo) {

    let letras = "";

    for (let i = 0; i < codigo.length; i++) {

        const posicionX = 30 + (i * 38);
        const posicionY = 48 + randomInt(-5, 6);
        const rotacion = randomInt(-15, 16);

        letras += `
            <text
                x="${posicionX}"
                y="${posicionY}"
                transform="rotate(${rotacion} ${posicionX} ${posicionY})"
                font-size="32"
                font-weight="bold"
                font-family="Arial"
                fill="#172554">
                ${codigo[i]}
            </text>
        `;

    }

    let lineas = "";

    for (let i = 0; i < 6; i++) {

        const x1 = randomInt(0, 220);
        const y1 = randomInt(0, 75);
        const x2 = randomInt(0, 220);
        const y2 = randomInt(0, 75);

        lineas += `
            <line
                x1="${x1}"
                y1="${y1}"
                x2="${x2}"
                y2="${y2}"
                stroke="#93c5fd"
                stroke-width="2"/>
        `;

    }

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="230"
             height="75"
             viewBox="0 0 230 75">

            <rect width="230" height="75" fill="#eff6ff"/>

            ${lineas}

            ${letras}

        </svg>
    `;

    return "data:image/svg+xml;base64," +
        Buffer.from(svg).toString("base64");

}

/**
 * @swagger
 * tags:
 *   name: Autenticación
 *   description: Registro, inicio de sesión y seguridad de usuarios
 */

/**
 * @swagger
 * /api/auth/captcha:
 *   get:
 *     summary: Generar CAPTCHA
 *     description: Genera una imagen CAPTCHA con seis letras y números aleatorios.
 *     tags: [Autenticación]
 *     responses:
 *       200:
 *         description: CAPTCHA generado correctamente.
 */

/**
 * @swagger
 * /api/auth/registro:
 *   post:
 *     summary: Registrar un usuario
 *     description: Crea una cuenta nueva y almacena la contraseña de forma protegida.
 *     tags: [Autenticación]
 *     responses:
 *       201:
 *         description: Cuenta creada correctamente.
 *       400:
 *         description: Datos del formulario no válidos.
 *       409:
 *         description: El correo ya está registrado.
 */

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     description: Verifica las credenciales y el CAPTCHA. Bloquea temporalmente la cuenta después de tres intentos fallidos.
 *     tags: [Autenticación]
 *     responses:
 *       200:
 *         description: Inicio de sesión correcto.
 *       400:
 *         description: CAPTCHA incorrecto o vencido.
 *       401:
 *         description: Correo o contraseña incorrectos.
 *       423:
 *         description: Cuenta bloqueada temporalmente. También devuelve los segundos restantes.
 */

/**
 * @swagger
 * /api/auth/recuperar-password:
 *   post:
 *     summary: Solicitar recuperación de contraseña
 *     description: Envía un enlace de recuperación al correo registrado. El enlace vence en 15 minutos.
 *     tags: [Autenticación]
 *     responses:
 *       200:
 *         description: Se procesó la solicitud de recuperación.
 *       400:
 *         description: Correo electrónico no válido.
 *       500:
 *         description: No se pudo procesar la solicitud.
 */

/**
 * @swagger
 * /api/auth/restablecer-password:
 *   post:
 *     summary: Restablecer contraseña
 *     description: Cambia la contraseña utilizando un token de recuperación vigente y de un solo uso.
 *     tags: [Autenticación]
 *     responses:
 *       200:
 *         description: Contraseña actualizada correctamente.
 *       400:
 *         description: Token vencido, utilizado o contraseña no válida.
 *       500:
 *         description: No se pudo actualizar la contraseña.
 */

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Cerrar sesión
 *     description: Registra el cierre de sesión del usuario autenticado.
 *     tags: [Autenticación]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Cierre de sesión registrado correctamente.
 *       401:
 *         description: Sesión no válida o expirada.
 *       404:
 *         description: Usuario no encontrado.
 */

/**
 * @swagger
 * /api/auth/accesos:
 *   get:
 *     summary: Consultar registro de accesos
 *     description: Obtiene el historial de inicios y cierres de sesión. Solo administradores.
 *     tags: [Autenticación]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Registro de accesos obtenido correctamente.
 *       401:
 *         description: Token no válido o no proporcionado.
 *       403:
 *         description: Acceso permitido únicamente al administrador.
 *       500:
 *         description: Error al obtener el registro de accesos.
 */

// RUTA PARA GENERAR CAPTCHA
router.get("/captcha", (req, res) => {

    for (const [id, captcha] of captchas) {

        if (captcha.expira < Date.now()) {
            captchas.delete(id);
        }

    }

    const codigo = generarCodigoCaptcha();
    const captchaId = randomUUID();

    captchas.set(captchaId, {
        respuesta: codigo,
        expira: Date.now() + 5 * 60 * 1000
    });

    const imagen = generarImagenCaptcha(codigo);

    res.json({
        captchaId,
        imagen
    });

});

// REGISTRAR USUARIO
router.post("/registro", async (req, res) => {

    const { nombre, correo, telefono, password } = req.body ?? {};

    if (
        !nombre || nombre.trim().length < 3 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) ||
        !/^[0-9]{7,15}$/.test(telefono) ||
        !password || password.length < 8
    ) {

        return res.status(400).json({
            mensaje: "Revisa los datos del formulario."
        });

    }

    const [existe] = await db.query(
        "SELECT id FROM usuarios WHERE correo = ?",
        [correo]
    );

    if (existe.length > 0) {

        return res.status(409).json({
            mensaje: "Ese correo ya está registrado."
        });

    }

    await db.query(
        `INSERT INTO usuarios
        (nombre, correo, telefono, password)
        VALUES (?, ?, ?, ?)`,
        [nombre.trim(), correo, telefono, encriptar(password)]
    );

    res.status(201).json({
        mensaje: "Cuenta creada correctamente."
    });

});

// INICIAR SESIÓN
router.post("/login", async (req, res) => {

    const {
        correo,
        password,
        captchaId,
        captchaRespuesta
    } = req.body ?? {};

    const captcha = captchas.get(captchaId);

    if (!captcha || captcha.expira < Date.now()) {

        captchas.delete(captchaId);

        return res.status(400).json({
            mensaje: "El CAPTCHA venció o no es válido. Genera uno nuevo."
        });

    }

    captchas.delete(captchaId);

    if (
        String(captchaRespuesta ?? "").trim().toUpperCase() !==
        String(captcha.respuesta).toUpperCase()
    ) {

        return res.status(400).json({
            mensaje: "La respuesta del CAPTCHA es incorrecta."
        });

    }

    const [filas] = await db.query(
        "SELECT * FROM usuarios WHERE correo = ?",
        [correo ?? ""]
    );

    const usuario = filas[0];

    if (!usuario) {

        return res.status(401).json({
            mensaje: "Correo o contraseña incorrectos."
        });

    }

    // VERIFICAR SI LA CUENTA ESTA BLOQUEADA
    const [bloqueo] = await db.query(
        `SELECT
            bloqueado_hasta > NOW() AS bloqueado,
            GREATEST(
                TIMESTAMPDIFF(SECOND, NOW(), bloqueado_hasta),
                0
            ) AS segundosRestantes
         FROM usuarios
         WHERE id = ?`,
        [usuario.id]
    );

    if (bloqueo[0].bloqueado) {

        return res.status(423).json({
            mensaje: "Tu cuenta está bloqueada temporalmente.",
            segundosRestantes: Number(bloqueo[0].segundosRestantes)
        });

    }

    // REINICIAR INTENTOS SI EL BLOQUEO YA TERMINO
    await db.query(
        `UPDATE usuarios
         SET intentos_fallidos = 0,
             bloqueado_hasta = NULL
         WHERE id = ?
         AND bloqueado_hasta IS NOT NULL
         AND bloqueado_hasta <= NOW()`,
        [usuario.id]
    );

    // VERIFICAR CONTRASEÑA
    if (!verificar(String(password ?? ""), usuario.password)) {

        await db.query(
            `UPDATE usuarios
             SET bloqueado_hasta = CASE
                     WHEN intentos_fallidos + 1 >= 3
                     THEN DATE_ADD(NOW(), INTERVAL 15 MINUTE)
                     ELSE NULL
                 END,
                 intentos_fallidos = intentos_fallidos + 1
             WHERE id = ?`,
            [usuario.id]
        );

        const [resultado] = await db.query(
            `SELECT intentos_fallidos
             FROM usuarios
             WHERE id = ?`,
            [usuario.id]
        );

        const intentos = resultado[0].intentos_fallidos;

        // SI LLEGA A 3 INTENTOS, DEVOLVER EL TIEMPO RESTANTE
        if (intentos >= 3) {

            const [tiempo] = await db.query(
                `SELECT GREATEST(
                    TIMESTAMPDIFF(SECOND, NOW(), bloqueado_hasta),
                    0
                ) AS segundosRestantes
                 FROM usuarios
                 WHERE id = ?`,
                [usuario.id]
            );

            return res.status(423).json({
                mensaje: "Has superado los 3 intentos. Tu cuenta está bloqueada temporalmente.",
                segundosRestantes: Number(tiempo[0].segundosRestantes)
            });

        }

        return res.status(401).json({
            mensaje: `Correo o contraseña incorrectos. Intento ${intentos} de 3.`
        });

    }

    // INICIO DE SESION CORRECTO: REINICIAR INTENTOS
    await db.query(
        `UPDATE usuarios
         SET intentos_fallidos = 0,
             bloqueado_hasta = NULL
         WHERE id = ?`,
        [usuario.id]
    );

    // REGISTRAR INICIO DE SESIÓN
    const ip = obtenerIpCliente(req);
    const navegador = req.headers["user-agent"] || "Desconocido";

    await db.query(
        `INSERT INTO registro_accesos
        (usuario_id, correo, accion, ip, navegador)
        VALUES (?, ?, 'LOGIN', ?, ?)`,
        [usuario.id, usuario.correo, ip, navegador]
    );

    res.json({
        token: crearToken(usuario),
        usuario: {
            id: usuario.id,
            nombre: usuario.nombre,
            correo: usuario.correo,
            rol: usuario.rol
        }
    });

});

// SOLICITAR RECUPERACIÓN DE CONTRASEÑA
router.post("/recuperar-password", async (req, res) => {

    try {

        const { correo } = req.body ?? {};

        if (!correo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {

            return res.status(400).json({
                mensaje: "Ingresa un correo electrónico válido."
            });

        }

        const respuesta = {
            mensaje: "Si el correo está registrado, recibirás un enlace para recuperar tu contraseña."
        };

        const [usuarios] = await db.query(
            "SELECT id, nombre, correo FROM usuarios WHERE correo = ?",
            [correo.trim()]
        );

        if (usuarios.length === 0) {
            return res.json(respuesta);
        }

        const usuario = usuarios[0];

        await db.query(
            `UPDATE recuperacion_password
             SET usado = 1
             WHERE usuario_id = ? AND usado = 0`,
            [usuario.id]
        );

        const token = randomBytes(32).toString("hex");

        const tokenHash = createHash("sha256")
            .update(token)
            .digest("hex");

        await db.query(
            `INSERT INTO recuperacion_password
             (usuario_id, token_hash, expiracion)
             VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 15 MINUTE))`,
            [usuario.id, tokenHash]
        );

        const enlace = `${process.env.FRONTEND_URL}/restablecer-password?token=${token}`;

        const contenido = `
            <div style="font-family: Arial, sans-serif; padding: 20px;">
                <h2 style="color: #1e3a8a;">Cotillones Pepito</h2>

                <p>Hola, ${usuario.nombre}.</p>

                <p>Hemos recibido una solicitud para recuperar tu contraseña.</p>

                <p>Haz clic en el siguiente botón para crear una contraseña nueva:</p>

                <a href="${enlace}"
                   style="display: inline-block; background-color: #1e40af;
                          color: white; padding: 12px 20px;
                          text-decoration: none; border-radius: 8px;">
                    Recuperar contraseña
                </a>

                <p>Este enlace vence en 15 minutos y solo puede utilizarse una vez.</p>

                <p>Si no solicitaste este cambio, puedes ignorar este correo.</p>

                <p>Atentamente,<br>Cotillones Pepito</p>
            </div>
        `;

        try {

            await enviarCorreo(
                usuario.correo,
                "Recuperación de contraseña - Cotillones Pepito",
                contenido
            );

        } catch (error) {

            await db.query(
                `UPDATE recuperacion_password
                 SET usado = 1
                 WHERE token_hash = ?`,
                [tokenHash]
            );

            throw error;

        }

        res.json(respuesta);

    } catch (error) {

        console.error("Error al solicitar recuperación:", error);

        res.status(500).json({
            mensaje: "No se pudo procesar la solicitud. Intenta nuevamente."
        });

    }

});

// RESTABLECER CONTRASEÑA
router.post("/restablecer-password", async (req, res) => {

    const { token, password } = req.body ?? {};

    if (!token || !password || password.length < 8) {

        return res.status(400).json({
            mensaje: "El token no es válido o la contraseña debe tener al menos 8 caracteres."
        });

    }

    const tokenHash = createHash("sha256")
        .update(token)
        .digest("hex");

    let conexion;

    try {

        conexion = await db.getConnection();

        await conexion.beginTransaction();

        const [recuperaciones] = await conexion.query(
            `SELECT id, usuario_id
             FROM recuperacion_password
             WHERE token_hash = ?
             AND usado = 0
             AND expiracion > NOW()
             FOR UPDATE`,
            [tokenHash]
        );

        if (recuperaciones.length === 0) {

            await conexion.rollback();

            return res.status(400).json({
                mensaje: "El enlace venció o ya fue utilizado. Solicita uno nuevo."
            });

        }

        const recuperacion = recuperaciones[0];

        const passwordEncriptada = encriptar(password);

        await conexion.query(
            `UPDATE usuarios
             SET password = ?,
                 intentos_fallidos = 0,
                 bloqueado_hasta = NULL
             WHERE id = ?`,
            [passwordEncriptada, recuperacion.usuario_id]
        );

        await conexion.query(
            `UPDATE recuperacion_password
             SET usado = 1
             WHERE id = ?`,
            [recuperacion.id]
        );

        await conexion.commit();

        res.json({
            mensaje: "Tu contraseña fue actualizada correctamente. Ya puedes iniciar sesión."
        });

    } catch (error) {

        if (conexion) {
            await conexion.rollback();
        }

        console.error("Error al restablecer contraseña:", error);

        res.status(500).json({
            mensaje: "No se pudo actualizar la contraseña."
        });

    } finally {

        if (conexion) {
            conexion.release();
        }

    }

});

// CERRAR SESIÓN
router.post("/logout", async (req, res) => {

    const token = (req.headers.authorization || "")
        .replace("Bearer ", "");

    const usuario = verificarToken(token);

    if (!usuario) {

        return res.status(401).json({
            mensaje: "Sesión no válida o expirada."
        });

    }

    const [filas] = await db.query(
        "SELECT correo FROM usuarios WHERE id = ?",
        [usuario.id]
    );

    if (filas.length === 0) {

        return res.status(404).json({
            mensaje: "Usuario no encontrado."
        });

    }

    // REGISTRAR IP DEL CIERRE DE SESIÓN
    const ip = obtenerIpCliente(req);
    const navegador = req.headers["user-agent"] || "Desconocido";

    await db.query(
        `INSERT INTO registro_accesos
        (usuario_id, correo, accion, ip, navegador)
        VALUES (?, ?, 'LOGOUT', ?, ?)`,
        [usuario.id, filas[0].correo, ip, navegador]
    );

    res.json({
        mensaje: "Cierre de sesión registrado correctamente."
    });

});

// CONSULTAR REGISTRO DE ACCESOS (SOLO ADMINISTRADOR)
router.get("/accesos", soloAdmin, async (req, res) => {

    try {

        const [accesos] = await db.query(
            `SELECT
                id,
                usuario_id,
                correo,
                accion,
                ip,
                navegador,
                fecha_hora
             FROM registro_accesos
             ORDER BY fecha_hora DESC`
        );

        res.json(accesos);

    } catch (error) {

        console.error("Error al consultar accesos:", error);

        res.status(500).json({
            mensaje: "Error al obtener el registro de accesos."
        });

    }

});

export default router;
