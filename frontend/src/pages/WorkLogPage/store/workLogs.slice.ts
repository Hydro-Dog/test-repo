import { createSlice } from '@reduxjs/toolkit';

import type { WorkLogEntriesMeta, WorkLogEntryResponse, WorkTypeResponse } from '../../../types/workLogs';
import {
  createWorkLog,
  createWorkType,
  deleteWorkLog,
  fetchWorkLogs,
  fetchWorkTypes,
  updateWorkLog,
} from './workLogs.thunks';

type WorkLogsState = {
  error: string | null;
  isEntriesLoading: boolean;
  isWorkTypesLoading: boolean;
  items: WorkLogEntryResponse[];
  meta: WorkLogEntriesMeta;
  workTypes: WorkTypeResponse[];
};

const initialState: WorkLogsState = {
  error: null,
  isEntriesLoading: false,
  isWorkTypesLoading: false,
  items: [],
  meta: {
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 0,
  },
  workTypes: [],
};

const workLogsSlice = createSlice({
  name: 'workLogs',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkLogs.pending, (state) => {
        state.error = null;
        state.isEntriesLoading = true;
      })
      .addCase(fetchWorkLogs.fulfilled, (state, action) => {
        state.isEntriesLoading = false;
        state.items = action.payload.items;
        state.meta = action.payload.meta;
      })
      .addCase(fetchWorkLogs.rejected, (state, action) => {
        state.error = action.payload ?? null;
        state.isEntriesLoading = false;
      })
      .addCase(fetchWorkTypes.pending, (state) => {
        state.error = null;
        state.isWorkTypesLoading = true;
      })
      .addCase(fetchWorkTypes.fulfilled, (state, action) => {
        state.isWorkTypesLoading = false;
        state.workTypes = action.payload;
      })
      .addCase(fetchWorkTypes.rejected, (state, action) => {
        state.error = action.payload ?? null;
        state.isWorkTypesLoading = false;
      })
      .addCase(createWorkLog.pending, (state) => {
        state.error = null;
      })
      .addCase(createWorkLog.rejected, (state, action) => {
        state.error = action.payload ?? null;
      })
      .addCase(updateWorkLog.pending, (state) => {
        state.error = null;
      })
      .addCase(updateWorkLog.rejected, (state, action) => {
        state.error = action.payload ?? null;
      })
      .addCase(deleteWorkLog.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteWorkLog.rejected, (state, action) => {
        state.error = action.payload ?? null;
      })
      .addCase(createWorkType.pending, (state) => {
        state.error = null;
      })
      .addCase(createWorkType.fulfilled, (state, action) => {
        const nextWorkTypes = state.workTypes.filter((workType) => workType.id !== action.payload.id);

        nextWorkTypes.push(action.payload);
        nextWorkTypes.sort((left, right) => left.name.localeCompare(right.name, 'ru'));

        state.workTypes = nextWorkTypes;
      })
      .addCase(createWorkType.rejected, (state, action) => {
        state.error = action.payload ?? null;
      });
  },
});

export const workLogsReducer = workLogsSlice.reducer;
