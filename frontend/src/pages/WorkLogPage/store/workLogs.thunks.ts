import { createAsyncThunk } from '@reduxjs/toolkit';

import type {
  CreateWorkLogPayload,
  CreateWorkTypePayload,
  FetchWorkLogsParams,
  WorkLogEntriesListResponse,
  WorkLogEntryResponse,
  WorkTypeResponse,
  UpdateWorkLogPayload,
} from '../../../types/workLogs';
import { api } from '../../../utils/api';
import { getRequestErrorMessage } from '../../../utils/getRequestErrorMessage';

export const fetchWorkLogs = createAsyncThunk<
  WorkLogEntriesListResponse,
  FetchWorkLogsParams,
  { rejectValue: string }
>('workLogs/fetchWorkLogs', async (params, { rejectWithValue }) => {
  try {
    const response = await api.get<WorkLogEntriesListResponse>('/work-log-entries', {
      params,
    });

    return response.data;
  } catch (error) {
    return rejectWithValue(getRequestErrorMessage(error) ?? 'request_failed');
  }
});

export const fetchWorkTypes = createAsyncThunk<
  WorkTypeResponse[],
  void,
  { rejectValue: string }
>('workLogs/fetchWorkTypes', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get<WorkTypeResponse[]>('/work-types');

    return response.data;
  } catch (error) {
    return rejectWithValue(getRequestErrorMessage(error) ?? 'request_failed');
  }
});

export const createWorkLog = createAsyncThunk<
  WorkLogEntryResponse,
  CreateWorkLogPayload,
  { rejectValue: string }
>('workLogs/createWorkLog', async (payload, { rejectWithValue }) => {
  try {
    const response = await api.post<WorkLogEntryResponse>('/work-log-entries', payload);

    return response.data;
  } catch (error) {
    return rejectWithValue(getRequestErrorMessage(error) ?? 'request_failed');
  }
});

export const updateWorkLog = createAsyncThunk<
  WorkLogEntryResponse,
  { id: number; payload: UpdateWorkLogPayload },
  { rejectValue: string }
>('workLogs/updateWorkLog', async ({ id, payload }, { rejectWithValue }) => {
  try {
    const response = await api.patch<WorkLogEntryResponse>(`/work-log-entries/${id}`, payload);

    return response.data;
  } catch (error) {
    return rejectWithValue(getRequestErrorMessage(error) ?? 'request_failed');
  }
});

export const deleteWorkLog = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>('workLogs/deleteWorkLog', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/work-log-entries/${id}`);

    return id;
  } catch (error) {
    return rejectWithValue(getRequestErrorMessage(error) ?? 'request_failed');
  }
});

export const createWorkType = createAsyncThunk<
  WorkTypeResponse,
  CreateWorkTypePayload,
  { rejectValue: string }
>('workLogs/createWorkType', async (payload, { rejectWithValue }) => {
  try {
    const response = await api.post<WorkTypeResponse>('/work-types', payload);

    return response.data;
  } catch (error) {
    return rejectWithValue(getRequestErrorMessage(error) ?? 'request_failed');
  }
});
