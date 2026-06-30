import { IsOptional, IsString, IsInt, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SubmitProfileDto {
  @ApiProperty({ enum: ['student', 'professional'] })
  @IsEnum(['student', 'professional'])
  userType: string;

  @ApiProperty({ example: 'software-eng' })
  @IsString()
  careerId: string;

  @ApiProperty({ example: 'junior' })
  @IsString()
  experienceLevel: string;

  @ApiPropertyOptional({ example: 'full-stack' })
  @IsOptional()
  @IsString()
  specialization?: string;

  @ApiProperty({ example: 'full-time' })
  @IsString()
  availability: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  assessmentScore?: number;
}
