import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { CreatedUserDto } from './dto/CreatedUser.dto';
import * as bcrypt from 'bcrypt';
import { LoginUserDto } from './dto/LoginUser.dto';
import { MailService } from 'src/mail/mail.service';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
  ) {}

  async register(createdUserDto: CreatedUserDto) {
    const existingUser = await this.userService.findEmail(createdUserDto.email);

    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(createdUserDto.password, 10);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedOtp = await bcrypt.hash(otp, 10);

    const user = await this.userService.create({
      ...createdUserDto,
      password: hashedPassword,
      emailOtp: hashedOtp,
      otpExpiry: Date.now() + 5 * 60 * 1000,
      isEmailVerified: false,
    });

    await this.mailService.sendOtp(user.email, otp);

    return {
      message: 'Please Check your email for OTP Verification',
    };
  }

  async login(loginUserDto: LoginUserDto) {
    const user = await this.userService.findEmail(loginUserDto.email);

    if (!user) {
      throw new UnauthorizedException('Email not found');
    }

    if (!user.isEmailVerified) {
      throw new UnauthorizedException('Email not verified');
    }
    const isMatch = await bcrypt.compare(loginUserDto.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Wrong password');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    const accessToken = this.jwtService.signAsync(payload);
    return {
      message: 'Successfully logged in',
      access_token: await accessToken,
    };
  }

  async verifyOtp(email: string, otp: string) {
    const user = await this.userService.findEmail(email);

    if (!user) {
      throw new BadRequestException('User not found');
    }

    if (!user.emailOtp || !user.otpExpiry) {
      throw new BadRequestException('OTP not found');
    }

    if (Date.now() > user.otpExpiry) {
      throw new BadRequestException('OTP expired');
    }

    const isMatch = await bcrypt.compare(otp, user.emailOtp);

    if (!isMatch) {
      throw new BadRequestException('Invalid OTP');
    }

    user.isEmailVerified = true;
    user.emailOtp = null;
    user.otpExpiry = null;

    await this.userService.create(user);
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      message: 'Email verified successfully',
      access_token: accessToken,
    };
  }

  async forgotPassword(email: string) {
    const user = await this.userService.findEmail(email);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');
    user.passwordResetToken = hashedToken;
    user.passwordResetExpires = new Date(Date.now() + 15 * 60 * 1000);
    await this.userService.saveData(user);
    await this.mailService.sendResetPasswordEmail(email, resetToken);
    return {
      message: 'Please Check your email for Reset Password Link',
    };
  }

  async resetPassword(token: string, newPassword: string) {
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    const user = await this.userService.findByToken(hashedToken);
    if (
      !user ||
      !user.passwordResetExpires ||
      user.passwordResetExpires < new Date()
    ) {
      throw new BadRequestException('Invalid or expired token');
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.passwordResetToken = null;
    user.passwordResetExpires = null;
    await this.userService.saveData(user);
    return {
      message: 'Password reset successful',
    };
  }
}
