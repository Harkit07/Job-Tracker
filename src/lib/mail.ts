import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT || 587),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendReminderEmail({
  to,
  subject,
  title,
  body,
  ctaText,
  ctaUrl,
}: {
  to: string;
  subject: string;
  title: string;
  body: string;
  ctaText?: string;
  ctaUrl?: string;
}) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP not configured; skipping email to", to);
    return { skipped: true };
  }

  const html = `
    <div style="background:#060913;color:#f8fafc;padding:32px;font-family:sans-serif;border-radius:12px;">
      <h2 style="color:#60a5fa;margin-top:0;">JobTracker</h2>
      <h3 style="color:#ffffff;">${title}</h3>
      <p style="color:#94a3b8;line-height:1.6;">${body}</p>
      ${
        ctaText && ctaUrl
          ? `<a href="${ctaUrl}" style="display:inline-block;margin-top:16px;padding:10px 18px;background:#2563eb;color:#ffffff;border-radius:8px;text-decoration:none;font-weight:600;">${ctaText}</a>`
          : ""
      }
      <p style="margin-top:24px;font-size:12px;color:#475569;">Automated reminder from JobTracker</p>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to,
    subject,
    html,
  });

  return { sent: true };
}
