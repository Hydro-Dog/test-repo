import dayjs from 'dayjs';

import type { WorkLogSortBy, WorkLogSortOrder } from '../../../types/workLogs';
import {
  DEFAULT_WORK_LOG_PAGE,
  DEFAULT_WORK_LOG_PAGE_SIZE,
  DEFAULT_WORK_LOG_SORT_BY,
  DEFAULT_WORK_LOG_SORT_ORDER,
  MAX_WORK_LOG_PAGE_SIZE,
  WORK_LOG_SEARCH_PARAM_KEYS,
} from '../constants/workLogSearchParams.constants';
import type { WorkLogQueryState } from '../types/workLogPage.types';

const WORK_LOG_SORT_BY_VALUES: WorkLogSortBy[] = ['performerName', 'volumeAmount', 'workDate', 'workType'];
const WORK_LOG_SORT_ORDER_VALUES: WorkLogSortOrder[] = ['asc', 'desc'];

function normalizePositiveInteger(value: string | null, defaultValue: number) {
  const parsedValue = Number(value);

  if (!Number.isInteger(parsedValue) || parsedValue < 1) {
    return defaultValue;
  }

  return parsedValue;
}

function parseWorkTypeIds(value: string | null) {
  if (!value) {
    return [];
  }

  return value
    .split(',')
    .map((item) => Number(item.trim()))
    .filter((item) => Number.isInteger(item) && item > 0);
}

function normalizeWorkLogSortBy(value: string | null) {
  if (value && WORK_LOG_SORT_BY_VALUES.includes(value as WorkLogSortBy)) {
    return value as WorkLogSortBy;
  }

  return DEFAULT_WORK_LOG_SORT_BY;
}

function normalizeWorkLogSortOrder(value: string | null) {
  if (value && WORK_LOG_SORT_ORDER_VALUES.includes(value as WorkLogSortOrder)) {
    return value as WorkLogSortOrder;
  }

  return DEFAULT_WORK_LOG_SORT_ORDER;
}

export function parseWorkLogSearchParams(searchParams: URLSearchParams): WorkLogQueryState {
  const page = normalizePositiveInteger(searchParams.get(WORK_LOG_SEARCH_PARAM_KEYS.page), DEFAULT_WORK_LOG_PAGE);
  const pageSize = Math.min(
    normalizePositiveInteger(searchParams.get(WORK_LOG_SEARCH_PARAM_KEYS.pageSize), DEFAULT_WORK_LOG_PAGE_SIZE),
    MAX_WORK_LOG_PAGE_SIZE,
  );
  const rawSortBy = searchParams.get(WORK_LOG_SEARCH_PARAM_KEYS.sortBy);
  const rawSortOrder = searchParams.get(WORK_LOG_SEARCH_PARAM_KEYS.sortOrder);
  const sortBy = normalizeWorkLogSortBy(rawSortBy);
  const sortOrder = normalizeWorkLogSortOrder(rawSortOrder);
  const rawDateFrom = searchParams.get(WORK_LOG_SEARCH_PARAM_KEYS.dateFrom) ?? undefined;
  const rawDateTo = searchParams.get(WORK_LOG_SEARCH_PARAM_KEYS.dateTo) ?? undefined;
  const rawSearch = searchParams.get(WORK_LOG_SEARCH_PARAM_KEYS.search)?.trim() ?? undefined;
  const workTypeIds = parseWorkTypeIds(searchParams.get(WORK_LOG_SEARCH_PARAM_KEYS.workTypeIds));
  const isDateFromValid = rawDateFrom ? dayjs(rawDateFrom, 'YYYY-MM-DD', true).isValid() : true;
  const isDateToValid = rawDateTo ? dayjs(rawDateTo, 'YYYY-MM-DD', true).isValid() : true;
  const dateFrom = isDateFromValid ? rawDateFrom : undefined;
  const dateTo = isDateToValid ? rawDateTo : undefined;

  if (dateFrom && dateTo && dateFrom > dateTo) {
    return {
      page,
      pageSize,
      search: rawSearch,
      sortBy,
      sortOrder,
      workTypeIds,
    };
  }

  return {
    dateFrom,
    dateTo,
    page,
    pageSize,
    search: rawSearch,
    sortBy,
    sortOrder,
    workTypeIds,
  };
}
