import type { WorkLogSortBy, WorkLogSortOrder } from '../../../types/workLogs';
import type { WorkLogTableSortOrder } from '../types/workLogPage.types';

export function getWorkLogSortOrder(
  activeSortBy: WorkLogSortBy,
  activeSortOrder: WorkLogSortOrder,
  columnSortBy: WorkLogSortBy,
): WorkLogTableSortOrder {
  if (activeSortBy !== columnSortBy) {
    return null;
  }

  return activeSortOrder === 'asc' ? 'ascend' : 'descend';
}
