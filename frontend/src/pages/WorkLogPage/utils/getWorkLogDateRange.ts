import dayjs from 'dayjs';

import type { WorkLogDateRange, WorkLogQueryState } from '../types/workLogPage.types';

export function getWorkLogDateRange(queryState: WorkLogQueryState): WorkLogDateRange {
  if (!queryState.dateFrom && !queryState.dateTo) {
    return null;
  }

  return [
    queryState.dateFrom ? dayjs(queryState.dateFrom) : null,
    queryState.dateTo ? dayjs(queryState.dateTo) : null,
  ];
}
