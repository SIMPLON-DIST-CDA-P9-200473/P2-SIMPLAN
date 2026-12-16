import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
});

export function sendVerificationEmail(to, token) {
  const link = `${env.APP_URL}/verifier-email?token=${token}`;

  return transporter.sendMail({
    from: 'Simplan <no-reply@simplan.local>',
    to,
    subject: 'Vérifiez votre e-mail',
    html: `<p>Cliquez sur ce lien pour activer votre compte (valable 24 h) :</p>
           <a href="${link}">Vérifier mon e-mail</a>`,
  });
}

export function sendResetPasswordEmail(to, token) {
  const link = `${env.APP_URL}/reinitialiser-mot-de-passe?token=${token}`;

  return transporter.sendMail({
    from: 'Simplan <no-reply@simplan.local>',
    to,
    subject: 'Réinitialisez votre mot de passe',
    html: `<p>Cliquez sur ce lien pour réinitialisez votre mot de passe (valable 1 h) :</p>
           <a href="${link}">Réinitialisez</a>`,
  });
}
