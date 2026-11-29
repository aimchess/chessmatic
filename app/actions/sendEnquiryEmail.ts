"use server"

import { Resend } from "resend";

export async function sendEnquiryEmail(formData: {
  enquiringFor: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  age?: string;
  program: string;
  lessonFormat: string;
  message?: string;
}) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY environment variable is not set.");
      return { success: false, error: "Email service is temporarily unavailable. Please contact us via WhatsApp." };
    }
    const resend = new Resend(apiKey);

    const {
      enquiringFor,
      fullName,
      email,
      phoneNumber,
      age,
      program,
      lessonFormat,
      message,
    } = formData;

    const { data, error } = await resend.emails.send({
      from: "Chessmatic <onboarding@resend.dev>",
      to: ["info@chessmatic.com"],
      subject: `New ${enquiringFor} Enquiry: ${fullName}`,
      replyTo: email,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; rounded: 12px; background-color: #ffffff;">
          <div style="background-color: #1a365d; padding: 18px 24px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #ffffff; margin: 0; font-size: 20px; text-transform: uppercase; letter-spacing: 1px;">
              New Website Enquiry (${enquiringFor})
            </h2>
          </div>
          
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; line-height: 1.6; color: #334155;">
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: bold; width: 35%; color: #1a365d;">Enquiring For:</td>
              <td style="padding: 10px 0;"><span style="display: inline-block; background-color: #fef3c7; color: #92400e; padding: 3px 10px; border-radius: 9999px; font-weight: bold; font-size: 12px;">${enquiringFor}</span></td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: bold; color: #1a365d;">Full Name:</td>
              <td style="padding: 10px 0;">${fullName}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: bold; color: #1a365d;">Email Address:</td>
              <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #0284c7; text-decoration: none;">${email}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: bold; color: #1a365d;">Phone Number:</td>
              <td style="padding: 10px 0;"><a href="tel:${phoneNumber}" style="color: #0284c7; text-decoration: none;">${phoneNumber}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: bold; color: #1a365d;">Age / DOB:</td>
              <td style="padding: 10px 0;">${age || "Not specified"}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: bold; color: #1a365d;">Programme of Interest:</td>
              <td style="padding: 10px 0; font-weight: 600; color: #0284c7;">${program || "Not selected"}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: bold; color: #1a365d;">Preferred Lesson Format:</td>
              <td style="padding: 10px 0;">${lessonFormat || "Not selected"}</td>
            </tr>
            <tr>
              <td style="padding: 14px 0 6px 0; font-weight: bold; color: #1a365d; vertical-align: top;">Message:</td>
              <td style="padding: 14px 0 6px 0; white-space: pre-wrap;">${message || "No additional message provided."}</td>
            </tr>
          </table>

          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; text-align: center;">
            Sent automatically via Chessmatic Singapore Website
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend API Error:", error);
      return { success: false, error: error.message || "Failed to send email." };
    }

    return { success: true, data };
  } catch (err: any) {
    console.error("sendEnquiryEmail Exception:", err);
    return { success: false, error: err.message || "Internal server error." };
  }
}
