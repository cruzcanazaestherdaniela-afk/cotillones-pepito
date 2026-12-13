import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

export async function enviarCorreo(destinatario, asunto, contenido) {

    try {

        const resultado = await transporter.sendMail({
            from: `"Cotillones Pepito" <${process.env.EMAIL_USER}>`,
            to: destinatario,
            subject: asunto,
            html: contenido
        });

        console.log("Correo enviado correctamente:", resultado.messageId);

        return true;

    } catch (error) {

        console.error("Error al enviar correo:", error);

        throw new Error("No se pudo enviar el correo electrónico.");

    }

}
