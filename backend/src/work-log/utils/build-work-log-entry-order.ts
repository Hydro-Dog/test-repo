import type { Order, OrderItem } from 'sequelize';

import { WorkTypeModel } from '../../work-types/work-type.model';
import {
  WorkLogSortBy,
  WorkLogSortOrder,
} from '../work-log.constants';

type BuildWorkLogEntryOrderParams = {
  sortBy: WorkLogSortBy;
  sortOrder: WorkLogSortOrder;
};

export function buildWorkLogEntryOrder({
  sortBy,
  sortOrder,
}: BuildWorkLogEntryOrderParams): Order {
  const direction = sortOrder.toUpperCase() as Uppercase<WorkLogSortOrder>;

  if (sortBy === WorkLogSortBy.WorkType) {
    return [[{ as: 'workType', model: WorkTypeModel }, 'name', direction] satisfies OrderItem];
  }

  return [[sortBy, direction] satisfies OrderItem];
}
