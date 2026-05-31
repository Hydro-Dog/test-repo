import { BadRequestException } from '@nestjs/common';
import { Op } from 'sequelize';
import type { WhereOptions } from 'sequelize';

import type { WorkLogEntryModel } from '../work-log-entry.model';

type BuildWorkLogEntryFiltersParams = {
  dateFrom?: string;
  dateTo?: string;
  search?: string;
  workTypeIds?: number[];
};

export function buildWorkLogEntryFilters({
  dateFrom,
  dateTo,
  search,
  workTypeIds,
}: BuildWorkLogEntryFiltersParams): WhereOptions<WorkLogEntryModel> {
  if (dateFrom && dateTo && dateFrom > dateTo) {
    throw new BadRequestException('dateFrom must be less than dateTo');
  }

  const conditions: WhereOptions<WorkLogEntryModel>[] = [];

  if (dateFrom || dateTo) {
    conditions.push({
      workDate: {
        ...(dateFrom ? { [Op.gte]: dateFrom } : {}),
        ...(dateTo ? { [Op.lte]: dateTo } : {}),
      },
    });
  }

  const normalizedSearch = search?.trim();

  if (normalizedSearch) {
    conditions.push({
      [Op.or]: [
        {
          performerName: {
            [Op.iLike]: `%${normalizedSearch}%`,
          },
        },
        {
          '$workType.name$': {
            [Op.iLike]: `%${normalizedSearch}%`,
          },
        },
      ],
    } as WhereOptions<WorkLogEntryModel>);
  }

  if (workTypeIds?.length) {
    conditions.push({
      workTypeId: {
        [Op.in]: workTypeIds,
      },
    });
  }

  if (!conditions.length) {
    return {};
  }

  return {
    [Op.and]: conditions,
  };
}
