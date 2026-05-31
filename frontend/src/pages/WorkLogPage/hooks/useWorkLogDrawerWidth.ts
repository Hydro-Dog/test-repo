import { Grid } from 'antd';

export function useWorkLogDrawerWidth() {
  const screens = Grid.useBreakpoint();

  return screens.md ? 560 : '100%';
}
