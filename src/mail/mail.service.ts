import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: this.configService.get<string>('MAIL_USER'),
        pass: this.configService.get<string>('MAIL_PASS'),
      },
    });
  }

  async sendOtp(to: string, otp: string) {
    await this.transporter.sendMail({
      from: `Ecommerce App <${this.configService.get<string>('MAIL_USER')}>`,
      to,
      subject: 'Your OTP',
      text: `Your OTP is ${otp}`,
    });
  }

  async sendResetPasswordEmail(email: string, resetToken: string) {
    const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;
    await this.transporter.sendMail({
      from: `Ecommerce App <${this.configService.get<string>('MAIL_USER')}>`,
      to: email,
      subject: 'Your Reset Password Link',
      text: `Your Reset Password Link is ${resetLink}`,
    });
  }
}
