import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Min,
} from 'class-validator';

export class CreateSeatDto {
  @IsInt()
  @IsNotEmpty()
  @Min(0)
  planeId: number;

  @IsString()
  @IsNotEmpty()
  @Length(2, 10)
  seat_number: string;

  @IsInt()
  @IsNotEmpty()
  @Min(0)
  classId: number;

  @IsBoolean()
  @IsOptional()
  is_available: boolean = true;
}
