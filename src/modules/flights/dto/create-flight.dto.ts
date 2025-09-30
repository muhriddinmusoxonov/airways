import { IsDateString, IsInt, IsNotEmpty, Min } from 'class-validator';

export class CreateFlightDto {
  @IsInt()
  @IsNotEmpty()
  @Min(1)
  planeId: number;

  @IsInt()
  @IsNotEmpty()
  @Min(1)
  fromAirportId: number;

  @IsInt()
  @IsNotEmpty()
  @Min(1)
  toAirportId: number;

  @IsDateString()
  @IsNotEmpty()
  departure_time: string;

  @IsDateString()
  @IsNotEmpty()
  arrival_time: string;

  @IsInt()
  @IsNotEmpty()
  @Min(1)
  price: number;
}
