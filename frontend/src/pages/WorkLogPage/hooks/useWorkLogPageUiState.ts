import { App } from 'antd';
import type { Dayjs } from 'dayjs';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useAppDispatch } from '../../../hooks/useAppDispatch';
import { useDebouncedValue } from '../../../hooks/useDebouncedValue';
import { useAppSelector } from '../../../hooks/useAppSelector';
import { useI18n } from '../../../hooks/useI18n';
import type { WorkLogEntryFormValues, WorkLogQueryState, WorkLogTableChange } from '../types/workLogPage.types';
import { createWorkLog, createWorkType, deleteWorkLog, fetchWorkLogs, fetchWorkTypes, updateWorkLog } from '../store/workLogs.thunks';
import {
  WORK_LOG_SEARCH_DEBOUNCE_MS,
} from '../constants/workLogSearchParams.constants';
import {
  selectIsWorkLogEntriesLoading,
  selectWorkLogItems,
  selectWorkLogMeta,
  selectWorkLogWorkTypes,
} from '../store/workLogs.selectors';
import { buildWorkLogSearchParams } from '../utils/buildWorkLogSearchParams';
import { getWorkLogDateRange } from '../utils/getWorkLogDateRange';
import { mapTableSorterToWorkLogSort } from '../utils/mapTableSorterToWorkLogSort';
import { mapWorkLogFormValuesToPayload } from '../utils/mapWorkLogFormValuesToPayload';
import { normalizeWorkTypeName } from '../utils/normalizeWorkTypeName';
import { parseWorkLogSearchParams } from '../utils/parseWorkLogSearchParams';

export function useWorkLogPageUiState() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectWorkLogItems);
  const isEntriesLoading = useAppSelector(selectIsWorkLogEntriesLoading);
  const meta = useAppSelector(selectWorkLogMeta);
  const workTypes = useAppSelector(selectWorkLogWorkTypes);
  const { message } = App.useApp();
  const feedbackTexts = useI18n().workLogPage.feedback;
  const [searchParams, setSearchParams] = useSearchParams();
  const [drawerMode, setDrawerMode] = useState<'create' | 'edit'>('create');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSavingEntry, setIsSavingEntry] = useState(false);
  const [isSavingWorkType, setIsSavingWorkType] = useState(false);
  const [newWorkTypeName, setNewWorkTypeName] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [selectedEntryId, setSelectedEntryId] = useState<number | null>(null);
  const searchParamsString = searchParams.toString();
  const queryState = useMemo(() => parseWorkLogSearchParams(searchParams), [searchParamsString]);
  const debouncedSearchValue = useDebouncedValue(searchValue, WORK_LOG_SEARCH_DEBOUNCE_MS);
  const previousQuerySearchRef = useRef<string | undefined>(undefined);
  const normalizedSearchParams = useMemo(
    () =>
      buildWorkLogSearchParams({
        nextValues: {},
        queryState,
      }),
    [queryState],
  );
  const selectedEntry = items.find((entry) => entry.id === selectedEntryId) ?? null;
  const dateRange = getWorkLogDateRange(queryState);
  const fetchParams = useMemo(
    () => ({
      dateFrom: queryState.dateFrom,
      dateTo: queryState.dateTo,
      page: queryState.page,
      pageSize: queryState.pageSize,
      search: queryState.search,
      sortBy: queryState.sortBy,
      sortOrder: queryState.sortOrder,
      workTypeIds: queryState.workTypeIds.length ? queryState.workTypeIds.join(',') : undefined,
    }),
    [
      queryState.dateFrom,
      queryState.dateTo,
      queryState.page,
      queryState.pageSize,
      queryState.search,
      queryState.sortBy,
      queryState.sortOrder,
      queryState.workTypeIds,
    ],
  );

  useEffect(() => {
    if (normalizedSearchParams.toString() !== searchParamsString) {
      setSearchParams(normalizedSearchParams, {
        replace: true,
      });
    }
  }, [normalizedSearchParams, searchParamsString, setSearchParams]);

  useEffect(() => {
    const normalizedQuerySearch = queryState.search ?? '';

    if (previousQuerySearchRef.current !== queryState.search) {
      previousQuerySearchRef.current = queryState.search;
      setSearchValue(normalizedQuerySearch);
    }
  }, [queryState.search]);

  useEffect(() => {
    dispatch(fetchWorkTypes())
      .unwrap()
      .catch(() => {
        message.error(feedbackTexts.loadWorkTypesError);
      });
  }, [dispatch, feedbackTexts.loadWorkTypesError, message]);

  useEffect(() => {
    dispatch(fetchWorkLogs(fetchParams))
      .unwrap()
      .catch(() => {
        message.error(feedbackTexts.loadEntriesError);
      });
  }, [
    dispatch,
    feedbackTexts.loadEntriesError,
    fetchParams,
    message,
  ]);

  useEffect(() => {
    const normalizedSearchValue = debouncedSearchValue.trim() || undefined;
    const currentSearchValue = searchValue.trim() || undefined;

    if (normalizedSearchValue !== currentSearchValue) {
      return;
    }

    if (normalizedSearchValue !== queryState.search) {
      updateSearchParams({
        page: 1,
        search: normalizedSearchValue,
      });
    }
  }, [debouncedSearchValue, queryState.search, searchValue]);

  function updateSearchParams(nextValues: Partial<WorkLogQueryState>) {
    setSearchParams(
      buildWorkLogSearchParams({
        nextValues,
        queryState,
      }),
    );
  }

  function closeDrawer() {
    setDrawerMode('create');
    setIsDrawerOpen(false);
    setNewWorkTypeName('');
    setSelectedEntryId(null);
  }

  async function createNewWorkType() {
    const normalizedName = normalizeWorkTypeName(newWorkTypeName);

    if (!normalizedName) {
      return null;
    }

    try {
      setIsSavingWorkType(true);
      const createdWorkType = await dispatch(
        createWorkType({
          name: normalizedName,
        }),
      ).unwrap();

      setNewWorkTypeName('');
      message.success(feedbackTexts.createWorkTypeSuccess);

      return createdWorkType;
    } catch {
      message.error(feedbackTexts.createWorkTypeError);
      return null;
    } finally {
      setIsSavingWorkType(false);
    }
  }

  async function removeEntry(entryId: number) {
    try {
      await dispatch(deleteWorkLog(entryId)).unwrap();

      if (selectedEntryId === entryId) {
        closeDrawer();
      }

      await dispatch(fetchWorkLogs(fetchParams)).unwrap();
      message.success(feedbackTexts.deleteEntrySuccess);
    } catch {
      message.error(feedbackTexts.deleteEntryError);
    }
  }

  function openCreateDrawer() {
    setDrawerMode('create');
    setIsDrawerOpen(true);
    setNewWorkTypeName('');
    setSelectedEntryId(null);
  }

  function openEditDrawer(entryId: number) {
    setDrawerMode('edit');
    setIsDrawerOpen(true);
    setNewWorkTypeName('');
    setSelectedEntryId(entryId);
  }

  function resetDateRange() {
    updateSearchParams({
      dateFrom: undefined,
      dateTo: undefined,
      page: 1,
    });
  }

  function resetFilters() {
    setSearchValue('');
    updateSearchParams({
      dateFrom: undefined,
      dateTo: undefined,
      page: 1,
      search: undefined,
      workTypeIds: [],
    });
  }

  async function saveEntry(values: WorkLogEntryFormValues) {
    const payload = mapWorkLogFormValuesToPayload(values);

    try {
      setIsSavingEntry(true);

      if (drawerMode === 'edit' && selectedEntry) {
        await dispatch(
          updateWorkLog({
            id: selectedEntry.id,
            payload,
          }),
        ).unwrap();

        message.success(feedbackTexts.updateEntrySuccess);
      } else {
        await dispatch(createWorkLog(payload)).unwrap();
        message.success(feedbackTexts.createEntrySuccess);
      }

      closeDrawer();
      await dispatch(fetchWorkLogs(fetchParams)).unwrap();
    } catch {
      message.error(
        drawerMode === 'edit' ? feedbackTexts.updateEntryError : feedbackTexts.createEntryError,
      );
    } finally {
      setIsSavingEntry(false);
    }
  }

  function setDateRangeFromPicker(nextDateRange: [Dayjs | null, Dayjs | null] | null) {
    updateSearchParams({
      dateFrom: nextDateRange?.[0] ? nextDateRange[0].format('YYYY-MM-DD') : undefined,
      dateTo: nextDateRange?.[1] ? nextDateRange[1].format('YYYY-MM-DD') : undefined,
      page: 1,
    });
  }

  function setWorkTypeIds(nextWorkTypeIds: number[]) {
    updateSearchParams({
      page: 1,
      workTypeIds: nextWorkTypeIds,
    });
  }

  const handleTableChange: WorkLogTableChange = (pagination, _filters, sorter) => {
    const normalizedSorter = Array.isArray(sorter) ? sorter[0] : sorter;
    const nextSort = mapTableSorterToWorkLogSort(
      normalizedSorter?.columnKey,
      normalizedSorter?.order,
    );

    updateSearchParams({
      page: pagination.current ?? queryState.page,
      pageSize: pagination.pageSize ?? queryState.pageSize,
      sortBy: nextSort.sortBy,
      sortOrder: nextSort.sortOrder,
    });
  };

  return {
    closeDrawer,
    createNewWorkType,
    dateRange,
    drawerMode,
    handleTableChange,
    isDrawerOpen,
    isEntriesLoading,
    isSavingEntry,
    isSavingWorkType,
    meta,
    newWorkTypeName,
    openCreateDrawer,
    openEditDrawer,
    page: queryState.page,
    pageSize: queryState.pageSize,
    removeEntry,
    resetDateRange,
    resetFilters,
    saveEntry,
    searchValue,
    selectedEntry,
    setDateRange: setDateRangeFromPicker,
    setNewWorkTypeName,
    setSearchValue,
    setWorkTypeIds,
    sortBy: queryState.sortBy,
    sortOrder: queryState.sortOrder,
    workLogEntries: items,
    workTypeIds: queryState.workTypeIds,
    workTypes,
  };
}
