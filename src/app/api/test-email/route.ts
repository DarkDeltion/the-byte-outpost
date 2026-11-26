import nodemailer from "nodemailer";

export async function GET() {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "127.0.0.1",
    port: Number(process.env.SMTP_PORT ?? 1025),
    secure: process.env.SMTP_SECURE === "true",
  });

  const info = await transporter.sendMail({
    from: '"Local Test" <test@example.com>',
    to: "you@example.com",
    subject: "Mailpit test",
    text: "Hello from my Next.js app!",
  });

  return Response.json({ sent: true, messageId: info.messageId });
}
