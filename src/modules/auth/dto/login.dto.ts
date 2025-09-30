import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';

export class LogintDto {
  @IsEmail()
  @IsNotEmpty()
  @Length(6, 32)
  email: string;

  @IsString()
  @Length(7, 8)
  @IsNotEmpty()
  password: string;
}
