import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      category = "other",
      message = "",
      pageUrl = "",
      incorrectText = "",
      suggestedText = "",
      userEmail = "",
    } = body;

    if (!message || message.trim() === "") {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    const feedbackEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      category,
      message: message.trim(),
      pageUrl: pageUrl.trim(),
      incorrectText: incorrectText.trim(),
      suggestedText: suggestedText.trim(),
      userEmail: userEmail.trim(),
    };

    // 1. Always persist locally in data/feedback.json so feedback is never lost
    try {
      const dataDir = path.join(process.cwd(), "data");
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      const feedbackFilePath = path.join(dataDir, "feedback.json");
      let existing: any[] = [];
      if (fs.existsSync(feedbackFilePath)) {
        try {
          existing = JSON.parse(fs.readFileSync(feedbackFilePath, "utf8"));
          if (!Array.isArray(existing)) existing = [];
        } catch {
          existing = [];
        }
      }
      existing.unshift(feedbackEntry);
      fs.writeFileSync(feedbackFilePath, JSON.stringify(existing, null, 2), "utf8");
      console.log(`[Feedback] Saved new feedback ID ${feedbackEntry.id} locally to data/feedback.json`);
    } catch (saveErr) {
      console.error("[Feedback] Error saving feedback locally:", saveErr);
    }

    // 2. Dispatch email (Priority: Brevo REST API -> Resend API -> Nodemailer SMTP)
    const brevoApiKey = process.env.BREVO_API_KEY;
    const resendApiKey = process.env.RESEND_API_KEY;
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const fromEmail = process.env.SMTP_FROM_EMAIL || smtpUser || "feedback@hadish.app";
    const toEmail = process.env.FEEDBACK_TO_EMAIL || smtpUser || fromEmail;

    let emailSent = false;
    let emailError: string | null = null;
    let providerUsed = "none";

    const categoryLabels: Record<string, string> = {
      translation: "Translation / Content Correction",
      bug: "Bug / Page Error",
      idea: "Feature / Improvement Idea",
      love: "Appreciation / Positive Feedback",
      other: "General Feedback",
    };

    const subject = `[Hadish Feedback] ${categoryLabels[category] || category} - ${feedbackEntry.id.slice(-6)}`;
    const textBody = `Category: ${categoryLabels[category] || category}\nSender: ${feedbackEntry.userEmail || "Anonymous"}\nPage URL: ${feedbackEntry.pageUrl || "N/A"}\nIncorrect Text: ${feedbackEntry.incorrectText || "N/A"}\nSuggested Correction: ${feedbackEntry.suggestedText || "N/A"}\n\nMessage:\n${feedbackEntry.message}`;

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; background-color: #fafaf9;">
        <div style="border-bottom: 2px solid #53542F; padding-bottom: 12px; margin-bottom: 20px;">
          <h2 style="color: #53542F; margin: 0; font-size: 22px;">Naya Hadish Feedback Aaya Hai</h2>
          <p style="color: #6b7280; font-size: 13px; margin: 4px 0 0 0;">Received at: ${new Date(feedbackEntry.timestamp).toLocaleString("en-US", { timeZone: "Asia/Kolkata" })} IST</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; color: #4b5563; font-weight: bold; width: 140px;">Category:</td>
            <td style="padding: 8px 0; color: #111827; font-weight: 600;">${categoryLabels[category] || category}</td>
          </tr>
          ${feedbackEntry.userEmail ? `
          <tr>
            <td style="padding: 8px 0; color: #4b5563; font-weight: bold;">Sender Email:</td>
            <td style="padding: 8px 0; color: #0000EE;"><a href="mailto:${feedbackEntry.userEmail}" style="color: #0000EE; text-decoration: underline;">${feedbackEntry.userEmail}</a></td>
          </tr>` : ""}
          ${feedbackEntry.pageUrl ? `
          <tr>
            <td style="padding: 8px 0; color: #4b5563; font-weight: bold;">Page / Section URL:</td>
            <td style="padding: 8px 0; color: #0000EE;"><a href="${feedbackEntry.pageUrl}" target="_blank" style="color: #0000EE; text-decoration: underline;">${feedbackEntry.pageUrl}</a></td>
          </tr>` : ""}
          ${feedbackEntry.incorrectText ? `
          <tr>
            <td style="padding: 8px 0; color: #b91c1c; font-weight: bold;">Incorrect Text:</td>
            <td style="padding: 8px; background-color: #fef2f2; border: 1px solid #fecaca; border-radius: 6px; color: #991b1b;">${feedbackEntry.incorrectText}</td>
          </tr>` : ""}
          ${feedbackEntry.suggestedText ? `
          <tr>
            <td style="padding: 8px 0; color: #15803d; font-weight: bold;">Suggested Correction:</td>
            <td style="padding: 8px; background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; color: #166534;">${feedbackEntry.suggestedText}</td>
          </tr>` : ""}
        </table>

        <div style="background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
          <h4 style="margin: 0 0 8px 0; color: #53542F; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">Message Content:</h4>
          <p style="margin: 0; color: #1f2937; line-height: 1.6; white-space: pre-wrap;">${feedbackEntry.message}</p>
        </div>

        <div style="font-size: 12px; color: #9ca3af; text-align: center; border-top: 1px solid #e5e7eb; padding-top: 12px;">
          Hadish — Sahih al-Bukhari Hinglish Platform &bull; Automated notification
        </div>
      </div>
    `;

    // Option A: Brevo HTTP REST API (Best for Vercel Serverless - avoids all SMTP IP blocks)
    if (brevoApiKey) {
      try {
        const brevoResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: {
            accept: "application/json",
            "api-key": brevoApiKey,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            sender: {
              name: "Hadish Feedback",
              email: fromEmail,
            },
            to: [
              {
                email: toEmail,
                name: "Hadish Admin",
              },
            ],
            replyTo: feedbackEntry.userEmail ? { email: feedbackEntry.userEmail } : undefined,
            subject: subject,
            htmlContent: htmlBody,
            textContent: textBody,
          }),
        });

        if (!brevoResponse.ok) {
          const errData = await brevoResponse.json().catch(() => ({}));
          throw new Error(errData.message || `Brevo API HTTP ${brevoResponse.status}`);
        }

        emailSent = true;
        providerUsed = "brevo-api";
        console.log(`[Feedback] Successfully sent via Brevo REST API to ${toEmail}`);
      } catch (apiErr: any) {
        emailError = apiErr.message || "Failed to send email via Brevo REST API";
        console.error("[Feedback] Brevo API error:", apiErr);
      }
    }
    // Option B: Resend REST API (Zero-IP configuration for Vercel)
    else if (resendApiKey) {
      try {
        const resendResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail || "onboarding@resend.dev",
            to: [toEmail],
            reply_to: feedbackEntry.userEmail || undefined,
            subject: subject,
            html: htmlBody,
            text: textBody,
          }),
        });

        if (!resendResponse.ok) {
          const errData = await resendResponse.json().catch(() => ({}));
          throw new Error(errData.message || `Resend API HTTP ${resendResponse.status}`);
        }

        emailSent = true;
        providerUsed = "resend-api";
        console.log(`[Feedback] Successfully sent via Resend API to ${toEmail}`);
      } catch (resendErr: any) {
        emailError = resendErr.message || "Failed to send email via Resend API";
        console.error("[Feedback] Resend API error:", resendErr);
      }
    }
    // Option C: Standard SMTP (Nodemailer)
    else if (smtpHost && smtpUser && smtpPass && toEmail) {
      try {
        const isSecure = smtpPort === 465;
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: isSecure,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"Hadish Feedback" <${fromEmail}>`,
          to: toEmail,
          replyTo: feedbackEntry.userEmail || undefined,
          subject: subject,
          html: htmlBody,
          text: textBody,
        });

        emailSent = true;
        providerUsed = "smtp";
        console.log(`[Feedback] Successfully emailed feedback via SMTP to ${toEmail}`);
      } catch (err: any) {
        emailError = err.message || "Failed to send email via SMTP";
        console.error("[Feedback] SMTP email dispatch error:", err);
      }
    } else {
      console.log("[Feedback] No Email provider configured (BREVO_API_KEY, RESEND_API_KEY, or SMTP). Stored in data/feedback.json.");
    }

    return NextResponse.json({
      success: true,
      id: feedbackEntry.id,
      savedLocally: true,
      emailed: emailSent,
      provider: providerUsed,
      emailError,
    });
  } catch (error: any) {
    console.error("[Feedback API] Request error:", error);
    return NextResponse.json(
      { error: "Server error occurred while submitting feedback." },
      { status: 500 }
    );
  }
}

