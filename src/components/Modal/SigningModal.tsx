import React, { useState, useEffect } from 'react';
import {
  Modal,
  Button,
  Nav,
  Panel,
  Message,
  ButtonToolbar,
  Grid,
  Row,
  Col,
  RadioGroup,
  Radio,
  Slider,
  InputNumber,
  InputGroup,
  Toggle
} from 'rsuite';
import toastMessage from "@/utils/common/toastMessage";
import Icon from "@/components/icon";
import { useFetchSignatures } from '@/hooks/useCertificates';
import { getStorage } from '@/utils/storage';
import SignatureImage from '@/components/SignatureImage';

interface SigningModalProps {
  open: boolean;
  onClose: () => void;
}

const SigningModal: React.FC<SigningModalProps> = ({ open, onClose }) => {
  console.log('SigningModal rendering with props:', { open, onClose });
  
  const [activeTab, setActiveTab] = useState('review');
  const [hasConfirmed, setHasConfirmed] = useState(false);
  const [selectedStamps, setSelectedStamps] = useState<string[]>([]);
    const [stampPositions, setStampPositions] = useState<Record<string, { x: number; y: number }>>({});
    const [stampScale, setStampScale] = useState(100);
    const [stampRotation, setStampRotation] = useState(0);
    const [signaturePosition, setSignaturePosition] = useState({ x: 50, y: 80 });
    const [selectedSignature, setSelectedSignature] = useState<string | null>(null);
    const [signatureScale, setSignatureScale] = useState(100);
    const [signatureRotation, setSignatureRotation] = useState(0);
    const [currentUserId, setCurrentUserId] = useState<string | null>(null);

    // Fetch user's signatures
    const {
      signatures: userSignatures,
      loading: signaturesLoading,
      error: signaturesError,
      refetch: refetchSignatures,
    } = useFetchSignatures({
      userId: currentUserId || '',
      limit: 50,
      page: 1,
    });

    const availableStamps = [
        { id: 'stamp1', name: 'Stamp with Seal of the Republic', preview: '🇷🇼' },
        { id: 'stamp2', name: 'Copy Certification Stamp', preview: '🔶' },
        { id: 'stamp3', name: 'Fee Payment Stamp', preview: '⭕' },
        { id: 'stamp4', name: "Signature Certification Stamp", preview: '🖊️' },
        { id: 'stamp5', name: 'Free-of-charge Stamp', preview: '🆓' },
        { id: 'stamp6', name: "Stamp with Notary's Name", preview: '📛' },
      ];

  // Get current user on mount
  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const userData = await getStorage();
        if (userData?._id) {
          setCurrentUserId(userData._id);
        }
      } catch (error) {
        console.error('Failed to get current user:', error);
      }
    };
    getCurrentUser();
  }, []);

  // Debug mount/unmount
  useEffect(() => {
    console.log('SigningModal mounted');
    return () => console.log('SigningModal unmounted');
  }, []);

  // Debug open state changes
  useEffect(() => {
    console.log('Modal open state changed to:', open);
  }, [open]);

  // Debug tab changes
  useEffect(() => {
    console.log('Active tab changed to:', activeTab);
  }, [activeTab]);

  // Debug signatures loading
  useEffect(() => {
    console.log('User signatures:', userSignatures);
    console.log('Signatures loading:', signaturesLoading);
    console.log('Signatures error:', signaturesError);
  }, [userSignatures, signaturesLoading, signaturesError]);

  if (!open) return null;

  return (
    <Modal open={open} onClose={onClose} size="lg">
      <Modal.Header>
        <Modal.Title>Document Signing Workflow</Modal.Title>
      </Modal.Header>
      
      <Modal.Body style={{ padding: 0, height: '70vh' }}>
        <SigningWorkflowPanel onClose={onClose} />
      </Modal.Body>
    </Modal>
  );
};

export const SigningWorkflowPanel: React.FC<{
  onClose?: () => void;
}> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('review');
  const [hasConfirmed, setHasConfirmed] = useState(false);
  const [selectedStamps, setSelectedStamps] = useState<string[]>([]);
  const [stampPositions, setStampPositions] = useState<Record<string, { x: number; y: number }>>({});
  const [stampScale, setStampScale] = useState(100);
  const [stampRotation, setStampRotation] = useState(0);
  const [signaturePosition, setSignaturePosition] = useState({ x: 50, y: 80 });
  const [selectedSignature, setSelectedSignature] = useState<string | null>(null);
  const [signatureScale, setSignatureScale] = useState(100);
  const [signatureRotation, setSignatureRotation] = useState(0);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  // Fetch user's signatures
  const {
    signatures: userSignatures,
    loading: signaturesLoading,
    error: signaturesError,
    refetch: refetchSignatures,
  } = useFetchSignatures({
    userId: currentUserId || '',
    limit: 50,
    page: 1,
  });

  const availableStamps = [
    { id: 'stamp1', name: 'Stamp with Seal of the Republic', preview: '🇷🇼' },
    { id: 'stamp2', name: 'Copy Certification Stamp', preview: '🔶' },
    { id: 'stamp3', name: 'Fee Payment Stamp', preview: '⭕' },
    { id: 'stamp4', name: "Signature Certification Stamp", preview: '🖊️' },
    { id: 'stamp5', name: 'Free-of-charge Stamp', preview: '🆓' },
    { id: 'stamp6', name: "Stamp with Notary's Name", preview: '📛' },
  ];

  // Get current user on mount
  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const userData = await getStorage();
        if (userData?._id) {
          setCurrentUserId(userData._id);
        }
      } catch (error) {
        console.error('Failed to get current user:', error);
      }
    };
    getCurrentUser();
  }, []);

  // Auto-select first signature if available
  useEffect(() => {
    if (userSignatures && userSignatures.length > 0 && !selectedSignature) {
      setSelectedSignature(userSignatures[0].id);
    }
  }, [userSignatures, selectedSignature]);

  const handleTabChange = (tab: string) => {
    console.log('Tab change requested:', tab);
    setActiveTab(tab);
  };

  const handleIdentityConfirm = () => {
    console.log('Identity confirmation requested');
    setHasConfirmed(true);
    console.log('HasConfirmed set to:', true);
  };

  const handleClose = () => {
    console.log('Modal close requested');
    onClose();
  };

  console.log('Current component state:', { activeTab, hasConfirmed });

  return (
    <div style={{ 
      width: '100%', 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      <Nav 
        appearance="tabs" 
        activeKey={activeTab} 
        onSelect={(key) => setActiveTab(key as string)}
        style={{ 
          marginBottom: 0, 
          flexShrink: 0,
          borderBottom: '1px solid #e9ecef'
        }}
      >
        <Nav.Item eventKey="review" icon={<Icon name="description" />}>1. Review Document</Nav.Item>
        <Nav.Item eventKey="confirm" icon={<Icon name="person" />}>2. Confirm Identity</Nav.Item>
        <Nav.Item eventKey="stamp" icon={<Icon name="approval" />}>3. Stamp Document</Nav.Item>
        <Nav.Item eventKey="sign" icon={<Icon name="edit" />}>4. Sign Document</Nav.Item>
      </Nav>

      <div style={{ 
        flex: 1, 
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {activeTab === 'review' && (
          <Panel bordered style={{ 
            flex: 1, 
            margin: '16px', 
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{ 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column',
              overflow: 'hidden'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                marginBottom: '12px',
                flexShrink: 0
              }}>
                <Icon name="description" />
                <span>Deed.pdf</span>
              </div>
              <div style={{ 
                flex: 1, 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#fff',
                overflow: 'hidden',
                minHeight: 0
              }}>
                <iframe
                  src={`https://docs.google.com/gview?url=https://res.cloudinary.com/dwqhmch33/image/upload/v1727176445/Legal_Agreement_Sample_NDA.pdf&embedded=true`}
                  width="100%"
                  height="100%"
                  title={"Deed of Sale"}
                  style={{ zIndex: 1, border: 'none' }}
                />
              </div>
            </div>
          </Panel>
        )}

        {activeTab === 'confirm' && (
          <Panel bordered style={{ 
            flex: 1, 
            margin: '16px', 
            overflow: 'auto',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <Message type="info" style={{ marginBottom: '16px', flexShrink: 0 }}>
              Your identity will be verified using your National ID through NIDA integration
            </Message>

            <div style={{ 
              textAlign: 'center', 
              padding: '20px',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <div style={{ 
                width: '96px', 
                height: '96px', 
                borderRadius: '50%', 
                backgroundColor: '#f7f7fa',
                margin: '0 auto 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '36px'
              }}>
                📸
              </div>
              <p>Your ID Photo</p>
              
              <Button 
                appearance="primary" 
                style={{ marginTop: '20px' }}
                onClick={() => {
                  console.log('Confirm Identity button clicked');
                  setHasConfirmed(true);
                }}
              >
                Confirm Identity
              </Button>

              {hasConfirmed && (
                <Message type="success" style={{ marginTop: '20px' }}>
                  Your identity has been successfully verified
                </Message>
              )}
            </div>
          </Panel>
        )}

        {activeTab === 'stamp' && (
          <Panel bordered style={{ 
            flex: 1, 
            margin: '16px', 
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <Grid fluid style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Row style={{ flex: 1, minHeight: 0 }}>
                {/* Left side - Stamp Selection */}
                <Col xs={24} md={8} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Panel header={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Available Stamps</span>
                      <span style={{ 
                        backgroundColor: '#e6e6e6', 
                        padding: '2px 8px', 
                        borderRadius: '10px', 
                        fontSize: '12px' 
                      }}>
                        {selectedStamps.length} selected
                      </span>
                    </div>
                  } bordered style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <ButtonToolbar style={{ marginBottom: '12px', flexShrink: 0 }}>
                      <Button 
                        appearance="subtle" 
                        size="sm"
                        onClick={() => {
                          setSelectedStamps([]);
                          setStampPositions({});
                          toastMessage("info", "All stamps cleared");
                        }}
                        disabled={selectedStamps.length === 0}
                      >
                        <Icon name="delete" /> Clear All
                      </Button>
                    </ButtonToolbar>

                    <div className="stamp-checkboxes" style={{ flex: 1, overflow: 'auto' }}>
                      {availableStamps.map(stamp => (
                        <div key={stamp.id} style={{ marginBottom: '8px' }}>
                          <label style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '8px',
                            padding: '6px',
                            cursor: 'pointer',
                            borderRadius: '4px',
                            transition: 'background-color 0.2s',
                            backgroundColor: selectedStamps.includes(stamp.id) ? '#f5f5f5' : 'transparent'
                          }}>
                            <input
                              type="checkbox"
                              checked={selectedStamps.includes(stamp.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedStamps(prev => [...prev, stamp.id]);
                                  setStampPositions(prev => ({
                                    ...prev,
                                    [stamp.id]: { x: 50, y: 50 }
                                  }));
                                } else {
                                  setSelectedStamps(prev => prev.filter(id => id !== stamp.id));
                                  setStampPositions(prev => {
                                    const newPositions = { ...prev };
                                    delete newPositions[stamp.id];
                                    return newPositions;
                                  });
                                }
                              }}
                            />
                            <span style={{ fontSize: '24px' }}>{stamp.preview}</span>
                            <span style={{ fontSize: '14px' }}>{stamp.name}</span>
                          </label>
                          
                          {/* Position controls for selected stamps */}
                          {selectedStamps.includes(stamp.id) && (
                            <div style={{ 
                              marginLeft: '24px', 
                              marginTop: '6px',
                              padding: '6px',
                              backgroundColor: '#f9f9f9',
                              borderRadius: '4px' 
                            }}>
                              <small style={{ display: 'block', marginBottom: '4px', color: '#666' }}>
                                Position for {stamp.preview}:
                              </small>
                              <div style={{ display: 'flex', gap: '6px', marginBottom: '4px' }}>
                                <InputGroup size="xs">
                                  <InputGroup.Addon>X</InputGroup.Addon>
                                  <InputNumber 
                                    size="xs"
                                    value={stampPositions[stamp.id]?.x ?? 50} 
                                    onChange={value => setStampPositions(prev => ({
                                      ...prev,
                                      [stamp.id]: { ...prev[stamp.id], x: value }
                                    }))}
                                    min={0}
                                    max={100}
                                    postfix="%"
                                  />
                                </InputGroup>
                                <InputGroup size="xs">
                                  <InputGroup.Addon>Y</InputGroup.Addon>
                                  <InputNumber 
                                    size="xs"
                                    value={stampPositions[stamp.id]?.y ?? 50} 
                                    onChange={value => setStampPositions(prev => ({
                                      ...prev,
                                      [stamp.id]: { ...prev[stamp.id], y: value }
                                    }))}
                                    min={0}
                                    max={100}
                                    postfix="%"
                                  />
                                </InputGroup>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </Panel>
                </Col>

                {/* Right side - Stamp Customization */}
                <Col xs={24} md={16} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Panel header="Stamp Customization" bordered style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    {selectedStamps.length > 0 ? (
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        {/* Global Controls */}
                        <Message type="info" style={{ marginBottom: '12px', flexShrink: 0 }}>
                          Click anywhere on the document to position the most recently selected stamp
                        </Message>

                        {/* Scale Control */}
                        <div style={{ marginBottom: '12px', flexShrink: 0 }}>
                          <h6 style={{ margin: '0 0 6px 0', fontSize: '14px' }}>Size (affects all stamps)</h6>
                          <Slider 
                            value={stampScale}
                            onChange={value => setStampScale(value)}
                            min={50}
                            max={150}
                            step={10}
                          />
                          <small>Scale: {stampScale}%</small>
                        </div>

                        {/* Rotation Control */}
                        <div style={{ marginBottom: '12px', flexShrink: 0 }}>
                          <h6 style={{ margin: '0 0 6px 0', fontSize: '12px' }}>Rotation (affects all stamps)</h6>
                          <Slider 
                            value={stampRotation}
                            onChange={value => setStampRotation(value)}
                            min={0}
                            max={360}
                            step={45}
                          />
                          <small>{stampRotation}°</small>
                        </div>

                        {/* Preview Area */}
                        <div 
                          style={{ 
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            flex: 1,
                            position: 'relative',
                            marginTop: '12px',
                            overflow: 'hidden',
                            minHeight: 0
                          }}
                        >
                          {/* PDF iframe */}
                          <iframe
                            src={`https://docs.google.com/gview?url=https://res.cloudinary.com/dwqhmch33/image/upload/v1727176445/Legal_Agreement_Sample_NDA.pdf&embedded=true`}
                            width="100%"
                            height="100%"
                            title="Document Preview"
                            style={{ 
                              border: 'none',
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              zIndex: 1 
                            }}
                          />

                          {/* Stamp overlays */}
                          {selectedStamps.map((stampId) => (
                            <div 
                              key={stampId}
                              style={{
                                position: 'absolute',
                                left: `${stampPositions[stampId]?.x ?? 50}%`,
                                top: `${stampPositions[stampId]?.y ?? 50}%`,
                                transform: `translate(-50%, -50%) scale(${stampScale/100}) rotate(${stampRotation}deg)`,
                                fontSize: '36px',
                                transition: 'all 0.3s ease',
                                zIndex: 2,
                                pointerEvents: 'none'
                              }}
                            >
                              {availableStamps.find(s => s.id === stampId)?.preview}
                            </div>
                          ))}

                          {/* Click handler overlay */}
                          <div 
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: 0,
                              zIndex: 3,
                              cursor: 'crosshair'
                            }}
                            onClick={(e) => {
                              if (selectedStamps.length === 0) return;
                              
                              const rect = e.currentTarget.getBoundingClientRect();
                              const x = ((e.clientX - rect.left) / rect.width) * 100;
                              const y = ((e.clientY - rect.top) / rect.height) * 100;
                              
                              // Update position for the last selected stamp
                              const lastStampId = selectedStamps[selectedStamps.length - 1];
                              setStampPositions(prev => ({
                                ...prev,
                                [lastStampId]: { x, y }
                              }));
                              
                              console.log(`Updated position for stamp ${lastStampId}:`, { x, y });
                            }}
                          />
                        </div>
                      </div>
                    ) : (
                      <Message type="info">Please select one or more stamps from the list</Message>
                    )}
                  </Panel>
                </Col>
              </Row>
            </Grid>

            <ButtonToolbar style={{ marginTop: '12px', justifyContent: 'flex-end', flexShrink: 0 }}>
              <Button 
                appearance="primary" 
                disabled={selectedStamps.length === 0}
                onClick={() => {
                  toastMessage("success", `Successfully applied ${selectedStamps.length} stamp${selectedStamps.length > 1 ? 's' : ''}`);
                }}
              >
                Apply Stamps ({selectedStamps.length})
              </Button>
            </ButtonToolbar>
          </Panel>
        )}

        {activeTab === 'sign' && (
          <Panel bordered style={{ 
            flex: 1, 
            margin: '16px', 
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <Grid fluid style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Row style={{ flex: 1, minHeight: 0 }}>
                {/* Left side - Signature Selection */}
                <Col xs={24} md={8} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Panel header="Available Signatures" bordered style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <RadioGroup 
                      name="signatures" 
                      value={selectedSignature || ''}
                      onChange={(value: string) => {
                        console.log('Signature selected:', value);
                        setSelectedSignature(value || null);
                      }}
                      style={{ flex: 1, overflow: 'auto' }}
                    >
                      {userSignatures?.map(sig => (
                        <Radio key={sig.id} value={sig.id}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <SignatureImage 
                              signatureId={sig.userId}
                              size="small"
                              showBorder={false}
                              showRetry={false}
                            />
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              <span style={{ fontSize: '14px', fontWeight: '500' }}>
                                {sig.type === 'personal' ? 'Personal Signature' : 'Official Signature'}
                              </span>
                              <span style={{ fontSize: '12px', color: '#666' }}>
                                {sig.isActive ? 'Active' : 'Inactive'}
                              </span>
                            </div>
                          </div>
                        </Radio>
                      ))}
                    </RadioGroup>
                  </Panel>
                </Col>

                {/* Right side - Signature Customization */}
                <Col xs={24} md={16} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Panel header="Signature Customization" bordered style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    {selectedSignature ? (
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        {/* Position Controls */}
                        <div style={{ marginBottom: '12px', flexShrink: 0 }}>
                          <h6 style={{ margin: '0 0 6px 0', fontSize: '12px' }}>Position</h6>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <InputGroup size="sm">
                              <InputGroup.Addon>X</InputGroup.Addon>
                              <InputNumber 
                                size="sm"
                                value={signaturePosition.x} 
                                onChange={(value) => setSignaturePosition(prev => ({ 
                                  ...prev, 
                                  x: typeof value === 'number' ? value : prev.x 
                                }))}
                                min={0}
                                max={100}
                                postfix="%"
                              />
                            </InputGroup>
                            <InputGroup size="sm">
                              <InputGroup.Addon>Y</InputGroup.Addon>
                              <InputNumber 
                                size="sm"
                                value={signaturePosition.y} 
                                onChange={(value) => setSignaturePosition(prev => ({ 
                                  ...prev, 
                                  y: typeof value === 'number' ? value : prev.y 
                                }))}
                                min={0}
                                max={100}
                                postfix="%"
                              />
                            </InputGroup>
                          </div>
                        </div>

                        {/* Scale Control */}
                        <div style={{ marginBottom: '12px', flexShrink: 0 }}>
                          <h6 style={{ margin: '0 0 6px 0', fontSize: '12px' }}>Size</h6>
                          <Slider 
                            value={signatureScale}
                            onChange={value => setSignatureScale(value)}
                            min={50}
                            max={150}
                            step={10}
                          />
                          <small>Scale: {signatureScale}%</small>
                        </div>

                        {/* Rotation Control */}
                        <div style={{ marginBottom: '12px', flexShrink: 0 }}>
                          <h6 style={{ margin: '0 0 6px 0', fontSize: '12px' }}>Rotation</h6>
                          <Slider 
                            value={signatureRotation}
                            onChange={value => setSignatureRotation(value)}
                            min={0}
                            max={360}
                            step={45}
                          />
                          <small>{signatureRotation}°</small>
                        </div>

                        {/* Preview Area */}
                        <div 
                          style={{ 
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            flex: 1,
                            position: 'relative',
                            marginTop: '12px',
                            overflow: 'hidden',
                            minHeight: 0
                          }}
                        >
                          {/* PDF iframe */}
                          <iframe
                            src={`https://docs.google.com/gview?url=https://res.cloudinary.com/dwqhmch33/image/upload/v1727176445/Legal_Agreement_Sample_NDA.pdf&embedded=true`}
                            width="100%"
                            height="100%"
                            title="Document Preview"
                            style={{ 
                              border: 'none',
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              zIndex: 1 
                            }}
                          />

                          {/* Signature overlay */}
                          <div 
                            style={{
                              position: 'absolute',
                              left: `${signaturePosition.x}%`,
                              top: `${signaturePosition.y}%`,
                              transform: `translate(-50%, -50%) scale(${signatureScale/100}) rotate(${signatureRotation}deg)`,
                              fontSize: '36px',
                              transition: 'all 0.3s ease',
                              zIndex: 2,
                              pointerEvents: 'none'
                            }}
                          >
                            {userSignatures.find(s => s.id === selectedSignature)?.preview}
                          </div>

                          {/* Click handler overlay */}
                          <div 
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: 0,
                              zIndex: 3,
                              cursor: 'crosshair'
                            }}
                            onClick={(e) => {
                              const rect = e.currentTarget.getBoundingClientRect();
                              const x = ((e.clientX - rect.left) / rect.width) * 100;
                              const y = ((e.clientY - rect.top) / rect.height) * 100;
                              setSignaturePosition({ x, y });
                              console.log('Signature position updated:', { x, y });
                            }}
                          />
                        </div>
                      </div>
                    ) : (
                      <Message type="info">Please select a signature from the list</Message>
                    )}
                  </Panel>
                </Col>
              </Row>
            </Grid>

            <ButtonToolbar style={{ marginTop: '12px', justifyContent: 'flex-end', flexShrink: 0 }}>
              <Button 
                appearance="primary" 
                disabled={!selectedSignature || selectedStamps.length===0}
                onClick={() => {
                  toastMessage("success", "Notarization completed successfully");
                }}
              >
                Apply Signature
              </Button>
            </ButtonToolbar>
          </Panel>
        )}
      </div>
    </div>
  );
};

export default SigningModal;