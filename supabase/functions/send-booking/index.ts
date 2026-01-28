import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface BookingRequest {
  name: string;
  email?: string;
  phone: string;
  serviceType?: string;
  message?: string;
  contactMethods?: string[];
  formType: "booking" | "contact";
}

const handler = async (req: Request): Promise<Response> => {
  console.log("Received request:", req.method);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      console.error("RESEND_API_KEY not configured");
      throw new Error("Email service not configured");
    }

    const resend = new Resend(resendApiKey);
    const data: BookingRequest = await req.json();
    console.log("Booking data received:", data);

    const { name, email, phone, serviceType, message, contactMethods, formType } = data;

    if (!name || !phone) {
      throw new Error("Name and phone are required");
    }

    const contactMethodsText = contactMethods?.length 
      ? contactMethods.map(m => m === "email" ? "Email" : "Телефон").join(", ")
      : "Не указан";

    let subject: string;
    let htmlContent: string;

    if (formType === "booking") {
      subject = `🏓 Новая заявка на запись: ${serviceType || "Не указан вид"}`;
      htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #0E3D3F 0%, #1a5a5e 100%); padding: 30px; text-align: center;">
            <h1 style="color: #D4A843; margin: 0; font-size: 24px;">🏓 Топ-Спин</h1>
            <p style="color: #fff; margin: 10px 0 0 0;">Новая заявка на запись</p>
          </div>
          <div style="background: #f9f9f9; padding: 30px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #666;">Имя:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #666;">Телефон:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold;">
                  <a href="tel:${phone}" style="color: #0E3D3F;">${phone}</a>
                </td>
              </tr>
              ${email ? `
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #666;">Email:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee;">
                  <a href="mailto:${email}" style="color: #0E3D3F;">${email}</a>
                </td>
              </tr>
              ` : ''}
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #666;">Вид занятий:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #D4A843;">${serviceType || 'Не указан'}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666;">Способ связи:</td>
                <td style="padding: 10px 0;">${contactMethodsText}</td>
              </tr>
            </table>
          </div>
          <div style="background: #0E3D3F; padding: 20px; text-align: center;">
            <p style="color: #aaa; margin: 0; font-size: 12px;">
              Заявка отправлена с сайта Топ-Спин<br>
              ${new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Yekaterinburg' })}
            </p>
          </div>
        </div>
      `;
    } else {
      subject = `📩 Сообщение с сайта от ${name}`;
      htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #0E3D3F 0%, #1a5a5e 100%); padding: 30px; text-align: center;">
            <h1 style="color: #D4A843; margin: 0; font-size: 24px;">🏓 Топ-Спин</h1>
            <p style="color: #fff; margin: 10px 0 0 0;">Новое сообщение с сайта</p>
          </div>
          <div style="background: #f9f9f9; padding: 30px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #666;">Имя:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #666;">Телефон:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold;">
                  <a href="tel:${phone}" style="color: #0E3D3F;">${phone}</a>
                </td>
              </tr>
              ${email ? `
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #666;">Email:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee;">
                  <a href="mailto:${email}" style="color: #0E3D3F;">${email}</a>
                </td>
              </tr>
              ` : ''}
            </table>
            ${message ? `
            <div style="margin-top: 20px; padding: 15px; background: #fff; border-left: 4px solid #D4A843; border-radius: 4px;">
              <p style="margin: 0; color: #666; font-size: 12px; text-transform: uppercase;">Сообщение:</p>
              <p style="margin: 10px 0 0 0; color: #333;">${message}</p>
            </div>
            ` : ''}
          </div>
          <div style="background: #0E3D3F; padding: 20px; text-align: center;">
            <p style="color: #aaa; margin: 0; font-size: 12px;">
              Заявка отправлена с сайта Топ-Спин<br>
              ${new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Yekaterinburg' })}
            </p>
          </div>
        </div>
      `;
    }

    console.log("Sending email to Artemkin1998@bk.ru");

    const emailResponse = await resend.emails.send({
      from: "Топ-Спин <onboarding@resend.dev>",
      to: ["Artemkin1998@bk.ru"],
      subject,
      html: htmlContent,
    });

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true, data: emailResponse }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: unknown) {
    console.error("Error in send-booking function:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
