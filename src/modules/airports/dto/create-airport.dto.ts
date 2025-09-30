import { IsInt, IsNotEmpty, IsString, Length, Min } from 'class-validator';

export class CreateAirportDto {
  @IsInt()
  @Min(0)
  @IsNotEmpty()
  cityId: number;

  @IsString()
  @IsNotEmpty()
  @Length(3, 120)
  name: string;
}
