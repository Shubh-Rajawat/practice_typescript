import React, { useState, useContext, useEffect } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { useFetchCenters } from '@/hooks/useCenters';
import SelectDropdown from '@/components/select';
import Input from '@/components/input';
import Button from '@/components/button';
import './AppointmentModal.css';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment?: any;
  onSave: (appointmentData: any) => void;
  mode: 'create' | 'edit' | 'view';
}

const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  appointment,
  onSave,
  mode,
}) => {
  const { translation } = useContext(LanguageContext);
  const { centers, loadingCenters, fetchCentersData } = useFetchCenters('dropdown');
  
  const [formData, setFormData] = useState({
    title: appointment?.title || '',
    appointmentDate: appointment?.appointmentDate || '',
    timeSlot: appointment?.timeSlot || '',
    center: appointment?.center || '',
    phoneNumber: appointment?.phoneNumber || '',
    email: appointment?.email || '',
    notes: appointment?.notes || '',
    status: appointment?.status || 'pending',
  });

  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    if (isOpen) {
      fetchCentersData({
        offset: 0,
        limit: 50,
      });
    }
  }, [isOpen, fetchCentersData]);

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev: any) => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors: any = {};
    
    if (!formData.title.trim()) {
      newErrors.title = translation.title_required || 'Title is required';
    }
    
    if (!formData.appointmentDate) {
      newErrors.appointmentDate = translation.date_required || 'Date is required';
    }
    
    if (!formData.center) {
      newErrors.center = translation.center_required || 'Center is required';
    }
    
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = translation.phone_required || 'Phone number is required';
    }
    
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = translation.email_invalid || 'Invalid email format';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSave({
        ...formData,
        id: appointment?.id,
      });
      onClose();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return '#28a745';
      case 'cancelled':
        return '#dc3545';
      case 'completed':
        return '#6c757d';
      default:
        return '#fb8500';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="appointment-modal-overlay" onClick={onClose}>
      <div className="appointment-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">
            {mode === 'create' && (translation.create_appointment || 'Create Appointment')}
            {mode === 'edit' && (translation.edit_appointment || 'Edit Appointment')}
            {mode === 'view' && (translation.appointment_details || 'Appointment Details')}
          </h3>
          <button className="close-button" onClick={onClose}>
            <span>&times;</span>
          </button>
        </div>

        <div className="modal-body">
          {mode === 'view' ? (
            <div className="appointment-details">
              <div className="detail-row">
                <span className="detail-label">{translation.title || 'Title'}:</span>
                <span className="detail-value">{appointment?.title}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">{translation.appointment_number || 'Appointment No'}:</span>
                <span className="detail-value">{appointment?.appointmentNo}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">{translation.date || 'Date'}:</span>
                <span className="detail-value">
                  {new Date(appointment?.appointmentDate).toLocaleDateString()}
                </span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">{translation.center || 'Center'}:</span>
                <span className="detail-value">{appointment?.center?.name}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">{translation.phone_number || 'Phone'}:</span>
                <span className="detail-value">{appointment?.phoneNumber}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">{translation.email || 'Email'}:</span>
                <span className="detail-value">{appointment?.email}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">{translation.status || 'Status'}:</span>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(appointment?.status) }}
                >
                  {appointment?.status}
                </span>
              </div>
              
              {appointment?.notes && (
                <div className="detail-row">
                  <span className="detail-label">{translation.notes || 'Notes'}:</span>
                  <span className="detail-value">{appointment.notes}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="appointment-form">
              <div className="form-row">
                <Input
                  name="title"
                  label={translation.title || 'Title'}
                  placeholder={translation.appointment_title_placeholder || 'Enter appointment title'}
                  value={formData.title}
                  onChange={(value) => handleInputChange('title', value)}
                  error={errors.title}
                  required
                  testId="appointment-title"
                />
              </div>

              <div className="form-row">
                <Input
                  name="appointmentDate"
                  label={translation.appointment_date || 'Appointment Date'}
                  type="date"
                  value={formData.appointmentDate}
                  onChange={(value) => handleInputChange('appointmentDate', value)}
                  error={errors.appointmentDate}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  testId="appointment-date"
                />
              </div>

              <div className="form-row">
                <SelectDropdown
                  options={centers}
                  name="center"
                  label={translation.center || 'Center'}
                  value={formData.center}
                  onChange={(value) => handleInputChange('center', value)}
                  error={errors.center}
                  required
                  loading={loadingCenters}
                  testId="appointment-center"
                />
              </div>

              <div className="form-row">
                <Input
                  name="phoneNumber"
                  label={translation.phone_number || 'Phone Number'}
                  placeholder={translation.phone_number_placeholder || 'Enter phone number'}
                  value={formData.phoneNumber}
                  onChange={(value) => handleInputChange('phoneNumber', value)}
                  error={errors.phoneNumber}
                  required
                  testId="appointment-phone"
                />
              </div>

              <div className="form-row">
                <Input
                  name="email"
                  label={translation.email || 'Email'}
                  placeholder={translation.email_address_placeholder || 'Enter email address'}
                  value={formData.email}
                  onChange={(value) => handleInputChange('email', value)}
                  error={errors.email}
                  testId="appointment-email"
                />
              </div>

              {mode === 'edit' && (
                <div className="form-row">
                  <SelectDropdown
                    options={[
                      { value: 'pending', label: translation.pending || 'Pending' },
                      { value: 'confirmed', label: translation.confirmed || 'Confirmed' },
                      { value: 'cancelled', label: translation.cancelled || 'Cancelled' },
                      { value: 'completed', label: translation.completed || 'Completed' },
                    ]}
                    name="status"
                    label={translation.status || 'Status'}
                    value={formData.status}
                    onChange={(value) => handleInputChange('status', value)}
                    testId="appointment-status"
                  />
                </div>
              )}

              <div className="form-row">
                <Input
                  name="notes"
                  label={translation.notes || 'Notes'}
                  placeholder={translation.notes_placeholder || 'Enter any additional notes'}
                  value={formData.notes}
                  onChange={(value) => handleInputChange('notes', value)}
                  as="textarea"
                  rows={3}
                  testId="appointment-notes"
                />
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          {mode !== 'view' && (
            <>
              <Button
                text={translation.save || 'Save'}
                onClick={handleSubmit}
                loading={false}
                disabled={false}
                testId="save-appointment"
              />
            </>
          )}
          <Button
            text={translation.cancel || 'Cancel'}
            onClick={onClose}
            appearance="subtle"
            testId="cancel-appointment"
          />
        </div>
      </div>
    </div>
  );
};

export default AppointmentModal; 