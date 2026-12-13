import crypto from "node:crypto";

export function encriptar(password) {
    const sal = crypto.randomBytes(16).toString("hex");
    const hash = crypto.scryptSync(password, sal, 64).toString("hex");
    return `${sal}:${hash}`;
}

export function verificar(password, guardado) {
    const [sal, hash] = guardado.split(":");
    const prueba = crypto.scryptSync(password, sal, 64);
    return crypto.timingSafeEqual(prueba, Buffer.from(hash, "hex"));
}

const firmar = (texto) =>
    crypto.createHmac("sha256", process.env.SECRETO).update(texto).digest("base64url");

export function crearToken(usuario) {
    const datos = Buffer.from(JSON.stringify({
        id: usuario.id,
        rol: usuario.rol,
        expira: Date.now() + 8 * 60 * 60 * 1000 // 8 horas
    })).toString("base64url");
    return `${datos}.${firmar(datos)}`;
}

// VERIFICAR Y VALIDAR TOKEN
export function verificarToken(token) {

    try {

        const [datos, firma] = token.split(".");

        if (!datos || !firma || firma !== firmar(datos)) {
            return null;
        }

        const usuario = JSON.parse(
            Buffer.from(datos, "base64url").toString()
        );

        if (usuario.expira < Date.now()) {
            return null;
        }

        return usuario;

    } catch {
        return null;
    }

}

export function soloAdmin(req, res, next) {
    const token = (req.headers.authorization || "").replace("Bearer ", "");
    const [datos, firma] = token.split(".");

    if (!datos || firma !== firmar(datos)) {
        return res.status(401).json({ mensaje: "Debes iniciar sesión." });
    }

    const usuario = JSON.parse(Buffer.from(datos, "base64url").toString());

    if (usuario.expira < Date.now()) {
        return res.status(401).json({ mensaje: "Tu sesión expiró." });
    }
    if (usuario.rol !== "admin") {
        return res.status(403).json({ mensaje: "Solo el administrador puede hacer esto." });
    }
    next();
}
