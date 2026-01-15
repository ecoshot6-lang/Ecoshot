import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, product, quantity, message } = body;

    // Validate required fields - now including phone
    if (!name || !email || !phone || !product) {
      return NextResponse.json(
        { error: 'Name, email, phone, and product selection are required.' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-+()]{10,}$/;
    if (!phoneRegex.test(phone)) {
      return NextResponse.json(
        { error: 'Please provide a valid phone number.' },
        { status: 400 }
      );
    }

    // Check if env vars exist
    if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
      return NextResponse.json(
        { error: 'Server configuration error.' },
        { status: 500 }
      );
    }

    // Format phone number for WhatsApp (remove spaces, dashes, and add country code if needed)
    const formatPhoneForWhatsApp = (phoneNum) => {
      if (!phoneNum) return null;
      // Remove all non-numeric characters except +
      let cleaned = phoneNum.replace(/[^\d+]/g, '');
      // If starts with 0, assume Indian number and replace with 91
      if (cleaned.startsWith('0')) {
        cleaned = '91' + cleaned.substring(1);
      }
      // If doesn't start with + or country code, assume Indian
      if (!cleaned.startsWith('+') && !cleaned.startsWith('91') && cleaned.length === 10) {
        cleaned = '91' + cleaned;
      }
      // Remove + if present
      cleaned = cleaned.replace('+', '');
      return cleaned;
    };

    const whatsappNumber = formatPhoneForWhatsApp(phone);
    const whatsappMessage = encodeURIComponent(
      `Hi ${name}! 👋\n\nThank you for your interest in EcoShot!\n\n📋 *Your Inquiry:*\n• Product: ${product}\n• Quantity: ${quantity || 'Not specified'}\n\nWe're here to help! Feel free to ask any questions.\n\n🌱 *EcoShot Team*`
    );
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // Verify connection
    await transporter.verify();

    // Admin email with WhatsApp button
    const adminMailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.ADMIN_EMAIL,
      replyTo: email,
      subject: `🌱 EcoShot Inquiry from ${name} 📱`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #16a34a, #10b981); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0;">🌱 New Inquiry Received</h1>
          </div>
          <div style="background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb;">
            <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #16a34a;">
              <strong style="color: #16a34a;">Name:</strong>
              <p style="margin: 5px 0 0 0;">${name}</p>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #16a34a;">
              <strong style="color: #16a34a;">Email:</strong>
              <p style="margin: 5px 0 0 0;"><a href="mailto:${email}">${email}</a></p>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #25D366;">
              <strong style="color: #25D366;">📱 Phone (WhatsApp):</strong>
              <p style="margin: 5px 0 0 0;">${phone}</p>
              <a href="${whatsappLink}" style="display: inline-block; margin-top: 10px; background: #25D366; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 600;">💬 Reply on WhatsApp</a>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #16a34a;">
              <strong style="color: #16a34a;">Product:</strong>
              <p style="margin: 5px 0 0 0;">${product}</p>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #16a34a;">
              <strong style="color: #16a34a;">Quantity:</strong>
              <p style="margin: 5px 0 0 0;">${quantity || 'Not specified'}</p>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #16a34a;">
              <strong style="color: #16a34a;">Message:</strong>
              <p style="margin: 5px 0 0 0;">${message || 'No additional message'}</p>
            </div>
            
            <div style="background: #dcfce7; padding: 20px; border-radius: 8px; margin-top: 20px; text-align: center;">
              <p style="margin: 0 0 15px 0; color: #166534; font-weight: 600;">⚡ Quick Actions</p>
              <a href="${whatsappLink}" style="display: inline-block; background: #25D366; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-right: 10px;">💬 WhatsApp</a>
              <a href="mailto:${email}" style="display: inline-block; background: #3b82f6; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">📧 Email</a>
              <a href="tel:${phone}" style="display: inline-block; background: #8b5cf6; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 10px;">📞 Call</a>
            </div>
          </div>
          <div style="background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 12px;">
            Submitted on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
          </div>
        </div>
      `,
    };

    // User auto-reply email
    const userMailOptions = {
      from: `"EcoShot 🌱" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `🌿 Thank you ${name}! Your EcoShot inquiry is confirmed`,
      html: `
<!DOCTYPE html>
<html>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f0fdf4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background: #f0fdf4; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
          <tr>
            <td style="background: linear-gradient(135deg, #16a34a, #10b981); padding: 40px; text-align: center;">
              <span style="font-size: 50px;">🌱</span>
              <h1 style="color: white; margin: 10px 0 0; font-size: 28px;">EcoShot</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 5px 0 0; font-size: 14px;">Natural Plant Bio-Stimulant</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 0; text-align: center;">
              <div style="background: #22c55e; color: white; display: inline-block; padding: 10px 25px; border-radius: 0 0 15px 15px; font-weight: 600;">✓ Inquiry Confirmed</div>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px;">
              <h2 style="color: #1f2937; margin: 0 0 15px;">Hello ${name}! 👋</h2>
              <p style="color: #6b7280; line-height: 1.6;">Thank you for your interest in EcoShot! We've received your inquiry and will contact you soon.</p>
              
              <div style="background: #f0fdf4; border-radius: 12px; padding: 20px; margin: 20px 0; border: 1px solid #bbf7d0;">
                <h3 style="color: #166534; margin: 0 0 15px; font-size: 16px;">📋 Your Inquiry</h3>
                <p style="margin: 8px 0; color: #374151;"><strong>Product:</strong> ${product}</p>
                <p style="margin: 8px 0; color: #374151;"><strong>Quantity:</strong> ${quantity || 'Not specified'}</p>
                ${message ? `<p style="margin: 8px 0; color: #374151;"><strong>Message:</strong> ${message}</p>` : ''}
              </div>
              
              <div style="background: #dcfce7; border-radius: 12px; padding: 20px; margin: 20px 0; border: 1px solid #86efac; text-align: center;">
                <h3 style="color: #166534; margin: 0 0 10px; font-size: 16px;">💬 We'll Contact You On WhatsApp!</h3>
                <p style="color: #15803d; margin: 0; font-size: 14px;">We have your number: <strong>${phone}</strong></p>
                <p style="color: #15803d; margin: 10px 0 0; font-size: 13px;">Expect a message within 24-48 hours</p>
              </div>
              
              <div style="background: #fef9c3; border-radius: 12px; padding: 20px; margin: 20px 0; border: 1px solid #fde047;">
                <h3 style="color: #a16207; margin: 0 0 10px; font-size: 16px;">⏭️ What's Next?</h3>
                <p style="color: #854d0e; margin: 5px 0; font-size: 14px;">1️⃣ We review your inquiry</p>
                <p style="color: #854d0e; margin: 5px 0; font-size: 14px;">2️⃣ Contact you via WhatsApp/Email</p>
                <p style="color: #854d0e; margin: 5px 0; font-size: 14px;">3️⃣ Confirm order & arrange delivery</p>
              </div>
              
              <p style="color: #9ca3af; font-size: 13px; text-align: center; margin-top: 20px;">Have questions? Simply reply to this email.</p>
            </td>
          </tr>
          <tr>
            <td style="background: #1f2937; padding: 25px; text-align: center;">
              <span style="color: white; font-size: 18px; font-weight: 600;">🌱 EcoShot</span>
              <p style="color: #9ca3af; margin: 10px 0 0; font-size: 12px;">100% Natural | Chemical-Free | Home Safe</p>
              <p style="color: #6b7280; margin: 10px 0 0; font-size: 11px;">© ${new Date().getFullYear()} EcoShot. All rights reserved.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `,
      text: `Hello ${name}!\n\nThank you for your interest in EcoShot!\n\nYour Inquiry:\n- Product: ${product}\n- Quantity: ${quantity || 'Not specified'}\n\nWe'll contact you on WhatsApp (${phone}) within 24-48 hours.\n\nBest regards,\nThe EcoShot Team`,
    };

    // Send emails
    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(userMailOptions);

    return NextResponse.json({ success: true, message: 'Sent successfully!' });

  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to send inquiry. Please try again later.' },
      { status: 500 }
    );
  }
}
