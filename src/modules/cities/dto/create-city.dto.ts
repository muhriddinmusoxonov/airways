import { IsInt, IsNotEmpty, IsString, Length, Min } from 'class-validator';

export class CreateCityDto {
  @IsInt()
  @IsNotEmpty()
  @Min(1)
  countryId: number;

  @IsString()
  @IsNotEmpty()
  @Length(3, 30)
  name: string;
}
