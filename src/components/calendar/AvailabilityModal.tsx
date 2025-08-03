import React, { useState } from 'react';
import './AvailabilityModal.css';

const WEEKDAYS = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
];

interface TimeRange {
  start: string;
  end: string;
}

interface Holiday {
  date: string;
  label: string;
  recurrence: 'none' | 'weekly' | 'monthly' | 'yearly';
}

interface Availability {
  [weekday: string]: TimeRange[];
}

interface AvailabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  availability: Availability;
  holidays: Holiday[];
  onSave: (availability: Availability, holidays: Holiday[]) => void;
}

const AvailabilityModal: React.FC<AvailabilityModalProps> = ({ isOpen, onClose, availability, holidays, onSave }) => {
  const [localAvailability, setLocalAvailability] = useState<Availability>(availability);
  const [localHolidays, setLocalHolidays] = useState<Holiday[]>(holidays);
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [newRange, setNewRange] = useState<TimeRange>({ start: '', end: '' });
  const [newHoliday, setNewHoliday] = useState<Holiday>({ date: '', label: '', recurrence: 'none' });
  const [mode, setMode] = useState<'weekly' | 'date'>('weekly');
  const [specificDateRanges, setSpecificDateRanges] = useState<{date: string, start: string, end: string}[]>([]);
  const [newSpecific, setNewSpecific] = useState<{date: string, start: string, end: string}>({date: '', start: '', end: ''});

  if (!isOpen) return null;

  const handleAddRange = () => {
    if (!newRange.start || !newRange.end) return;
    setLocalAvailability(prev => ({
      ...prev,
      [selectedDay]: [...(prev[selectedDay] || []), { ...newRange }],
    }));
    setNewRange({ start: '', end: '' });
  };

  const handleRemoveRange = (day: string, idx: number) => {
    setLocalAvailability(prev => ({
      ...prev,
      [day]: prev[day].filter((_, i) => i !== idx),
    }));
  };

  const handleAddHoliday = () => {
    if (!newHoliday.date || !newHoliday.label) return;
    setLocalHolidays(prev => [...prev, { ...newHoliday }]);
    setNewHoliday({ date: '', label: '', recurrence: 'none' });
  };

  const handleRemoveHoliday = (idx: number) => {
    setLocalHolidays(prev => prev.filter((_, i) => i !== idx));
  };

  const handleAddSpecific = () => {
    if (!newSpecific.date || !newSpecific.start || !newSpecific.end) return;
    setSpecificDateRanges(prev => [...prev, { ...newSpecific }]);
    setNewSpecific({ date: '', start: '', end: '' });
  };

  const handleRemoveSpecific = (idx: number) => {
    setSpecificDateRanges(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    onSave({ ...localAvailability, specificDates: specificDateRanges }, localHolidays);
    onClose();
  };

  const modalStyle = {
    minWidth: 400,
    maxWidth: 520,
    width: '95%',
    padding: 24,
  };

  return (
    <div className="availability-modal-overlay" onClick={onClose}>
      <div className="availability-modal" onClick={e => e.stopPropagation()} style={modalStyle}>
        <div className="modal-header">
          <h3 className="modal-title">Set Availability</h3>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <button
              className={mode === 'weekly' ? 'weekday-btn active' : 'weekday-btn'}
              onClick={() => setMode('weekly')}
            >
              Weekly
            </button>
            <button
              className={mode === 'date' ? 'weekday-btn active' : 'weekday-btn'}
              onClick={() => setMode('date')}
            >
              Specific Date
            </button>
          </div>
          {mode === 'weekly' ? (
            <>
              <div className="weekday-picker">
                {WEEKDAYS.map(day => (
                  <button
                    key={day}
                    className={selectedDay === day ? 'weekday-btn active' : 'weekday-btn'}
                    onClick={() => setSelectedDay(day)}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
              <div className="time-range-list">
                {(localAvailability[selectedDay] || []).map((range, idx) => (
                  <div className="time-range-item" key={idx}>
                    <span>{range.start} - {range.end}</span>
                    <button className="remove-btn" onClick={() => handleRemoveRange(selectedDay, idx)}>&times;</button>
                  </div>
                ))}
              </div>
              <div className="add-range-row">
                <input
                  type="time"
                  value={newRange.start}
                  onChange={e => setNewRange(r => ({ ...r, start: e.target.value }))}
                />
                <span>to</span>
                <input
                  type="time"
                  value={newRange.end}
                  onChange={e => setNewRange(r => ({ ...r, end: e.target.value }))}
                />
                <button className="add-btn" onClick={handleAddRange}>Add</button>
              </div>
            </>
          ) : (
            <>
              <div className="time-range-list">
                {specificDateRanges.map((range, idx) => (
                  <div className="time-range-item" key={idx}>
                    <span>{range.date} | {range.start} - {range.end}</span>
                    <button className="remove-btn" onClick={() => handleRemoveSpecific(idx)}>&times;</button>
                  </div>
                ))}
              </div>
              <div className="add-range-row">
                <input
                  type="date"
                  value={newSpecific.date}
                  onChange={e => setNewSpecific(r => ({ ...r, date: e.target.value }))}
                />
                <input
                  type="time"
                  value={newSpecific.start}
                  onChange={e => setNewSpecific(r => ({ ...r, start: e.target.value }))}
                />
                <span>to</span>
                <input
                  type="time"
                  value={newSpecific.end}
                  onChange={e => setNewSpecific(r => ({ ...r, end: e.target.value }))}
                />
                <button className="add-btn" onClick={handleAddSpecific}>Add</button>
              </div>
            </>
          )}
          <div className="holiday-section">
            <h4 style={{ marginBottom: 8 }}>Holidays</h4>
            <div className="holiday-list">
              {localHolidays.map((h, idx) => (
                <div className="holiday-item" key={idx}>
                  <span>{h.label} ({h.date}) [{h.recurrence}]</span>
                  <button className="remove-btn" onClick={() => handleRemoveHoliday(idx)}>&times;</button>
                </div>
              ))}
            </div>
            <div className="add-holiday-row">
              <input
                type="date"
                value={newHoliday.date}
                onChange={e => setNewHoliday(h => ({ ...h, date: e.target.value }))}
              />
              <input
                type="text"
                placeholder="Holiday name"
                value={newHoliday.label}
                onChange={e => setNewHoliday(h => ({ ...h, label: e.target.value }))}
              />
              <select
                className="recurrence-select"
                value={newHoliday.recurrence}
                onChange={e => setNewHoliday(h => ({ ...h, recurrence: e.target.value as Holiday['recurrence'] }))}
              >
                <option value="none">One-time</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
              <button className="add-holiday-btn" onClick={handleAddHoliday}>Add</button>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="save-btn" onClick={handleSave}>Save</button>
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default AvailabilityModal; 