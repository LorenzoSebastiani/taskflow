import {IsString, MaxLength} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MaxLength(100)
  username: string;

  @IsString()
  @MaxLength(250)
  email: string;

  @IsString()
  @MaxLength(250)
  password: string;
}
