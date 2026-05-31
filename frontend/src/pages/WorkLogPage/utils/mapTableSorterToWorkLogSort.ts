import type { Key } from 'react';

import type { WorkLogSortBy, WorkLogSortOrder } from '../../../types/workLogs';
import {
  DEFAULT_WORK_LOG_SORT_BY,
  DEFAULT_WORK_LOG_SORT_ORDER,
} from '../constants/workLogSearchParams.constants';
import type { WorkLogTableSortOrder } from '../types/workLogPage.types';

function isWorkLogSortBy(value: Key | undefined): value is WorkLogSortBy {
  return (
    value === 'performerName'
    || value === 'volumeAmount'
    || value === 'workDate'
    || value === 'workType'
  );
}

export function mapTableSorterToWorkLogSort(
  columnKey: Key | undefined,
  order: WorkLogTableSortOrder | undefined,
): { sortBy: WorkLogSortBy; sortOrder: WorkLogSortOrder } {
  if (!isWorkLogSortBy(columnKey) || !order) {
    return {
      sortBy: DEFAULT_WORK_LOG_SORT_BY,
      sortOrder: DEFAULT_WORK_LOG_SORT_ORDER,
    };
  }

  return {
    sortBy: columnKey,
    sortOrder: order === 'ascend' ? 'asc' : 'desc',
  };
}
