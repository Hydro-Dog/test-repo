import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

import {
  DEFAULT_WORK_LOG_PAGE,
  DEFAULT_WORK_LOG_PAGE_SIZE,
  MAX_WORK_LOG_PAGE_SIZE,
  WorkLogSortBy,
  WorkLogSortOrder,
} from '../work-log.constants';

export class GetWorkLogEntriesQueryDto {
  @IsOptional()
  @IsDateString()
  dateFrom?: string;

  @IsOptional()
  @IsDateString()
  dateTo?: string;

  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MaxLength(255)
  search?: string;

  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value !== 'string' || !value.trim()) {
      return undefined;
    }

    return value.split(',').map((item) => Number(item.trim()));
  })
  @IsArray()
  @IsInt({ each: true })
  @IsPositive({ each: true })
  workTypeIds?: number[];

  @IsOptional()
  @IsEnum(WorkLogSortBy)
  sortBy: WorkLogSortBy = WorkLogSortBy.WorkDate;

  @IsOptional()
  @IsEnum(WorkLogSortOrder)
  sortOrder: WorkLogSortOrder = WorkLogSortOrder.Desc;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = DEFAULT_WORK_LOG_PAGE;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_WORK_LOG_PAGE_SIZE)
  pageSize: number = DEFAULT_WORK_LOG_PAGE_SIZE;
}
