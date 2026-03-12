import {IsBoolean, IsOptional, IsString, MaxLength} from 'class-validator';

export class UpdateTaskDto {
  @IsString()
  @MaxLength(50)
  @IsOptional()
  title?: string;

  @IsString()
  @MaxLength(2000)
  @IsOptional()
  description?: string;

  @IsBoolean()
  @IsOptional()
  completed?: boolean;
}
