import { useDispatch } from 'react-redux';

import type { AppDispatch } from '../store/store';

export function useAppDispatch() {
  return useDispatch<AppDispatch>();
}
