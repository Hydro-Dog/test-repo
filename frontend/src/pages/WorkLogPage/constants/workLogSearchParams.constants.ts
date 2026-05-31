import type { WorkLogSortBy, WorkLogSortOrder } from '../../../types/workLogs';

export const DEFAULT_WORK_LOG_PAGE = 1;
export const DEFAULT_WORK_LOG_PAGE_SIZE = 10;
export const DEFAULT_WORK_LOG_SORT_BY: WorkLogSortBy = 'workDate';
export const DEFAULT_WORK_LOG_SORT_ORDER: WorkLogSortOrder = 'desc';
export const MAX_WORK_LOG_PAGE_SIZE = 50;
export const WORK_LOG_PAGE_SIZE_OPTIONS = [10, 20, 50];
export const WORK_LOG_SEARCH_DEBOUNCE_MS = 400;

export const WORK_LOG_SEARCH_PARAM_KEYS = {
  dateFrom: 'dateFrom',
  dateTo: 'dateTo',
  page: 'page',
  pageSize: 'pageSize',
  search: 'search',
  sortBy: 'sortBy',
  sortOrder: 'sortOrder',
  workTypeIds: 'workTypeIds',
} as const;
