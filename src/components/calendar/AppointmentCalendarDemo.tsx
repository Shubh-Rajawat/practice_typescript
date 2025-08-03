import React, { useState } from 'react';
import AppointmentCalendar from './AppointmentCalendar';
import AppointmentModal from './AppointmentModal';
import './AppointmentCalendar.css';

// Sample data for demonstration
const sampleAppointments = [
  {
    id: '1',
    title: 'AP001 - Kigali Center',
    start: new Date(2024, 11, 15, 9, 0),
    end: new Date(2024, 11, 15, 10, 0),
    center: 'Kigali Center',
    status: 'confirmed',
    phoneNumber: '+250 788 123 456',
    email: 'john.doe@example.com',
    appointmentNo: 'AP001',
  },
  {
    id: '2',
    title: 'AP002 - Butare Center',
    start: new Date(2024, 11, 16, 14, 0),
    end: new Date(2024, 11, 16, 15, 0),
    center: 'Butare Center',
    status: 'pending',
    phoneNumber: '+250 789 234 567',
    email: 'jane.smith@example.com',
    appointmentNo: 'AP002',
  },
  {
    id: '3',
    title: 'AP003 - Gisenyi Center',
    start: new Date(2024, 11, 17, 11, 0),
    end: new Date(2024, 11, 17, 12, 0),
    center: 'Gisenyi Center',
    status: 'cancelled',
    phoneNumber: '+250 787 345 678',
    email: 'mike.wilson@example.com',
    appointmentNo: 'AP003',
  },
  {
    id: '4',
    title: 'AP004 - Kigali Center',
    start: new Date(2024, 11, 18, 16, 0),
    end: new Date(2024, 11, 18, 17, 0),
    center: 'Kigali Center',
    status: 'completed',
    phoneNumber: '+250 786 456 789',
    email: 'sarah.jones@example.com',
    appointmentNo: 'AP004',
  },
];

const AppointmentCalendarDemo: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('view');

  const handleEventClick = (event: any) => {
    setSelectedAppointment(event);
    setModalMode('view');
    setIsModalOpen(true);
  };

  const handleSlotSelect = (slotInfo: any) => {
    setSelectedAppointment({
      start: slotInfo.start,
      end: slotInfo.end,
    });
    setModalMode('create');
    setIsModalOpen(true);
  };

  const handleSaveAppointment = (appointmentData: any) => {
    console.log('Saving appointment:', appointmentData);
    // Here you would typically save to your backend
    alert('Appointment saved successfully!');
  };

  return (
    <div className="appointment-demo-container">
      <div className="demo-header">
        <h1>Appointment Calendar - UI Preview</h1>
        <p>This is a demonstration of the improved appointment calendar interface using React Big Calendar</p>
      </div>

      <div className="demo-features">
        <div className="feature-card">
          <h3>🎨 Modern Design</h3>
          <p>Clean, modern interface with gradient headers and smooth animations</p>
        </div>
        <div className="feature-card">
          <h3>📱 Responsive</h3>
          <p>Fully responsive design that works on desktop, tablet, and mobile</p>
        </div>
        <div className="feature-card">
          <h3>🎯 Interactive</h3>
          <p>Click on events to view details, click on empty slots to create new appointments</p>
        </div>
        <div className="feature-card">
          <h3>🌈 Status Colors</h3>
          <p>Color-coded appointment statuses for easy visual identification</p>
        </div>
      </div>

      <div className="calendar-demo-section">
        <AppointmentCalendar 
          events={sampleAppointments}
          onEventClick={handleEventClick}
          onSlotSelect={handleSlotSelect}
        />
      </div>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        appointment={selectedAppointment}
        onSave={handleSaveAppointment}
        mode={modalMode}
      />

      <div className="demo-instructions">
        <h3>How to Use:</h3>
        <ul>
          <li>📅 <strong>Navigate:</strong> Use the toolbar to switch between month, week, day, and agenda views</li>
          <li>🔍 <strong>Filter:</strong> Use the center dropdown to filter appointments by location</li>
          <li>👆 <strong>View Details:</strong> Click on any colored appointment to see details</li>
          <li>➕ <strong>Create New:</strong> Click on an empty time slot to create a new appointment</li>
          <li>📱 <strong>Mobile:</strong> Try resizing your browser to see the responsive design</li>
        </ul>
      </div>
    </div>
  );
};

export default AppointmentCalendarDemo; 