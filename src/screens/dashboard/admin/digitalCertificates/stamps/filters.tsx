import React, { useContext, useEffect, useState } from 'react';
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
import { FileDownload, Tag } from '@rsuite/icons';
import { useNavigate } from 'react-router-dom';
import useWindowWidth from '@/hooks/useWindowWidth';

interface FilterProps {
  data: any[];
  loading: boolean;
  fetchData: () => void;
  setShowCreateModal: (show: boolean) => void;
}

function StampsFilters({ data, loading, fetchData, setShowCreateModal }: FilterProps) {
  const { translation } = useContext(LanguageContext);
  const [selectedData, setSelectedData] = useState<any>();
  const [searchValue, setSearchValue] = useState('');
  const [modal, setModal] = useState({
    stampModal: false,
    profileModal: false,
  });
  const navigate = useNavigate();
  const { exporting, exportData } = useExportData();
  const windowWidth = useWindowWidth();

  // Fetch stamps with optional search functionality
  const fetchStamps = (searchTerm?: string) => {
    const params = {
      offset: 0,
      limit: 100,
      ...(searchTerm && { search: searchTerm }),
    };
    fetchData();
  };

  useEffect(() => {
    fetchStamps();
  }, []);

  const handleModal = (modal: string, action: boolean) => {
    setModal((prev) => ({
      ...prev,
      [modal]: action,
    }));
  };

  const formateStampsData = () => {
    return data.map((el: any) => {
      return {
        name: el.name || '',
        type: el.type || '',
        raOffice: el.raOffice || '',
        status: el.status || '',
        holderName: el.holderName || '',
        holderEmail: el.holderEmail || '',
        amount: el.payment?.amount || '',
        paymentDate: el.payment?.paymentDate || '',
      };
    });
  };

  const getTotalStats = () => {
    const activeStamps = data.filter((stamp: any) => stamp.status === 'active').length;
    const expiredStamps = data.filter((stamp: any) => stamp.status === 'expired').length;
    const pendingStamps = data.filter((stamp: any) => stamp.status === 'pending').length;
    const revokedStamps = data.filter((stamp: any) => stamp.status === 'revoked').length;
    return { 
      total: data.length, 
      active: activeStamps, 
      expired: expiredStamps, 
      pending: pendingStamps,
      revoked: revokedStamps 
    };
  };

  const stats = getTotalStats();

  return (
    <>
      {/* Header */}
      <Panel 
        style={{ 
          marginBottom: '1.5rem', 
          background: 'linear-gradient(135deg, #0D47A1 0%, #0fa8e8 100%)',
          border: 'none',
          borderRadius: '12px'
        }}
      >
        <FlexboxGrid justify="space-between" align="middle">
          <FlexboxGrid.Item>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Avatar 
                circle 
                size="lg"
                style={{ 
                  background: 'rgba(255,255,255,0.2)', 
                  color: 'white'
                }}
              >
                <Tag style={{ fontSize: '28px' }} />
              </Avatar>
              <div style={{width : '68vw'}} >
                <Text style={{ 
                  fontSize: '24px', 
                  fontWeight: 'bold', 
                  color: 'white',
                  display: 'block'
                }}>
                  {translation.digital_stamps || 'Digital Stamps'}
                </Text>
                <Text style={{ 
                  fontSize: '14px', 
                  color: 'rgba(255,255,255,0.9)',
                  display: 'block',
                  wordWrap: 'break-word'
                }}>
                  Manage digital stamps, seals, and official document authentication
                </Text>
              </div>
            </div>
          </FlexboxGrid.Item>
          <FlexboxGrid.Item>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' , width:'68vw' }} className='mt-3' >
              {/* Stats Badges */}
              <Badge content={stats.total}>
                <div style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Text style={{ color: 'white', fontSize: '12px' }}>
                    Total Stamps
                  </Text>
                </div>
              </Badge>
              <Badge content={stats.active} color="green">
                <div style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Text style={{ color: 'white', fontSize: '12px' }}>
                    Active
                  </Text>
                </div>
              </Badge>
              <Badge content={stats.pending} color="orange">
                <div style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Text style={{ color: 'white', fontSize: '12px' }}>
                    Pending
                  </Text>
                </div>
              </Badge>
              <Badge content={stats.expired} color="red">
                <div style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Text style={{ color: 'white', fontSize: '12px' }}>
                    Expired
                  </Text>
                </div>
              </Badge>
            </div>
          </FlexboxGrid.Item>
        </FlexboxGrid>
      </Panel>

      {/* Controls Panel */}
      <Panel 
        className="controls-panel p-0"
      >
        <div className='d-flex justify-content-md-between justify-content-end flex-wrap align-items-center'>
          <div  style={{ display: 'flex', gap: '10px' , width:'max-content' , padding: '8px' }}>
            <SearchFilter
              handleSearchChange={(searchTerm: string) => {
          setSearchValue(searchTerm);
              }}
              loading={loading}
              data={data}
              onSearch={fetchStamps}
              placeholder={translation.search_stamps || 'Search stamps...'}
              onSelect={(value: string, item: any) => {
          setSelectedData(item);
          setModal((prev) => ({
            ...prev,
            profileModal: true,
          }));
              }}
            />
            { windowWidth < 450 &&  <Whisper
              trigger="hover"
              speaker={<Tooltip>Export stamps data</Tooltip>}
            >
              <IconButton
          icon={<FileDownload />}
          onClick={() =>
            exportData({
              data: formateStampsData(),
              format: 'csv',
              filename: 'Digital_Stamps',
            })
          }
          appearance="subtle"
          loading={exporting}
          size="md"
              />
            </Whisper>}
            <InstitutionFilter />
          </div>

          <div style={{ display: 'flex', gap: '8px' , width:'max-content' , padding: '8px' , flexWrap: 'wrap' }} className="justify-content-md-start justify-content-end">
           { windowWidth > 450 &&  <Whisper
              trigger="hover"
              speaker={<Tooltip>Export stamps data</Tooltip>}
            >
              <IconButton
          icon={<FileDownload />}
          onClick={() =>
            exportData({
              data: formateStampsData(),
              format: 'csv',
              filename: 'Digital_Stamps',
            })
          }
          appearance="subtle"
          loading={exporting}
          size="md"
              />
            </Whisper>}
            <Whisper
              trigger="hover"
              speaker={<Tooltip>Add new stamp</Tooltip>}
            >
              <Button
          text="Add Stamp"
          startIcon="add"
          onClick={() => setShowCreateModal(true)}
          size="md"
          appearance="primary"
              />
            </Whisper>
            <Whisper
              trigger="hover"
              speaker={<Tooltip>Apply stamp</Tooltip>}
            >
              <Button
          text="Apply Stamp"
          startIcon="assignment"
          onClick={() => navigate('/dashboard/apply/stamp')}
          size="md"
          appearance="ghost"
              />
            </Whisper>
          </div>
        </div>
      </Panel>

      {/* Modals */}
      <Modal
        show={modal.stampModal}
        title={translation.digital_stamps || 'Digital Stamp Management'}
        handleClose={() => handleModal('stampModal', false)}
        size='lg'
      >
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <Text>Stamp form will be implemented here</Text>
        </div>
      </Modal>

      <Modal
        show={modal.profileModal}
        title={translation.stamp_details || 'Stamp Details'}
        handleClose={() => handleModal('profileModal', false)}
        size='lg'
      >
        <div style={{ 
          padding: '1.5rem',
          background: 'white',
          borderRadius: '8px'
        }}>
          {selectedData && (
            <div>
              <div style={{ marginBottom: '1rem' }}>
                <h4>Stamp Information</h4>
                <hr />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <strong>Name:</strong> {selectedData.name || 'N/A'}
                </div>
                <div>
                  <strong>Type:</strong> {selectedData.type || 'N/A'}
                </div>
                <div>
                  <strong>RA Office:</strong> {selectedData.raOffice || 'N/A'}
                </div>
                <div>
                  <strong>Status:</strong> {selectedData.status || 'N/A'}
                </div>
                <div>
                  <strong>Holder Name:</strong> {selectedData.holderName || 'N/A'}
                </div>
                <div>
                  <strong>Holder Email:</strong> {selectedData.holderEmail || 'N/A'}
                </div>
                <div>
                  <strong>Amount:</strong> {selectedData.payment?.amount || 'N/A'}
                </div>
                <div>
                  <strong>Payment Date:</strong> {selectedData.payment?.paymentDate || 'N/A'}
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}

export default StampsFilters;
