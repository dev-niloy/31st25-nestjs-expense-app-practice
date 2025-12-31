import { Exclude, Expose } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ReportType } from 'src/data';

export class CreateReportDto {
  @IsNotEmpty()
  @IsString()
  source: string;

  @IsNotEmpty()
  @IsNumber()
  amount: number;
}

export class UpdateReportDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  source: string;

  @IsOptional()
  @IsNotEmpty()
  @IsNumber()
  amount: number;
}

export class ReportResponseDto {
  id: string;
  source: string;
  amount: number;
  type: ReportType;

  @Expose({ name: 'createdAt' })
  transformedCreatedAt() {
    return this.created_at;
  }

  @Exclude()
  created_at: Date;

  @Exclude()
  updated_at: Date;

  constructor(partial: Partial<ReportResponseDto>) {
    Object.assign(this, partial);
  }
}
