import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  console.log('📧 API Route Hit');

  try {
    const body = await request.json();
    const { name, email, phone, product, quantity, message } = body;

    console.log('📝 Received:', { name, email, product });

    // Validate required fields
    if (!name || !email || !product) {
      return NextResponse.json(
        { error: 'Name, email, and product selection are required.' },
        { status: 400 }
      );
    }

    // Log environment variables (without exposing password)
    console.log('🔧 ENV Check:', {
      SMTP_HOST: process.env.SMTP_HOST || 'MISSING',
      SMTP_PORT: process.env.SMTP_PORT || 'MISSING',
      SMTP_USER: process.env.SMTP_USER || 'MISSING',
      SMTP_PASSWORD: process.env.SMTP_PASSWORD ? 'SET ✓' : 'MISSING ✗',
      ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'MISSING',
    });

    // Check if env vars exist
    if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
      console.error('❌ Missing SMTP credentials in environment');
      return NextResponse.json(
        { error: 'Server configuration error.' },
        { status: 500 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail', // Use Gmail service directly
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    console.log('🔌 Testing connection...');

    // Test connection
    await transporter.verify();
    console.log('✅ SMTP Connected!');

    // Simple admin email
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.ADMIN_EMAIL,
      replyTo: email,
      subject: `🌱 EcoShot Inquiry from ${name}`,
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
            <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #16a34a;">
              <strong style="color: #16a34a;">Phone:</strong>
              <p style="margin: 5px 0 0 0;">${phone || 'Not provided'}</p>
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
          </div>
          <div style="background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 12px;">
            Submitted on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
          </div>
        </div>
      `,
    };

    // Beautiful Auto-Reply to User
    const userMailOptions = {
      from: `"EcoShot 🌱" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `🌿 Thank you ${name}! Your EcoShot inquiry is confirmed`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You - EcoShot</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f0fdf4;">
  
  <!-- Main Container -->
  <table width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(180deg, #f0fdf4 0%, #dcfce7 100%); padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);">
          
          <!-- Header with Logo -->
          <tr>
            <td style="background: linear-gradient(135deg, #16a34a 0%, #10b981 50%, #059669 100%); padding: 50px 40px; text-align: center;">
              <!-- Animated Leaf Icon -->
              <div style="width: 80px; height: 80px; background: rgba(255,255,255,0.2); border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 40px;">🌱</span>
              </div>
              <h1 style="color: #ffffff; font-size: 32px; margin: 0; font-weight: 700; letter-spacing: -0.5px;">
                EcoShot
              </h1>
              <p style="color: rgba(255,255,255,0.9); font-size: 14px; margin: 8px 0 0; letter-spacing: 2px; text-transform: uppercase;">
                Natural Plant Bio-Stimulant
              </p>
            </td>
          </tr>

          <!-- Success Badge -->
          <tr>
            <td style="padding: 0; text-align: center;">
              <div style="background: #22c55e; color: white; display: inline-block; padding: 12px 30px; border-radius: 0 0 20px 20px; font-weight: 600; font-size: 14px;">
                ✓ Inquiry Received Successfully
              </div>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding: 40px 40px 20px;">
              <h2 style="color: #1f2937; font-size: 24px; margin: 0 0 10px; font-weight: 600;">
                Hello ${name}! 👋
              </h2>
              <p style="color: #6b7280; font-size: 16px; line-height: 1.6; margin: 0;">
                Thank you for your interest in <strong style="color: #16a34a;">EcoShot</strong>! We're thrilled to help you on your journey to healthier, more vibrant plants.
              </p>
            </td>
          </tr>

          <!-- Inquiry Summary Card -->
          <tr>
            <td style="padding: 20px 40px;">
              <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); border-radius: 16px; padding: 25px; border: 2px solid #bbf7d0;">
                <h3 style="color: #166534; font-size: 16px; margin: 0 0 20px; display: flex; align-items: center;">
                  <span style="background: #16a34a; color: white; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 14px;">📋</span>
                  Your Inquiry Summary
                </h3>
                
                <!-- Product -->
                <div style="background: white; border-radius: 12px; padding: 15px 20px; margin-bottom: 12px; border-left: 4px solid #22c55e;">
                  <p style="color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 5px;">Product</p>
                  <p style="color: #1f2937; font-size: 16px; font-weight: 600; margin: 0;">${product}</p>
                </div>

                ${quantity ? `
                <!-- Quantity -->
                <div style="background: white; border-radius: 12px; padding: 15px 20px; margin-bottom: 12px; border-left: 4px solid #22c55e;">
                  <p style="color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 5px;">Quantity</p>
                  <p style="color: #1f2937; font-size: 16px; font-weight: 600; margin: 0;">${quantity}</p>
                </div>
                ` : ''}

                ${message ? `
                <!-- Message -->
                <div style="background: white; border-radius: 12px; padding: 15px 20px; border-left: 4px solid #22c55e;">
                  <p style="color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 5px;">Your Message</p>
                  <p style="color: #1f2937; font-size: 14px; margin: 0; line-height: 1.5;">${message}</p>
                </div>
                ` : ''}
              </div>
            </td>
          </tr>

          <!-- What's Next Section -->
          <tr>
            <td style="padding: 20px 40px;">
              <div style="background: linear-gradient(135deg, #fefce8 0%, #fef9c3 100%); border-radius: 16px; padding: 25px; border: 2px solid #fde047;">
                <h3 style="color: #a16207; font-size: 16px; margin: 0 0 20px; display: flex; align-items: center;">
                  <span style="background: #eab308; color: white; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 14px;">⏭️</span>
                  What Happens Next?
                </h3>
                
                <!-- Steps -->
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding: 10px 0;">
                      <div style="display: flex; align-items: flex-start;">
                        <div style="background: #16a34a; color: white; width: 24px; height: 24px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; margin-right: 12px; flex-shrink: 0;">1</div>
                        <p style="color: #374151; font-size: 14px; margin: 0; line-height: 24px;">Our team reviews your inquiry</p>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0;">
                      <div style="display: flex; align-items: flex-start;">
                        <div style="background: #16a34a; color: white; width: 24px; height: 24px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; margin-right: 12px; flex-shrink: 0;">2</div>
                        <p style="color: #374151; font-size: 14px; margin: 0; line-height: 24px;">We contact you with pricing & availability</p>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0;">
                      <div style="display: flex; align-items: flex-start;">
                        <div style="background: #16a34a; color: white; width: 24px; height: 24px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; margin-right: 12px; flex-shrink: 0;">3</div>
                        <p style="color: #374151; font-size: 14px; margin: 0; line-height: 24px;">Confirm order & arrange delivery</p>
                      </div>
                    </td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>

          <!-- Response Time Badge -->
          <tr>
            <td style="padding: 10px 40px 30px; text-align: center;">
              <div style="display: inline-block; background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); border-radius: 50px; padding: 15px 30px; border: 2px solid #93c5fd;">
                <span style="color: #1d4ed8; font-size: 14px;">
                  ⏰ <strong>Expected Response:</strong> Within 24-48 hours
                </span>
              </div>
            </td>
          </tr>

          <!-- Features Section -->
          <tr>
            <td style="padding: 0 40px 30px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="33%" style="text-align: center; padding: 15px;">
                    <div style="font-size: 30px; margin-bottom: 8px;">🌿</div>
                    <p style="color: #16a34a; font-weight: 600; font-size: 12px; margin: 0;">100% Natural</p>
                  </td>
                  <td width="33%" style="text-align: center; padding: 15px;">
                    <div style="font-size: 30px; margin-bottom: 8px;">🧪</div>
                    <p style="color: #16a34a; font-weight: 600; font-size: 12px; margin: 0;">Chemical-Free</p>
                  </td>
                  <td width="33%" style="text-align: center; padding: 15px;">
                    <div style="font-size: 30px; margin-bottom: 8px;">🏠</div>
                    <p style="color: #16a34a; font-weight: 600; font-size: 12px; margin: 0;">Home Safe</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding: 0 40px;">
              <div style="height: 2px; background: linear-gradient(90deg, transparent 0%, #e5e7eb 50%, transparent 100%);"></div>
            </td>
          </tr>

          <!-- Contact Info -->
          <tr>
            <td style="padding: 30px 40px; text-align: center;">
              <p style="color: #6b7280; font-size: 14px; margin: 0 0 10px;">
                Have urgent questions? Simply reply to this email.
              </p>
              <p style="color: #9ca3af; font-size: 13px; margin: 0;">
                We're here to help your plants thrive! 🌱
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background: linear-gradient(135deg, #1f2937 0%, #111827 100%); padding: 40px; text-align: center;">
              <!-- Logo -->
              <div style="margin-bottom: 20px;">
                <span style="font-size: 24px;">🌱</span>
                <span style="color: #ffffff; font-size: 24px; font-weight: 700; margin-left: 8px;">EcoShot</span>
              </div>
              
              <p style="color: #9ca3af; font-size: 13px; margin: 0 0 20px;">
                Natural Plant Bio-Stimulant<br>
                Helping plants grow naturally since 2024
              </p>

              <!-- Social Icons Placeholder -->
              <div style="margin-bottom: 20px;">
                <span style="display: inline-block; width: 36px; height: 36px; background: rgba(255,255,255,0.1); border-radius: 50%; margin: 0 5px; line-height: 36px;">📘</span>
                <span style="display: inline-block; width: 36px; height: 36px; background: rgba(255,255,255,0.1); border-radius: 50%; margin: 0 5px; line-height: 36px;">📸</span>
                <span style="display: inline-block; width: 36px; height: 36px; background: rgba(255,255,255,0.1); border-radius: 50%; margin: 0 5px; line-height: 36px;">💬</span>
              </div>

              <p style="color: #6b7280; font-size: 11px; margin: 0;">
                © ${new Date().getFullYear()} EcoShot. All rights reserved.<br>
                This is an automated confirmation email.
              </p>
            </td>
          </tr>

        </table>

        <!-- Bottom Note -->
        <p style="color: #9ca3af; font-size: 11px; margin: 30px 0 0; text-align: center;">
          You received this email because you submitted an inquiry on our website.
        </p>

      </td>
    </tr>
  </table>

</body>
</html>
      `,
      text: `
Hello ${name}!

Thank you for your interest in EcoShot! We're thrilled to help you on your journey to healthier, more vibrant plants.

YOUR INQUIRY SUMMARY:
- Product: ${product}
- Quantity: ${quantity || 'Not specified'}
- Message: ${message || 'None'}

WHAT HAPPENS NEXT:
1. Our team reviews your inquiry
2. We contact you with pricing & availability  
3. Confirm order & arrange delivery

Expected Response: Within 24-48 hours

Have urgent questions? Simply reply to this email.

Best regards,
The EcoShot Team 🌱

---
EcoShot - Natural Plant Bio-Stimulant
100% Natural | Chemical-Free | Home Safe
      `,
    };

    // Send emails
    console.log('📤 Sending emails...');
    await transporter.sendMail(mailOptions);
    console.log('✅ Admin email sent!');
    
    await transporter.sendMail(userMailOptions);
    console.log('✅ Auto-reply sent to:', email);

    return NextResponse.json({ success: true, message: 'Sent successfully!' });

  } catch (error) {
    console.error('❌ ERROR:', error.message);
    console.error('Full error:', error);
    return NextResponse.json(
      { error: `Failed: ${error.message}` },
      { status: 500 }
    );
  }
}
