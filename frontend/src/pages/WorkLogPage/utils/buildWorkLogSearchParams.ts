import type { UpdateWorkLogSearchParamsPayload, WorkLogQueryState } from '../types/workLogPage.types';
import { WORK_LOG_SEARCH_PARAM_KEYS } from '../constants/workLogSearchParams.constants';

type BuildWorkLogSearchParamsParams = {
  nextValues: UpdateWorkLogSearchParamsPayload;
  queryState: WorkLogQueryState;
};

function hasOwnValue<Key extends keyof UpdateWorkLogSearchParamsPayload>(
  values: UpdateWorkLogSearchParamsPayload,
  key: Key,
) {
  return Object.prototype.hasOwnProperty.call(values, key);
}

export function buildWorkLogSearchParams({
  nextValues,
  queryState,
}: BuildWorkLogSearchParamsParams) {
  const searchParams = new URLSearchParams();
  const nextQueryState: WorkLogQueryState = {
    dateFrom: hasOwnValue(nextValues, 'dateFrom') ? nextValues.dateFrom : queryState.dateFrom,
    dateTo: hasOwnValue(nextValues, 'dateTo') ? nextValues.dateTo : queryState.dateTo,
    page: hasOwnValue(nextValues, 'page') && nextValues.page ? nextValues.page : queryState.page,
    pageSize: hasOwnValue(nextValues, 'pageSize') && nextValues.pageSize ? nextValues.pageSize : queryState.pageSize,
    search: hasOwnValue(nextValues, 'search') ? nextValues.search : queryState.search,
    sortBy: hasOwnValue(nextValues, 'sortBy') && nextValues.sortBy ? nextValues.sortBy : queryState.sortBy,
    sortOrder: hasOwnValue(nextValues, 'sortOrder') && nextValues.sortOrder ? nextValues.sortOrder : queryState.sortOrder,
    workTypeIds: hasOwnValue(nextValues, 'workTypeIds') ? nextValues.workTypeIds ?? [] : queryState.workTypeIds,
  };

  if (nextQueryState.dateFrom) {
    searchParams.set(WORK_LOG_SEARCH_PARAM_KEYS.dateFrom, nextQueryState.dateFrom);
  }

  if (nextQueryState.dateTo) {
    searchParams.set(WORK_LOG_SEARCH_PARAM_KEYS.dateTo, nextQueryState.dateTo);
  }

  if (nextQueryState.search) {
    searchParams.set(WORK_LOG_SEARCH_PARAM_KEYS.search, nextQueryState.search);
  }

  if (nextQueryState.workTypeIds.length) {
    searchParams.set(WORK_LOG_SEARCH_PARAM_KEYS.workTypeIds, nextQueryState.workTypeIds.join(','));
  }

  searchParams.set(WORK_LOG_SEARCH_PARAM_KEYS.page, String(nextQueryState.page));
  searchParams.set(WORK_LOG_SEARCH_PARAM_KEYS.pageSize, String(nextQueryState.pageSize));
  searchParams.set(WORK_LOG_SEARCH_PARAM_KEYS.sortBy, nextQueryState.sortBy);
  searchParams.set(WORK_LOG_SEARCH_PARAM_KEYS.sortOrder, nextQueryState.sortOrder);

  return searchParams;
}
