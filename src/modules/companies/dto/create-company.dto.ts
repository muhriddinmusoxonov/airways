import { IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateCompanyDto {
  @IsString()
  @Length(3, 30)
  @IsNotEmpty()
  name: string;

  @IsString()
  @Length(3, 30)
  @IsNotEmpty()
  country: string;
}
