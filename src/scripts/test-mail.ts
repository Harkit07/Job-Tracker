import "dotenv/config";
import { sendReminderEmail } from "../lib/mail";

async function main() {
  const res = await sendReminderEmail({
    to: process.env.SMTP_USER!, // send to yourself first
    subject: "JobTracker Gmail SMTP test",
    title: "Gmail SMTP is working",
    body: "Your .env Gmail credentials are valid.",
  });
  console.log(res);
}

main().catch((err) => {
  console.error("❌ Mail failed:", err);
  process.exit(1);
});
