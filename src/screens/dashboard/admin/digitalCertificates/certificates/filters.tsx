import React, { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import useExportData from '@/hooks/useExport';
import Button from '@/components/button';
import Modal from '@/components/Modal';
import SearchFilter from '@/components/filters/search';
import InstitutionFilter from '@/components/filters/institution';
import { 
  Panel, 
  FlexboxGrid, 
  Text, 
  Avatar, 
  Badge,
  Tooltip,
  Whisper,
  IconButton
} from 'rsuite';
import { FileDownload, Edit } from '@rsuite/icons';
import { useNavigate } from 'react-router-dom';
import './styles.css';
import useWindowWidth from '@/hooks/useWindowWidth';

interface FilterProps {
  data: any[];
  loading: boolean;
  fetchData: () => void;
  setShowCreateModal: (show: boolean) => void;
}

function CertificatesFilters({ data, loading, fetchData, setShowCreateModal }: FilterProps) {
  const { translation } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { exportData, exporting } = useExportData();
  const windowWidth = useWindowWidth();

  const stats = {
    total: data.length,
    active: data.filter(item => item.isActive).length,
    pending: data.filter(item => !item.isActive).length,
    expired: data.filter(item => item.isExpired).length
  };

  return (
    <>
      <Panel className="header-panel">
        <FlexboxGrid justify="space-between" align="middle">
          <FlexboxGrid.Item>
            <div className="digital-certificates-title-section">
              <div className="digital-certificates-icon-wrapper">
                <Avatar size="lg" circle>
                  <i className="fas fa-certificate" style={{ fontSize: '24px' }} />
                </Avatar>
              </div>
              <div className="digital-certificates-title-group" style={{width : '65vw'}}>
                <Text style={{ 
                  fontSize: '24px', 
                  fontWeight: 'bold', 
                  color: 'white',
                  display: 'block',
                  wordWrap: 'break-word'

                }}>
                  {translation.digital_certificates || 'Digital Certificates'}
                </Text>
                <Text style={{ 
                  fontSize: '14px', 
                  color: 'rgba(255,255,255,0.9)',
                  display: 'block'
                }}>
                  Manage digital signatures and document certifications
                </Text>
              </div>
            </div>
          </FlexboxGrid.Item>
          <FlexboxGrid.Item >
            <div style={{ display: 'flex', alignItems: 'center', width:windowWidth < 450 ? '70vw' : '100%', flexWrap: 'wrap' }} className='mt-3 gap-1 gap-md-3 text-sm' >
              {/* Stats Badges */}
              <Badge content={stats.total}>
                <div className="stats-badge">
                  <Text  style={{ color: 'white', fontSize: '12px' }}>
                    Total Signatures
                  </Text>
                </div>
              </Badge>
              <Badge content={stats.active} color="green">
                <div className="stats-badge">
                  <Text  style={{ color: 'white', fontSize: '12px' }}>
                    Active
                  </Text>
                </div>
              </Badge>
             
              <Badge content={stats.expired} color="red">
                <div className="stats-badge">
                  <Text  style={{ color: 'white', fontSize: '12px' }}>
                    Expired
                  </Text>
                </div>
              </Badge>
               <Badge content={stats.pending} color="orange">
                <div className="stats-badge">
                  <Text  style={{ color: 'white', fontSize: '12px' }}>
                    Pending
                  </Text>
                </div>
              </Badge>
            </div>
          </FlexboxGrid.Item>
        </FlexboxGrid>
      </Panel>

      <Panel className="controls-panel">
       <div className='d-flex justify-content-md-between justify-content-end flex-wrap align-items-center'>
          <div  style={{ display: 'flex', gap: '10px' , width:'max-content' , padding: '8px' }}>
              <SearchFilter
                placeholder="Search signatures..."
                onChange={(value) => console.log('Search:', value)}
              />
             {windowWidth < 450 &&  <Whisper
                placement="top"
                trigger="hover"
                speaker={<Tooltip>Export Data</Tooltip>}
              >
                <IconButton
                  icon={<FileDownload />}
                  onClick={() => exportData(data)}
                  loading={exporting}
                  size="md"
                />
              </Whisper>}
              <InstitutionFilter
                onChange={(value) => console.log('Institution:', value)}
              />
            </div>
          <div style={{ display: 'flex' , width:'max-content' , flexWrap: 'wrap' , padding: '8px' }} className="justify-content-md-start justify-content-end gap-2">
              {windowWidth > 450 &&  <Whisper
                placement="top"
                trigger="hover"
                speaker={<Tooltip>Export Data</Tooltip>}
              >
                <IconButton
                  icon={<FileDownload />}
                  onClick={() => exportData(data)}
                  loading={exporting}
                  size="md"
                />
              </Whisper>}
              <Button
                text={`${windowWidth > 430 ? "Add Signature" : "Add"}`}
                startIcon="add"
                onClick={() => setShowCreateModal(true)}
                size="md"
                appearance="primary"
                style={{ background: 'rgba(8,142,206,0.9)', color: 'white' }}
              />
              <Button
                text={`${windowWidth > 390 ? "Apply Signature" : "Apply"}`}
                startIcon="assignment"
                onClick={() => navigate('/dashboard/apply/certificate')}
                size="md"
                appearance="ghost"
                style={{ color: '#0D47A1' }}
              />
            </div>
        </div>
      </Panel>
    </>
  );
}

export default CertificatesFilters;
