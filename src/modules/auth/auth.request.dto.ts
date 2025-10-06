import { IsString, IsNotEmpty, IsEmail, MinLength } from 'class-validator';

export class AuthRequest {
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
