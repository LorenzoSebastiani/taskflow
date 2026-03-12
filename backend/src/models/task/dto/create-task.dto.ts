import {IsBoolean, IsOptional, IsString, MaxLength} from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @MaxLength(50)
  title: string;

  @IsString()
  @MaxLength(2000)
  @IsOptional()
  description?: string;

  @IsBoolean()
  @IsOptional()
  completed?: boolean;
}
