import { IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateClassDto {
  @IsString()
  @IsNotEmpty()
  @Length(3, 25)
  name: string;
}
