import { configureStore } from '@reduxjs/toolkit';

import { workLogsReducer } from '../pages/WorkLogPage/store/workLogs.slice';

export const store = configureStore({
  reducer: {
    workLogs: workLogsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
