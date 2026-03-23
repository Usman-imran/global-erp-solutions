import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, email, company, industry, message, honeypot } = data;

    // Reject spam bots instantly
    if (honeypot) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // Ensure environment variables are loaded
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error('EMAIL_USER or EMAIL_PASS environment variables are missing.');
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
    }

    // Configure the NodeMailer SMTP Transport mapping directly to Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"${name} (Website Lead)" <${process.env.EMAIL_USER}>`,
      to: 'globalerpsolution6@gmail.com',
      replyTo: email,
      subject: `New ERP Consultation Request - ${company} (${industry})`,
      html: `
        <div style="font-family: sans-serif; color: #111827; max-width: 600px;">
            <h2 style="color: #2563EB;">New Consultation Request from Global ERP Site</h2>
            <br/>
            <table style="width: 100%; border-collapse: collapse;">
                <tr>
                    <td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;"><strong>Name:</strong></td>
                    <td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;">${name}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;"><strong>Work Email:</strong></td>
                    <td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;"><a href="mailto:${email}">${email}</a></td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;"><strong>Company Name:</strong></td>
                    <td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;">${company}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;"><strong>Industry:</strong></td>
                    <td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;">${industry.charAt(0).toUpperCase() + industry.slice(1)}</td>
                </tr>
            </table>
            <br/>
            <h3 style="color: #374151;">Requirements/Message:</h3>
            <p style="background-color: #F3F4F6; padding: 16px; border-radius: 8px; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email payload' }, { status: 500 });
  }
}
