import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreatedUserDto } from './dto/CreatedUser.dto';
import { LoginUserDto } from './dto/LoginUser.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){
    }
    @Post('register')
    register(@Body() createdUserDto:CreatedUserDto){
        return this.authService.register(createdUserDto);
    }
    @Post('login')
    login(@Body() loginUserDto:LoginUserDto){
        return this.authService.login(loginUserDto);
    }
    
    @Post('verify-otp')
    verifyOtp(@Body() body: { email: string; otp: string }) {
    return this.authService.verifyOtp(body.email, body.otp);
}

}
