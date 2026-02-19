import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreatedUserDto } from './dto/CreatedUser.dto';
import { LoginUserDto } from './dto/LoginUser.dto';
import { ForgotPasswordDto } from './dto/ForgotPassword.dto';
import { ResetPasswordDto } from './dto/ResetPassword.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register')
  register(@Body() createdUserDto: CreatedUserDto) {
    return this.authService.register(createdUserDto);
  }
  @Post('login')
  login(@Body() loginUserDto: LoginUserDto) {
    return this.authService.login(loginUserDto);
  }

  @Post('verify-otp')
  verifyOtp(@Body() body: { email: string; otp: string }) {
    return this.authService.verifyOtp(body.email, body.otp);
  }

  @Post('request-password-reset')
  requestPasswordReset(@Body() forgetPasswordDto: ForgotPasswordDto) {
    return this.authService.forgotPassword(forgetPasswordDto.email);
  }
  @Post('reset-password')
  resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.authService.resetPassword(
      resetPasswordDto.token,
      resetPasswordDto.newPassword,
    );
  }
}
