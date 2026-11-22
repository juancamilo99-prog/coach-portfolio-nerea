import { Resend } from "resend";

const resendKey = process.env.RESEND_KEY;
const backendUrl = process.env.BACKEND_URL;
const resend = new Resend(resendKey);
const contactEmail = process.env.CONTACT_EMAIL;


export const sendConfirmationEmail = async (email, token) => {
    
    const confirmUrl = `${backendUrl}/api/newsletter/confirm?token=${token}`;
    
    const { error: errorConfirmationEmail } = await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: email,
        subject: 'Confirma tu suscripción a la newsletter',
        html: `<p>Confirma tu <strong>Suscripción</strong>!</p> <a href="${confirmUrl}">Confirmar</a>`
    });

    return errorConfirmationEmail;
};

export const sendNewsletterEmails = async (subscribers, subject, html) => {
    const emails = subscribers.map((subscriber) => {

        const tokenSusbcriptor = subscriber.token;
        const unsubscribeUrl = `${backendUrl}/api/newsletter/unsubscribe?token=${tokenSusbcriptor}`;

        return {
            from: 'onboarding@resend.dev',
            to: subscriber.email,
            subject: subject,
            html: `
            ${html}
            <hr />
            <p style="font-size: 12px; color: #888;">
                ¿No quieres recibir más correos? <a href="${unsubscribeUrl}">Date de baja aquí.</a>
            </p>
            `
        };
    });

    const { data: dataSendNewsletter, error: errorDataSendNewsletter } = await resend.batch.send(emails);

    return errorDataSendNewsletter;
};

// Convierte los caracteres especiales de HTML en texto inofensivo
const escapeHtml = (text) =>
    text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

export const sendContactEmail = async (name, email, message) => {
    const { error: errorEnvioContacto } = await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: contactEmail,
        replyTo: email,
        subject: `Nuevo mensaje de ${name} desde la web`,
        html: `
            <h2>Nuevo mensaje de contacto</h2>
            <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Mensaje:</strong></p>
            <p style="white-space: pre-line;">${escapeHtml(message)}</p>
        `,
    });

    return errorEnvioContacto;
};