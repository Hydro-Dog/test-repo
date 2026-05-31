import { Card, Table } from 'antd';

import { WORK_LOG_PAGE_SIZE_OPTIONS } from '../../constants/workLogSearchParams.constants';
import { useWorkLogTableColumns } from '../../hooks/useWorkLogTableColumns';
import type { WorkLogTableProps } from '../../types/workLogPage.types';
import { WorkLogEmptyState } from '../WorkLogEmptyState/WorkLogEmptyState';

export function WorkLogTable({
  entries,
  isLoading,
  meta,
  onAddEntry,
  onDeleteEntry,
  onEditEntry,
  onTableChange,
  page,
  pageSize,
  sortBy,
  sortOrder,
}: WorkLogTableProps) {
  const columns = useWorkLogTableColumns({
    onDeleteEntry,
    onEditEntry,
    sortBy,
    sortOrder,
  });

  return (
    <Card>
      <Table
        columns={columns}
        dataSource={entries}
        loading={isLoading}
        locale={{
          emptyText: <WorkLogEmptyState onAddEntry={onAddEntry} />,
        }}
        onChange={onTableChange}
        pagination={{
          current: page,
          hideOnSinglePage: meta.total <= pageSize,
          pageSize,
          pageSizeOptions: WORK_LOG_PAGE_SIZE_OPTIONS.map(String),
          showSizeChanger: true,
          total: meta.total,
        }}
        rowKey="id"
        scroll={{
          x: 860,
        }}
      />
    </Card>
  );
}
