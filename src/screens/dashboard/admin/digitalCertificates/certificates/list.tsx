/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useContext } from 'react';
import { 
  Panel, 
  Table, 
  Badge,
  Button,
} from 'rsuite';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { ActionCell } from "@/components/table/actions";
import { ActionType } from "@/types/Table";
import { LanguageContext } from '@/context/LanguageContext';

interface ListProps {
  data: any[];
  loading: boolean;
  totalPages: number;
  fetchData: () => void;
  onViewSignature: (signatureId: string) => void;
  onSignDocument: (signatureId: string) => void;
  handleSignDownload: (signatureId: string, fileName: string) => void;
  handleEditSignature: (signatureId: string) => void;
  handleDeleteSignature: (signatureId: string) => void;
}

function CertificatesList({ 
  data, 
  loading, 
  totalPages, 
  fetchData, 
  onViewSignature, 
  onSignDocument, 
  handleSignDownload, 
  handleEditSignature, 
  handleDeleteSignature 
}: ListProps) {
  const { translation } = useContext(LanguageContext);
  const navigate = useNavigate(); 
  const actions: ActionType[] = [
    {
      name: "Apply on Document",
      icon: "description",
      onClick: (rowData: any) => onSignDocument(rowData.id),
    },
    {
      name: "Edit Signature",
      icon: "edit",
      onClick: (rowData: any) => handleEditSignature(rowData.id),
    },
    {
      name: "Delete Signature",
      icon: "delete",
      onClick: (rowData: any) => handleDeleteSignature(rowData.id),
      availabilityWhen: ["active"],
    },
  ];

  const { Column, HeaderCell, Cell } = Table;

  return (
    <Panel className="list-panel">
      <Table
        height={400}
        data={data}
        loading={loading}
        rowHeight={60}
        hover={true}
        autoHeight
        affixHeader
        affixHorizontalScrollbar
        wordWrap="break-word" // Enable word wrapping for long text
        className="responsive-table"
      >
        <Column minWidth={50} width={60} align="center">
          <HeaderCell>#</HeaderCell>
          <Cell>
            {(_rowData, rowIndex) => {
              return <span>{(rowIndex || 0) + 1}</span>;
            }}
          </Cell>
        </Column>

        <Column minWidth={100} flexGrow={1}>
          <HeaderCell>Type</HeaderCell>
          <Cell>
            {(rowData) => {
              return (
                <div className="cell-content">
                  <Badge content={rowData.type} />
                </div>
              );
            }}
          </Cell>
        </Column>

        <Column minWidth={100} flexGrow={1}>
          <HeaderCell>User</HeaderCell>
          <Cell>
            {(rowData) => {
              return (
                <div className="cell-content">
                  <span>{rowData.userName}</span>
                </div>
              );
            }}
          </Cell>
        </Column>

        <Column minWidth={80} width={150}>
          <HeaderCell>Status</HeaderCell>
          <Cell>
            {(rowData) => {
              const color = rowData.isActive ? 'green' : 'orange';
              const status = rowData.isActive ? 'Active' : 'Pending';
              return (
                <Badge color={color} content={status} />
              );
            }}
          </Cell>
        </Column>

        <Column minWidth={80} width={150}>
          <HeaderCell>Signature</HeaderCell>
          <Cell>
            {(rowData) => (
              <Button onClick={() => onViewSignature(rowData.id)}>View</Button>
            )}
          </Cell>
        </Column>

        <Column minWidth={100} width={200}>
          <HeaderCell>Created</HeaderCell>
          <Cell>
            {(rowData) => {
              return (
                <div className="cell-content">
                  {formatDistanceToNow(new Date(rowData.createdAt), { addSuffix: true })}
                </div>
              );
            }}
          </Cell>
        </Column>

        <Column minWidth={80} width={80}>
          <HeaderCell className="textBold">{translation.action}</HeaderCell>
          <ActionCell actions={actions} />
        </Column>  
      </Table>
    </Panel>
  );
}

export default CertificatesList;