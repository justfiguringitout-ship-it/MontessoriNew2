import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

class EmailService {
  constructor() {
    this.transporter = null;
  }

  async #createTransporter() {
    if (process.env.NODE_ENV === 'production' && process.env.SMTP_HOST) {
      // Production transporter using real SMTP credentials
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    } else {
      // Development transporter using Ethereal
      if (!this.transporter || !this.transporter.options.host.includes('ethereal.email')) {
        const testAccount = await nodemailer.createTestAccount();
        console.log('📧 Ethereal test account created:', testAccount.user);
        console.log('🔑 Ethereal password:', testAccount.pass);
        console.log('🔗 Preview URL: %s', nodemailer.getTestMessageUrl({
          from: `"Montessori Activities" <${testAccount.user}>`,
          to: 'test@example.com',
          subject: 'Test Email',
          text: 'This is a test email from Ethereal.'
        }));

        this.transporter = nodemailer.createTransport({
          host: 'smtp.ethereal.email',
          port: 587,
          secure: false, // true for 465, false for other ports
          auth: {
            user: testAccount.user,
            pass: testAccount.pass,
          },
        });
      }
    }
  }

  async #getTransporter() {
    if (!this.transporter) {
      await this.#createTransporter();
    }
    return this.transporter;
  }

  async sendEmail({ to, subject, text, html }) {
    try {
      const transporter = await this.#getTransporter();
      const info = await transporter.sendMail({
        from: `"Montessori Activities" <${process.env.EMAIL_FROM || 'noreply@montessoriactivities.app'}>`,
        to,
        subject,
        text,
        html,
      });

      console.log('Message sent: %s', info.messageId);
      if (process.env.NODE_ENV !== 'production') {
        console.log('✨ Preview URL: %s', nodemailer.getTestMessageUrl(info));
      }
      return info;
    } catch (error) {
      console.error('❌ Error sending email:', error);
      throw new Error('Failed to send email.');
    }
  }

  async sendVerificationEmail(to, token) {
    const verificationUrl = `${process.env.FRONTEND_URL}/auth/verify-email?token=${token}`;
    const subject = 'Verify Your Email Address';
    const text = `Please verify your email by clicking the following link: ${verificationUrl}`;
    const html = `
      <div style="font-family: sans-serif; text-align: center; padding: 20px;">
        <h2>Welcome to Montessori Activities!</h2>
        <p>Please click the button below to verify your email address.</p>
        <a href="${verificationUrl}" style="background-color: #2E7D32; color: white; padding: 15px 25px; text-decoration: none; border-radius: 5px; font-size: 16px; display: inline-block;">Verify Email</a>
        <p style="margin-top: 20px; font-size: 12px; color: #888;">If you did not sign up for this account, you can safely ignore this email.</p>
      </div>
    `;
    return this.sendEmail({ to, subject, text, html });
  }

  async sendPasswordResetEmail(to, token) {
    const resetUrl = `${process.env.FRONTEND_URL}/auth/reset-password?token=${token}`;
    const subject = 'Reset Your Password';
    const text = `You are receiving this email because you (or someone else) have requested the reset of the password for your account.\n\nPlease click on the following link, or paste it into your browser to complete the process:\n\n${resetUrl}\n\nIf you did not request this, please ignore this email and your password will remain unchanged.\n`;
    const html = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2>Password Reset Request</h2>
        <p>You requested a password reset. Click the button below to set a new password.</p>
        <a href="${resetUrl}" style="background-color: #2E7D32; color: white; padding: 15px 25px; text-decoration: none; border-radius: 5px; font-size: 16px; display: inline-block;">Reset Password</a>
        <p style="margin-top: 20px; font-size: 12px; color: #888;">If you did not request a password reset, you can ignore this email.</p>
      </div>
    `;
    return this.sendEmail({ to, subject, text, html });
  }
}

export const emailService = new EmailService(); 