import React from 'react';
import { Table } from '@highlight-run/ui';
import { format } from 'date-fns';

interface Workspace {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

interface WorkspaceTableProps {
  workspaces: Workspace[];
  onRowClick: (workspaceId: string) => void;
}

const WorkspaceTable: React.FC<WorkspaceTableProps> = ({ workspaces, onRowClick }) => {
  const columns = [
    {
      Header: 'Name',
      accessor: 'name',
    },
    {
      Header: 'Created At',
      accessor: 'createdAt',
      Cell: ({ value }: { value: string }) => format(new Date(value), 'yyyy-MM-dd HH:mm:ss'),
    },
    {
      Header: 'Updated At',
      accessor: 'updatedAt',
      Cell: ({ value }: { value: string }) => format(new Date(value), 'yyyy-MM-dd HH:mm:ss'),
    },
  ];

  const handleRowClick = (row: Workspace) => {
    onRowClick(row.id);
  };

  return (
    <Table
      data={workspaces}
      columns={columns}
      onRowClick={handleRowClick}
      rowKey="id"
    />
  );
};

export default WorkspaceTable;
