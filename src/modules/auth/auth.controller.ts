import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ValidationPipe } from 'src/pipe/validation.pipe';
import { AuthRequest } from './auth.request.dto';

@Controller('v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(
    @Body(new ValidationPipe()) request: AuthRequest,
  ): Promise<string> {
    try {
      return await this.authService.authenticate(request);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }
}
