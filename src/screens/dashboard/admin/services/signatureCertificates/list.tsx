import React, { useContext } from 'react';
import { Table, Button, IconButton, Stack, Badge } from 'rsuite';
import { Edit, Trash } from '@rsuite/icons';
import { LanguageContext } from '@/context/LanguageContext';
import { SignatureResponse } from '@/types/Signature';

const { Column, HeaderCell, Cell } = Table;

interface ListProps {
  data: SignatureResponse[];
  loading: boolean;
  onDelete: (signatureId: string) => Promise<void>;
  onEdit: (item: SignatureResponse) => void;
  pagination: {
    current: number;
    total: number;
    pageSize: number;
    onChange: (page: number) => void;
    onLimitChange: (limit: number) => void;
  };
}

function List({
  data,
  loading,
  onDelete,
  onEdit,
  pagination,
}: ListProps) {
  const { translation } = useContext(LanguageContext);

  return (
    <div className="list-container">
      <Table
        data={data}
        loading={loading}
        height={400}
        renderLoading={() => <div>Loading...</div>}
        renderEmpty={() => <div>No data found</div>}
      >
        <Column flexGrow={1}>
          <HeaderCell>{translation.type || "Type"}</HeaderCell>
          <Cell dataKey="type" />
        </Column>
        <Column flexGrow={1}>
          <HeaderCell>{translation.user_name || "User Name"}</HeaderCell>
          <Cell dataKey="userName" />
        </Column>
        <Column flexGrow={1}>
          <HeaderCell>{translation.status || "Status"}</HeaderCell>
          <Cell>
            {(rowData: SignatureResponse) => (
              <Badge 
                content={rowData.isActive ? 'Active' : 'Inactive'} 
                color={rowData.isActive ? 'green' : 'red'}
              />
            )}
          </Cell>
        </Column>
        <Column flexGrow={1}>
          <HeaderCell>{translation.created_at || "Created At"}</HeaderCell>
          <Cell>
            {(rowData: SignatureResponse) => (
              <span>{new Date(rowData.createdAt).toLocaleDateString()}</span>
            )}
          </Cell>
        </Column>
        <Column fixed="right" width={120}>
          <HeaderCell>{translation.actions || "Actions"}</HeaderCell>
          <Cell>
            {(rowData: SignatureResponse) => (
              <Stack spacing={8}>
                <IconButton
                  icon={<Edit />}
                  onClick={() => onEdit(rowData)}
                  appearance="subtle"
                  size="sm"
                />
                <IconButton
                  icon={<Trash />}
                  onClick={() => onDelete(rowData.id)}
                  appearance="subtle"
                  color="red"
                  size="sm"
                />
              </Stack>
            )}
          </Cell>
        </Column>
      </Table>
    </div>
  );
}

export default List;
