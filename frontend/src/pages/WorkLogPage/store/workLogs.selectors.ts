import type { RootState } from '../../../store/store';

export const selectWorkLogItems = (state: RootState) => state.workLogs.items;

export const selectWorkLogMeta = (state: RootState) => state.workLogs.meta;

export const selectWorkLogWorkTypes = (state: RootState) => state.workLogs.workTypes;

export const selectIsWorkLogEntriesLoading = (state: RootState) => state.workLogs.isEntriesLoading;

export const selectIsWorkLogWorkTypesLoading = (state: RootState) => state.workLogs.isWorkTypesLoading;

export const selectWorkLogError = (state: RootState) => state.workLogs.error;
