import { IsNumber, IsOptional, IsString, Min } from "class-validator";

export class CreateProjectDto {
  @IsString()
  tenantId!: string;

  @IsString()
  name!: string;

  @IsString()
  city!: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  clientName?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  budgetGlobal?: number;
}
