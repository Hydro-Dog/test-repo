import { Button, Popconfirm, Space } from 'antd';
import type { TableColumnsType } from 'antd';

import { useI18n } from '../../../hooks/useI18n';
import type {
  WorkLogEntryResponse,
  WorkLogSortBy,
  WorkLogSortOrder,
} from '../../../types/workLogs';
import { formatWorkLogDate } from '../utils/formatWorkLogDate';
import { formatWorkLogVolume } from '../utils/formatWorkLogVolume';
import { getWorkLogSortOrder } from '../utils/getWorkLogSortOrder';

type UseWorkLogTableColumnsParams = {
  onDeleteEntry: (entryId: number) => void;
  onEditEntry: (entry: WorkLogEntryResponse) => void;
  sortBy: WorkLogSortBy;
  sortOrder: WorkLogSortOrder;
};

export function useWorkLogTableColumns({
  onDeleteEntry,
  onEditEntry,
  sortBy,
  sortOrder,
}: UseWorkLogTableColumnsParams): TableColumnsType<WorkLogEntryResponse> {
  const texts = useI18n().workLogPage.table;

  return [
    {
      key: 'workDate',
      dataIndex: 'workDate',
      render: (value: string) => formatWorkLogDate(value),
      sorter: true,
      sortDirections: ['descend', 'ascend'],
      sortOrder: getWorkLogSortOrder(sortBy, sortOrder, 'workDate'),
      title: texts.columns.date,
      width: 140,
    },
    {
      key: 'workType',
      dataIndex: 'workType',
      render: (_, entry) => entry.workType.name,
      sorter: true,
      sortDirections: ['descend', 'ascend'],
      sortOrder: getWorkLogSortOrder(sortBy, sortOrder, 'workType'),
      title: texts.columns.workType,
    },
    {
      key: 'volumeAmount',
      dataIndex: 'volumeAmount',
      render: (_, entry) => formatWorkLogVolume(entry.volumeAmount, entry.volumeUnit),
      sorter: true,
      sortDirections: ['descend', 'ascend'],
      sortOrder: getWorkLogSortOrder(sortBy, sortOrder, 'volumeAmount'),
      title: texts.columns.volume,
      width: 160,
    },
    {
      dataIndex: 'performerName',
      key: 'performerName',
      sorter: true,
      sortDirections: ['descend', 'ascend'],
      sortOrder: getWorkLogSortOrder(sortBy, sortOrder, 'performerName'),
      title: texts.columns.performer,
    },
    {
      key: 'actions',
      render: (_, entry) => (
        <Space size="small">
          <Button onClick={() => onEditEntry(entry)} type="link">
            {texts.actions.edit}
          </Button>
          <Popconfirm
            cancelText={texts.actions.deleteCancel}
            okText={texts.actions.deleteConfirm}
            onConfirm={() => onDeleteEntry(entry.id)}
            title={texts.actions.deleteTitle}
          >
            <Button danger type="link">
              {texts.actions.delete}
            </Button>
          </Popconfirm>
        </Space>
      ),
      title: texts.columns.actions,
      width: 180,
    },
  ];
}
