// src/jobs/dto/create-job.dto.ts
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Min, IsDateString } from 'class-validator';

export class CreateJobDto {
  @IsString() @IsNotEmpty()
  title!: string;

  @IsString() @IsNotEmpty()
  company!: string;

  @IsString() @IsNotEmpty()
  location!: string;

  @IsEnum(['Full-time','Part-time','Contract','Internship'] as const)
  job_type!: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';

  @IsOptional() @IsInt() @Min(0)
  salary_min?: number;

  @IsOptional() @IsInt() @Min(0)
  salary_max?: number;

  @IsOptional() @IsString()
  description?: string;

  @IsOptional() @IsString()
  requirements?: string;

  @IsOptional() @IsString()
  responsibilities?: string;

  @IsOptional() @IsDateString()
  application_deadline?: string;
}
