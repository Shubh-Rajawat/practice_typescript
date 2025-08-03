import React, { useEffect, useMemo } from 'react';
import { Panel, Table, Tag } from 'rsuite';
import { useFetchWorkflows } from '@/hooks/useWorkflows';
import { Workflow } from '@/types/Workflow';
import Icon from '@/components/icon';
import Button from '@/components/button';
import { useNavigate } from 'react-router-dom';
import './styles.css';

const { Column, HeaderCell, Cell } = Table;

const ENotaryWorkflows: React.FC = () => {
  const { workflows, loading, error, fetchWorkflows } = useFetchWorkflows();
  const navigate = useNavigate();

  useEffect(() => {
    fetchWorkflows();
  }, []);


  const getStatusColor = (status: string): 'green' | 'blue' | 'red' | 'yellow' => {
    switch (status) {
      case 'active':
        return 'green';
      case 'completed':
        return 'blue';
      case 'cancelled':
        return 'red';
      default:
        return 'yellow';
    }
  };

  if (error) {
    if(error?.status === 404) {
      return (
        <Panel bordered>
          <div className="error-container">
            <Icon name="error" />
            <h3>No Workflows Found</h3>
            <p>It seems there are no workflows available at the moment.</p>
            <Button onClick={() => fetchWorkflows()} text="Retry" />
          </div>
        </Panel>
      );
    }else{
      return (
        <Panel bordered>
          <div className="error-container">
            <Icon name="error" />
            <h3>Error Loading Workflows</h3>
            <p>{error.message}</p>
            <Button onClick={() => fetchWorkflows()} text="Retry" />
          </div>
        </Panel>
      );
    }

  }

  return (
    <Panel bordered>
      <div className="workflows-header">
        <h2>E-Notary Workflows</h2>
        <Button
          text="Create Workflow"
          appearance="primary"
          onClick={() => navigate('/dashboard/admin/enotary/workflows/create')}
          startIcon="add"
        />
      </div>

      <Table
        height={400}
        data={Object.keys(workflows).length > 0 ? [workflows] : []}
        loading={loading}
        bordered
        cellBordered
        autoHeight
      >
        <Column width={200} align="left" fixed>
          <HeaderCell>Title</HeaderCell>
          <Cell dataKey="name" />
        </Column>

        <Column width={200}>
          <HeaderCell>Status</HeaderCell>
          <Cell>
            {(rowData: Workflow) => (
              <Tag color={rowData.isActive ? getStatusColor("active") : 'red'}>
                {rowData.isActive ? "Active" : 'Inactive'}
              </Tag>
            )}
          </Cell>
        </Column>

        <Column width={200}>
          <HeaderCell>Current Step</HeaderCell>
          <Cell>
            {(rowData: Workflow) => {
              console.log(rowData)
              const currentStep = rowData.steps[rowData.currentStep || 0];
              return currentStep ? currentStep.name : 'Not Started';
            }}
          </Cell>
        </Column>

        <Column width={200}>
          <HeaderCell>Created At</HeaderCell>
          <Cell>
            {(rowData: Workflow) => new Date(rowData.createdAt).toLocaleDateString()}
          </Cell>
        </Column>

        <Column width={200}>
          <HeaderCell>Updated At</HeaderCell>
          <Cell>
            {(rowData: Workflow) => new Date(rowData.updatedAt).toLocaleDateString()}
          </Cell>
        </Column>

        <Column width={120} fixed="right">
          <HeaderCell>Action</HeaderCell>
          <Cell>
            {(rowData: Workflow) => (
              <Button
                appearance="link"
                onClick={() => navigate(`/dashboard/admin/enotary/workflows/${rowData.id}`)}
                text="View Details"
              />
            )}
          </Cell>
        </Column>
      </Table>
    </Panel >
  );
};

export default ENotaryWorkflows; 