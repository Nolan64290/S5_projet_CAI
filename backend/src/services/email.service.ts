import { mg } from "../lib/mailgun";

// Fonction sendEmail pour envoyer un mail via mailgun :
export const sendEmail = async (
    to: string,
    subject: string,
    html: string
) => {
    return mg.messages.create(process.env.MAILGUN_DOMAIN!, {
        from: process.env.MAIL_FROM!,
        to,
        subject,
        html,
    });
};