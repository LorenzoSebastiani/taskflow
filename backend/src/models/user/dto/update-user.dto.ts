import {IsOptional, IsString, MaxLength} from 'class-validator';

export class UpdateUserDto {
  @IsString()
  @MaxLength(100)
  @IsOptional()
  username?: string;

  @IsString()
  @MaxLength(250)
  @IsOptional()
  email?: string;

  @IsString()
  @MaxLength(250)
  @IsOptional()
  password?: string;
}
