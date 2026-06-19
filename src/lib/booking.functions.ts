import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

const bookingSchema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(255),
  vehicle: z.string().trim().min(1).max(200),
  service: z.string().trim().min(1).max(100),
  preferredDate: z.string().trim().max(20).optional().or(z.literal("")),
  contactMethod: z.enum(["phone", "text", "email"]).default("phone"),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
  // honeypot — must be empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export const submitBookingRequest = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => bookingSchema.parse(data))
  .handler(async ({ data }) => {
    // Honeypot trip — pretend success.
    if (data.website && data.website.length > 0) {
      return { ok: true };
    }

    const request = getRequest();
    const ip =
      request?.headers.get("cf-connecting-ip") ??
      request?.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      null;
    const ua = request?.headers.get("user-agent") ?? null;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("booking_requests")
      .insert({
        name: data.name,
        phone: data.phone,
        email: data.email,
        vehicle: data.vehicle,
        service: data.service,
        preferred_date: data.preferredDate ? data.preferredDate : null,
        contact_method: data.contactMethod,
        notes: data.notes || null,
        submitter_ip: ip,
        user_agent: ua,
      } as any)
      .select("id")
      .single();

    if (error) {
      console.error("[booking] insert failed", error);
      throw new Error("Could not save your request. Please call us directly.");
    }

    // Try to send email — best effort. If email infra isn't set up yet,
    // the row is still stored and the shop can review requests in Cloud.
    try {
      const origin = request
        ? new URL(request.url).origin
        : process.env.SUPABASE_URL ?? "";

      const subject = `New booking request from ${data.name}`;
      const contactMethodLabel =
        data.contactMethod === "text"
          ? "Text message"
          : data.contactMethod === "email"
            ? "Email"
            : "Phone call";
      const lines = [
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `Vehicle: ${data.vehicle}`,
        `Service: ${data.service}`,
        `Preferred date: ${data.preferredDate || "Not specified"}`,
        `Best way to reach them: ${contactMethodLabel}`,
        "",
        `Notes:`,
        data.notes || "(none)",
        "",
        `Submitted: ${new Date().toLocaleString("en-US", { timeZone: "America/New_York" })}`,
      ];

      const resp = await fetch(`${origin}/lovable/email/transactional/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          templateName: "booking-request",
          recipientEmail: "firstchoiceqlcc@gmail.com",
          idempotencyKey: `booking-${row.id}`,
          templateData: {
            name: data.name,
            phone: data.phone,
            email: data.email,
            vehicle: data.vehicle,
            service: data.service,
            preferredDate: data.preferredDate || "Not specified",
            contactMethod: data.contactMethod,
            notes: data.notes || "(none)",
            plainText: lines.join("\n"),
            subject,
          },
        }),
      });

      if (resp.ok) {
        await supabaseAdmin
          .from("booking_requests")
          .update({ email_sent_at: new Date().toISOString() })
          .eq("id", row.id);
      } else {
        console.warn("[booking] email send failed", resp.status, await resp.text().catch(() => ""));
      }
    } catch (err) {
      console.warn("[booking] email send error", err);
    }

    return { ok: true };
  });
