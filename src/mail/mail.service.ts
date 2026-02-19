import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: 'saurabhmaiti4281@gmail.com',
      pass: 'bbii oymz znkh yeda',
    },
  });

  async sendOtp(to: string, otp: string) {
    await this.transporter.sendMail({
      from: `Ecommerce App <saurabhmaiti4281@gmail.com>`,
      to,
      subject: 'Your OTP',
      text: `Your OTP is ${otp}`,
    });
  }
  async sendResetPasswordEmail(email: string, resetToken: string) {
    const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;
    await this.transporter.sendMail({
      from: `Ecommerce App <saurabhmaiti4281@gmail.com>`,
      to: email,
      subject: 'Your Reset Password Link',
      text: `Your Reset Password Link is ${resetLink}`,
    });
  }
}
