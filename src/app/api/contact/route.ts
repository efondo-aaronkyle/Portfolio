import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Please provide a valid email address."),
  phone: z.string().trim().optional(),
  topic: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(1000, "Message must not exceed 1000 characters."),
});

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("RESEND_API_KEY is not configured in environment variables.");
      return NextResponse.json(
        { error: "Email service is temporarily unavailable. Please email directly." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const parseResult = contactSchema.safeParse(body);

    if (!parseResult.success) {
      const errorMessage = parseResult.error.issues[0]?.message || "Invalid form submission.";
      return NextResponse.json({ error: errorMessage }, { status: 400 });
    }

    const { name, email, phone, topic, message } = parseResult.data;

    const resend = new Resend(apiKey);

    const toEmail = process.env.CONTACT_TO_EMAIL || "akyleefondo@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const subjectTopic = topic ? `[${topic}] ` : "";
    const subject = `Portfolio Inquiry: ${subjectTopic}${name}`;

    const formattedDate = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      dateStyle: "full",
      timeStyle: "short",
    }).format(new Date());

    // Generate clean, modern, responsive HTML email
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 32px 16px; background-color: #fafafa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; color: #0a0a0a;">
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; border: 1px solid #e9e9e9; box-shadow: 0 4px 12px rgba(10, 10, 10, 0.04); overflow: hidden;">
    
    <!-- Top Swiss Monochrome Accent Line -->
    <tr>
      <td style="height: 3px; background-color: #0a0a0a;"></td>
    </tr>

    <!-- Header Block -->
    <tr>
      <td style="padding: 32px 32px 20px 32px; border-bottom: 1px solid #f5f5f5;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <td style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #737373; padding-bottom: 8px;">
              Portfolio Inquiry &bull; Contact Form
            </td>
          </tr>
          <tr>
            <td style="font-size: 22px; font-weight: 700; color: #0a0a0a; letter-spacing: -0.03em; line-height: 1.25;">
              ${name}
            </td>
          </tr>
          <tr>
            <td style="font-size: 13px; color: #737373; padding-top: 4px;">
              ${formattedDate} (Philippines Time)
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Sender Details Card -->
    <tr>
      <td style="padding: 24px 32px 16px 32px;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f5f5f5; border-radius: 12px; border: 1px solid #e9e9e9; padding: 14px 16px;">
          <tr>
            <td style="padding: 6px 8px; font-size: 13px; color: #737373; width: 70px; font-weight: 500;">Email:</td>
            <td style="padding: 6px 8px; font-size: 13px; font-weight: 600;">
              <a href="mailto:${email}" style="color: #0a0a0a; text-decoration: underline; text-underline-offset: 3px;">${email}</a>
            </td>
          </tr>
          ${
            phone
              ? `<tr>
                  <td style="padding: 6px 8px; font-size: 13px; color: #737373; width: 70px; font-weight: 500;">Phone:</td>
                  <td style="padding: 6px 8px; font-size: 13px; font-weight: 600;">
                    <a href="tel:${phone}" style="color: #0a0a0a; text-decoration: none;">${phone}</a>
                  </td>
                </tr>`
              : ""
          }
          ${
            topic
              ? `<tr>
                  <td style="padding: 6px 8px; font-size: 13px; color: #737373; width: 70px; font-weight: 500;">Topic:</td>
                  <td style="padding: 6px 8px; font-size: 13px;">
                    <span style="display: inline-block; padding: 3px 12px; border-radius: 9999px; background-color: #ffffff; border: 1px solid #e9e9e9; font-size: 12px; font-weight: 600; color: #171717;">
                      &bull; ${topic}
                    </span>
                  </td>
                </tr>`
              : ""
          }
        </table>
      </td>
    </tr>

    <!-- Message Block -->
    <tr>
      <td style="padding: 8px 32px 24px 32px;">
        <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #737373; margin-bottom: 8px;">
          Message
        </div>
        <div style="background-color: #ffffff; border: 1px solid #e9e9e9; border-radius: 12px; padding: 20px 22px; font-size: 15px; line-height: 1.65; color: #171717; white-space: pre-wrap; word-break: break-word;">${message}</div>
      </td>
    </tr>

    <!-- Quick Reply CTA -->
    <tr>
      <td style="padding: 0 32px 32px 32px;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td align="left">
              <a href="mailto:${email}?subject=${encodeURIComponent(`Re: Portfolio Inquiry: ${name}`)}" style="display: inline-block; background-color: #171717; color: #ffffff; font-size: 13px; font-weight: 600; text-decoration: none; padding: 12px 24px; border-radius: 10px;">
                Reply to ${name} &rarr;
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Clean Footer -->
    <tr>
      <td style="padding: 20px 32px; background-color: #fafafa; border-top: 1px solid #f5f5f5; text-align: center; font-size: 12px; color: #737373; line-height: 1.5;">
        Sent directly from your portfolio contact form &bull; Aaron Kyle Efondo
        <br>
        <span style="font-size: 11px; color: #a3a3a3;">Taguig, Philippines</span>
      </td>
    </tr>

  </table>
</body>
</html>
    `.trim();

    const textContent = `
New message from your portfolio contact form!
Date: ${formattedDate}

Name: ${name}
Email: ${email}
${phone ? `Phone: ${phone}\n` : ""}${topic ? `Topic: ${topic}\n` : ""}
Message:
${message}
---------------------------------
Hit Reply to respond directly to ${name} (${email}).
    `.trim();

    const response = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject,
      html,
      text: textContent,
    });

    if (response.error) {
      console.error("Resend API error:", response.error);
      return NextResponse.json(
        { error: response.error.message || "Failed to deliver email through Resend." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      messageId: response.data?.id,
    });
  } catch (error) {
    console.error("Unhandled error in contact API:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your message." },
      { status: 500 }
    );
  }
}
