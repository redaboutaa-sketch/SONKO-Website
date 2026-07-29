import { Router, type IRouter } from "express";
import { db, leadsTable } from "@workspace/db";
import { SubmitRfqBody } from "@workspace/api-zod";
import { Resend } from "resend";
import { logger } from "../lib/logger";

const router: IRouter = Router();

// Rate limiting: simple in-memory store (per IP, 5 requests per 10 minutes)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT) {
    return false;
  }
  entry.count++;
  return true;
}

// Clean up old rate limit entries periodically
setInterval(
  () => {
    const now = Date.now();
    for (const [ip, entry] of rateLimitMap.entries()) {
      if (now > entry.resetAt) rateLimitMap.delete(ip);
    }
  },
  5 * 60 * 1000,
);

router.post("/rfq", async (req, res): Promise<void> => {
  // Rate limiting
  const ip =
    (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
    req.ip ||
    "unknown";
  if (!checkRateLimit(ip)) {
    res.status(429).json({
      error:
        "Te veel aanvragen. Probeer het over enkele minuten opnieuw. / Too many requests. Please try again in a few minutes.",
    });
    return;
  }

  // Validate body
  const parsed = SubmitRfqBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.issues }, "RFQ validation failed");
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid request" });
    return;
  }

  const data = parsed.data;

  // Require consent
  if (!data.consent) {
    res.status(400).json({ error: "Privacy consent is required" });
    return;
  }

  // Store lead in database
  let lead;
  try {
    [lead] = await db
      .insert(leadsTable)
      .values({
        language: data.language,
        company: data.company,
        contactName: data.contactName,
        email: data.email,
        phone: data.phone ?? null,
        country: data.country,
        products: data.products,
        estimatedQuantity: data.estimatedQuantity ?? null,
        destination: data.destination ?? null,
        preferredDeliveryDate: data.preferredDeliveryDate ?? null,
        message: data.message ?? null,
        consent: data.consent,
        submissionStatus: "received",
      })
      .returning();
  } catch (err) {
    req.log.error({ err }, "Failed to store RFQ lead");
    res.status(500).json({ error: "Failed to save your request. Please try again." });
    return;
  }

  // Send email notification (fire and forget — don't block the response)
  sendEmailNotification(data, lead.id).catch((err) => {
    logger.error({ err, leadId: lead.id }, "Failed to send RFQ email notification");
  });

  req.log.info({ leadId: lead.id, company: data.company }, "RFQ submitted successfully");

  res.status(201).json({
    id: lead.id,
    createdAt: lead.createdAt.toISOString(),
    submissionStatus: lead.submissionStatus,
  });
});

async function sendEmailNotification(
  data: {
    language: string;
    company: string;
    contactName: string;
    email: string;
    phone?: string | null;
    country: string;
    products: string;
    estimatedQuantity?: string | null;
    destination?: string | null;
    preferredDeliveryDate?: string | null;
    message?: string | null;
  },
  leadId: number,
): Promise<void> {
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "ben@sonko.nl";
  const fromEmail = process.env.EMAIL_FROM || "noreply@sonko.nl";

  if (!apiKey) {
    logger.warn("EMAIL_PROVIDER_API_KEY not set — skipping email notification");
    return;
  }

  const resend = new Resend(apiKey);

  const isNl = data.language === "nl";
  const subject = isNl
    ? `Nieuwe offerteaanvraag van ${data.company}`
    : `New quote request from ${data.company}`;

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: #E31E24; padding: 20px 30px;">
        <h1 style="color: white; margin: 0; font-size: 22px;">SONKO — ${isNl ? "Nieuwe Offerteaanvraag" : "New Quote Request"}</h1>
      </div>
      <div style="padding: 30px; background: #ffffff; border: 1px solid #e5e5e5;">
        <p style="color: #888; font-size: 13px; margin: 0 0 20px;">Lead #${leadId}</p>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #888; width: 200px; font-size: 14px;">${isNl ? "Bedrijf" : "Company"}</td><td style="padding: 8px 0; font-weight: bold;">${data.company}</td></tr>
          <tr><td style="padding: 8px 0; color: #888; font-size: 14px;">${isNl ? "Contactpersoon" : "Contact Person"}</td><td style="padding: 8px 0;">${data.contactName}</td></tr>
          <tr><td style="padding: 8px 0; color: #888; font-size: 14px;">${isNl ? "E-mailadres" : "Email"}</td><td style="padding: 8px 0;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
          ${data.phone ? `<tr><td style="padding: 8px 0; color: #888; font-size: 14px;">${isNl ? "Telefoon" : "Phone"}</td><td style="padding: 8px 0;"><a href="tel:${data.phone}">${data.phone}</a></td></tr>` : ""}
          <tr><td style="padding: 8px 0; color: #888; font-size: 14px;">${isNl ? "Land" : "Country"}</td><td style="padding: 8px 0;">${data.country}</td></tr>
          <tr><td style="padding: 8px 0; color: #888; font-size: 14px; vertical-align: top;">${isNl ? "Producten" : "Products"}</td><td style="padding: 8px 0;">${data.products}</td></tr>
          ${data.estimatedQuantity ? `<tr><td style="padding: 8px 0; color: #888; font-size: 14px;">${isNl ? "Hoeveelheid" : "Quantity"}</td><td style="padding: 8px 0;">${data.estimatedQuantity}</td></tr>` : ""}
          ${data.destination ? `<tr><td style="padding: 8px 0; color: #888; font-size: 14px;">${isNl ? "Bestemming" : "Destination"}</td><td style="padding: 8px 0;">${data.destination}</td></tr>` : ""}
          ${data.preferredDeliveryDate ? `<tr><td style="padding: 8px 0; color: #888; font-size: 14px;">${isNl ? "Gewenste leverdatum" : "Delivery Date"}</td><td style="padding: 8px 0;">${data.preferredDeliveryDate}</td></tr>` : ""}
          ${data.message ? `<tr><td style="padding: 8px 0; color: #888; font-size: 14px; vertical-align: top;">${isNl ? "Bericht" : "Message"}</td><td style="padding: 8px 0;">${data.message}</td></tr>` : ""}
        </table>
      </div>
      <div style="padding: 20px 30px; background: #f7f7f7; font-size: 12px; color: #888;">
        <p style="margin: 0;">SONKO — Herengracht 449A, 1017 BR Amsterdam — info@sonko.nl — +31 6 84132872</p>
      </div>
    </div>
  `;

  await resend.emails.send({
    from: fromEmail,
    to: toEmail,
    replyTo: data.email,
    subject,
    html: htmlBody,
  });

  logger.info({ leadId, to: toEmail }, "RFQ email notification sent");
}

export default router;
