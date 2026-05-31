import { Type } from 'class-transformer';
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';

import { MAX_VOLUME_UNIT_LENGTH } from '../work-log.constants';

export class CreateWorkLogEntryDto {
  @IsDateString()
  workDate!: string;

  @Type(() => Number)
  @IsInt()
  @IsPositive()
  workTypeId!: number;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  volumeAmount!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(MAX_VOLUME_UNIT_LENGTH)
  volumeUnit!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  performerName!: string;
}

