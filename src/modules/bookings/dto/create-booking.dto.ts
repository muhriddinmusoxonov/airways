import { IsInt, IsNotEmpty, Min } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  @IsNotEmpty()
  @Min(1)
  userId: number;

  @IsInt()
  @IsNotEmpty()
  @Min(1)
  flightId: number;

  @IsInt()
  @IsNotEmpty()
  @Min(1)
  seatId: number;
}
