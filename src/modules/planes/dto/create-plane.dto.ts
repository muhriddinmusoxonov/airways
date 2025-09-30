import { IsInt, IsNotEmpty, IsString, Length, Min } from 'class-validator';

export class CreatePlaneDto {
  @IsInt()
  @IsNotEmpty()
  @Min(1)
  companyId: number;

  @IsString()
  @IsNotEmpty()
  @Length(3, 30)
  name: string;

  @IsString()
  @IsNotEmpty()
  @Length(3, 30)
  model: string;
}
