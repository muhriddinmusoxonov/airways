import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

type Role = 'USER' | 'ADMIN' | 'SUPER-ADMIN';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  @Length(3, 30)
  name: string;

  @IsEmail()
  @IsNotEmpty()
  @Length(6, 32)
  email: string;

  @IsString()
  @Length(7, 8)
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsOptional()
  role: Role = 'USER';
}
