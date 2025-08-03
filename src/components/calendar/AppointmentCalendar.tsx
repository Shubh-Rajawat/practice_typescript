import React, {
  useState,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { Calendar, momentLocalizer, Views } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { LanguageContext } from "@/context/LanguageContext";
import Loading from "@/components/loader";
import "./AppointmentCalendar.css";
import AvailabilityModal from "./AvailabilityModal";
import { MoreVertical, Calendar as CalendarIcon, Clock, MapPin, User, FileText, ExternalLink } from "lucide-react";
import { fetchSingleAppointment } from "@/api/appointments";
import { useNavigate } from "react-router-dom";

const localizer = momentLocalizer(moment);

type BookingType = "in-person" | "remote";
interface AppointmentEvent {
  id: string;
  title: string;
  dossierId?: string;
  start: Date;
  end: Date;
  center?: string;
  type: BookingType;
  status: "pending" | "confirmed" | "cancelled" | "completed" | "scheduled";
  url: string;
}

interface AppointmentCalendarProps {
  events?: AppointmentEvent[];
  onEventClick?: (event: AppointmentEvent) => void;
  onSlotSelect?: (slotInfo: any) => void;
}
const ActionDropdown: React.FC<{
  appointmentId: string;
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
  onRequestAction: (id: string) => void;
}> = ({ appointmentId, onAccept, onReject, onRequestAction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAction = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  return (
    <div
      ref={dropdownRef}
      style={{ position: "relative", display: "inline-block" }}
    >
      <button
        style={{
          background: "transparent",
          border: "none",
          cursor: "pointer",
          padding: "4px 8px",
          borderRadius: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#6c757d",
          transition: "background 0.2s",
        }}
        onClick={() => setIsOpen(!isOpen)}
        onMouseOver={(e) => {
          e.currentTarget.style.background = "#f8f9fa";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.background = "transparent";
        }}
      >
        <MoreVertical size={16} />
      </button>

      {isOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            right: 0,
            background: "#fff",
            border: "1px solid #e9ecef",
            borderRadius: 6,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            zIndex: 1000,
            minWidth: 160,
            padding: "4px 0",
          }}
        >
          <button
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              padding: "8px 16px",
              textAlign: "left",
              cursor: "pointer",
              color: "#28a745",
              fontWeight: 500,
              transition: "background 0.2s",
            }}
            onClick={() => handleAction(() => onAccept(appointmentId))}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "#f8f9fa";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            ✓ Accept
          </button>
          <button
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              padding: "8px 16px",
              textAlign: "left",
              cursor: "pointer",
              color: "#dc3545",
              fontWeight: 500,
              transition: "background 0.2s",
            }}
            onClick={() => handleAction(() => onReject(appointmentId))}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "#f8f9fa";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            ✕ Reject
          </button>
          <button
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              padding: "8px 16px",
              textAlign: "left",
              cursor: "pointer",
              color: "#fb8500",
              fontWeight: 500,
              transition: "background 0.2s",
            }}
            onClick={() => handleAction(() => onRequestAction(appointmentId))}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "#f8f9fa";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            ⚠ Request for action
          </button>
        </div>
      )}
    </div>
  );
};

// Appointment Details Modal Component
const AppointmentDetailsModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  appointment: AppointmentEvent | null;
}> = ({ isOpen, onClose, appointment }) => {
  if (!appointment) return null;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const navigate = useNavigate();

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return '#0D47A1';
      case 'pending': return '#fb8500';
      case 'cancelled': return '#dc3545';
      case 'completed': return '#6c757d';
      case 'scheduled': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return '✓';
      case 'pending': return '⏳';
      case 'cancelled': return '✕';
      case 'completed': return '✅';
      case 'scheduled': return '📅';
      default: return '•';
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: isOpen ? 'flex' : 'none',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000,
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#fff',
          borderRadius: 16,
          maxWidth: 500,
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0D47A1 0%, #1c6e8c 100%)',
            color: '#fff',
            padding: '24px',
            borderRadius: '16px 16px 0 0',
            position: 'relative'
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              background: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              borderRadius: '50%',
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#fff',
              fontSize: 18,
              fontWeight: 'bold'
            }}
          >
            ×
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <CalendarIcon size={24} />
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>
              Appointment Details
            </h2>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                background: getStatusColor(appointment.status),
                color: '#fff',
                padding: '4px 12px',
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 4
              }}
            >
              {getStatusIcon(appointment.status)} {appointment.status.toUpperCase()}
            </span>
            {appointment.type === 'remote' ? (
              <span style={{ background: 'rgba(255, 255, 255, 0.2)', padding: '4px 12px', borderRadius: 20, fontSize: 12 }}>
                💻 Remote
              </span>
            ) : (
              <span style={{ background: 'rgba(255, 255, 255, 0.2)', padding: '4px 12px', borderRadius: 20, fontSize: 12 }}>
                🏢 In Person
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '24px' }}>
          {/* Title */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <FileText size={18} color="#0D47A1" />
              <h3 style={{ margin: 0, color: '#0D47A1', fontSize: 16, fontWeight: 600 }}>
                Service
              </h3>
            </div>
            <p style={{ margin: 0, fontSize: 18, fontWeight: 500, color: '#333' }}>
              {appointment.title}
            </p>
          </div>

          {/* Date and Time */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Clock size={18} color="#0D47A1" />
              <h3 style={{ margin: 0, color: '#0D47A1', fontSize: 16, fontWeight: 600 }}>
                Schedule
              </h3>
            </div>
            <div style={{ 
              background: '#f8f9fa', 
              padding: '16px', 
              borderRadius: 8,
              border: '1px solid #e9ecef'
            }}>
              <div style={{ marginBottom: 8,color: '#333' }}>
                <strong style={{ color: '#333' }}>Date:</strong> {formatDate(appointment.start)}
              </div>
              <div style={{color: '#333'}}>
                <strong style={{ color: '#333' }}>Time:</strong> {formatTime(appointment.start)} - {formatTime(appointment.end)}
              </div>
            </div>
          </div>

          {/* Center/Location */}
          {appointment.center && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <MapPin size={18} color="#0D47A1" />
                <h3 style={{ margin: 0, color: '#0D47A1', fontSize: 16, fontWeight: 600 }}>
                  Location
                </h3>
              </div>
              <p style={{ margin: 0, color: '#333' }}>
                {appointment.center}
              </p>
            </div>
          )}

          {/* Appointment ID */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <User size={18} color="#0D47A1" />
              <h3 style={{ margin: 0, color: '#0D47A1', fontSize: 16, fontWeight: 600 }}>
                Appointment ID
              </h3>
            </div>
            <p style={{ margin: 0, color: '#666', fontFamily: 'monospace' }}>
              {appointment.id}
            </p>
          </div>

          {/* Action Buttons */}
          <div style={{ 
            display: 'flex', 
            gap: 12, 
            paddingTop: 16, 
            borderTop: '1px solid #e9ecef',
            marginTop: 24 
          }}>
            {appointment.url && (
              <button
                style={{
                  background: '#0D47A1',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 8,
                  padding: '12px 20px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  transition: 'background 0.2s',
                  flex: 1
                }}
                onClick={() => navigate(`/dashboard/start-review/${appointment.dossierId}`)}
                onMouseOver={(e) => e.currentTarget.style.background = '#1c6e8c'}
                onMouseOut={(e) => e.currentTarget.style.background = '#0D47A1'}
              >
                <ExternalLink size={16} />
                View Details
              </button>
            )}
            <button
              style={{
                background: '#f8f9fa',
                color: '#6c757d',
                border: '1px solid #e9ecef',
                borderRadius: 8,
                padding: '12px 20px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
              onClick={onClose}
              onMouseOver={(e) => e.currentTarget.style.background = '#e9ecef'}
              onMouseOut={(e) => e.currentTarget.style.background = '#f8f9fa'}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AppointmentCalendar: React.FC<AppointmentCalendarProps> = ({
  events: propEvents,
  onEventClick,
  onSlotSelect,
}) => {
  const { translation } = useContext(LanguageContext);
  const [view, setView] = useState(Views.MONTH);
  const [date, setDate] = useState(new Date());
  const [events, setEvents] = useState<AppointmentEvent[]>([]);
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [availability, setAvailability] = useState({});
  const [holidays, setHolidays] = useState<
    {
      date: string;
      label: string;
      recurrence: "none" | "weekly" | "monthly" | "yearly";
    }[]
  >([]);
  const [customView, setCustomView] = useState<"calendar" | "list">("calendar");
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentEvent | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  
  const loadingCenters = false;

  useEffect(() => {
    // Use propEvents if provided, otherwise use sampleEvents for demo
    setEvents(propEvents || []);
  }, [propEvents]);

  const handleSelect = useCallback(
    ({ start, end }: any) => {
      if (onSlotSelect) {
        onSlotSelect({ start, end });
      } else {
        const title = window.prompt("Please enter appointment details:");
        if (title) {
          const newEvent: AppointmentEvent = {
            id: Date.now().toString(),
            title,
            start,
            end,
            status: "pending",
            type: "in-person",
            url: `/dashboard/appointment/${Date.now()}`,
          };
          setEvents((prev) => [...prev, newEvent]);
        }
      }
    },
    [onSlotSelect]
  );

  const handleSelectEvent = useCallback(
    async (event: AppointmentEvent) => {
      if (onEventClick) {
        onEventClick(event);
      } else {
        // const appointment = await fetchSingleAppointment(event.id);
        // console.log("appointment", appointment);
        setSelectedAppointment(event);
        setShowDetailsModal(true);
      }
    },
    [onEventClick]
  );

  const eventStyleGetter = (event: AppointmentEvent) => {
    let backgroundColor = event.type === "in-person" ? "#28a745" : "#0D47A1";
    let borderColor = backgroundColor;

    switch (event.status) {
      case "confirmed":
        backgroundColor = "#0D47A1";
        borderColor = "#0D47A1";
        break;
      case "cancelled":
        backgroundColor = "#dc3545";
        borderColor = "#dc3545";
        break;
      case "completed":
        backgroundColor = "#6c757d";
        borderColor = "#6c757d";
        break;
      default:
        backgroundColor = "#fb8500";
        borderColor = "#fb8500";
    }

    return {
      style: {
        backgroundColor,
        borderColor,
        borderRadius: "4px",
        opacity: 0.8,
        color: "white",
        border: "0px",
        display: "block",
        padding: "2px 5px",
      },
    };
  };

  const handleNavigate = (newDate: Date) => {
    setDate(newDate);
  };

  const handleViewChange = (newView: string) => {
    setView(newView);
  };

  const handleSaveAvailability = (newAvailability: any, newHolidays: any) => {
    setAvailability(newAvailability);
    setHolidays(newHolidays);
  };

  const handleAccept = (id: string) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, status: "confirmed" } : ev))
    );
  };

  const handleReject = (id: string) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, status: "cancelled" } : ev))
    );
  };

  const handleRequestAction = (id: string) => {
    // For now, we'll keep the status as pending but could add a new status like 'action-requested'
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === id ? { ...ev, status: "pending" as const } : ev
      )
    );
    // You could also show a toast or modal here to indicate the action was requested
    console.log(`Action requested for appointment ${id}`);
  };

  // Color constants
  const PRIMARY_BLUE = "#0D47A1";
  const PRIMARY_BLUE_DARK = "#1c6e8c";

  const isHoliday = (date: Date) => {
    return holidays.some((h) => {
      const d = new Date(h.date);
      return (
        d.getFullYear() === date.getFullYear() &&
        d.getMonth() === date.getMonth() &&
        d.getDate() === date.getDate()
      );
    });
  };

  const CustomEvent = ({ event }: { event: AppointmentEvent }) => {
    // Status color only
    let statusColor = "#0D47A1"; // default to theme blue for confirmed
    if (event.status === "pending") statusColor = "#fb8500";
    else if (event.status === "confirmed") statusColor = "#0D47A1";
    else if (event.status === "cancelled") statusColor = "#dc3545";
    else if (event.status === "completed") statusColor = "#6c757d";
    // The bar and the bottom strip are the same color
    return (
      <div
        style={{
          width: "100%",
          boxSizing: "border-box",
          borderRadius: 6,
          fontWeight: 600,
          color: "#fff",
          background: statusColor,
          position: "relative",
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis",
        }}
      >
        <span>
          {event.type === "in-person" ? "🏢 In Person" : "💻 Remote"} —{" "}
          {event.title}
        </span>
      </div>
    );
  };

  if (loadingCenters && !propEvents) {
    return <Loading isFullScreen />;
  }

  return (
    <div className="appointment-calendar-container">
      <div className="calendar-header">
        <h3
          style={{
            fontWeight:'300',
            color: 'black',
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          {translation.appointments || "My Appointments"}
        </h3>
        <div className="calendar-controls">
        <button
          onClick={() => setCustomView("calendar")}
          style={{
            fontWeight: customView === "calendar" ? "bold" : "normal",
            background: customView === "calendar" ? PRIMARY_BLUE : "#f3f4f6",
            color: customView === "calendar" ? "#fff" : "#333",
            border: "none",
            borderRadius: 6,
            padding: "8px 18px",
            cursor: "pointer",
            boxShadow:
              customView === "calendar"
                ? "0 1px 2px rgba(0,0,0,0.04)"
                : undefined,
            transition: "background 0.2s",
          }}
          onMouseOver={(e) => {
            if (customView !== "calendar")
              e.currentTarget.style.background = "#e6f0ff";
          }}
          onMouseOut={(e) => {
            if (customView !== "calendar")
              e.currentTarget.style.background = "#f3f4f6";
          }}
        >
          Calendar View
        </button>
        <button
          onClick={() => setCustomView("list")}
          style={{
            fontWeight: customView === "list" ? "bold" : "normal",
            background: customView === "list" ? PRIMARY_BLUE : "#f3f4f6",
            color: customView === "list" ? "#fff" : "#333",
            border: '1px solid #DDE2E7',
            borderRadius: 6,
            padding: "8px 18px",
            cursor: "pointer",
            boxShadow:
              customView === "list" ? "0 1px 2px rgba(0,0,0,0.04)" : undefined,
            transition: "background 0.2s",
          }}
          onMouseOver={(e) => {
            if (customView !== "list")
              e.currentTarget.style.background = "#e6f0ff";
          }}
          onMouseOut={(e) => {
            if (customView !== "list")
              e.currentTarget.style.background = "#f3f4f6";
          }}
        >
          Custom List View
        </button>
          <button
            className="save-btn"
            style={{
              marginRight: 12,
              background: PRIMARY_BLUE,
              color: "#fff",
              border: "none",
              borderRadius: 6,
              padding: "8px 18px",
              fontWeight: 600,
              boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
              transition: "background 0.2s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.background = PRIMARY_BLUE_DARK)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.background = PRIMARY_BLUE)
            }
            onClick={() => setShowAvailabilityModal(true)}
          >
            Set Availability
          </button>
        </div>
      </div>
      <AvailabilityModal
        isOpen={showAvailabilityModal}
        onClose={() => setShowAvailabilityModal(false)}
        availability={availability}
        holidays={holidays}
        onSave={handleSaveAvailability}
      />
      
      {customView === "calendar" ? (
        <div
          className="calendar-wrapper"
          style={{
            background: "#fff",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            style={{ height: 600, background: "#fff" }}
            view={view}
            onView={handleViewChange}
            date={date}
            onNavigate={handleNavigate}
            onSelectSlot={handleSelect}
            onSelectEvent={handleSelectEvent}
            selectable
            eventPropGetter={eventStyleGetter}
            popup={false}
            messages={{
              next: translation.next || "Next",
              previous: translation.previous || "Previous",
              today: translation.today || "Today",
              month: translation.month || "Month",
              week: translation.week || "Week",
              day: translation.day || "Day",
              agenda: translation.agenda || "Agenda",
              date: translation.date || "Date",
              time: translation.time || "Time",
              event: translation.event || "Event",
              noEventsInRange:
                translation.no_events_in_range || "No events in this range.",
            }}
            views={{
              month: true,
              week: true,
              day: true,
              agenda: true,
            }}
            defaultView={Views.MONTH}
            step={60}
            timeslots={1}
            components={{
              month: {
                header: (props: { label: string }) => (
                  <div
                    style={{
                      color: PRIMARY_BLUE,
                      fontWeight: 700,
                      background: "#fff",
                    }}
                  >
                    {props.label}
                  </div>
                ),
                dateCellWrapper: (props: {
                  value: Date;
                  children: React.ReactNode;
                }) => {
                  const date = props.value;
                  const isHol = isHoliday(date);
                  return (
                    <div
                      style={{
                        background: isHol ? "#e0e0e0" : "#fff",
                        height: "100%",
                      }}
                    >
                      {props.children}
                    </div>
                  );
                },
                event: CustomEvent,
              },
            }}
          />
        </div>
      ) : (
        <div
          style={{
            marginTop: 16,
            background: "#fff",
            borderRadius: 8,
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "#fff",
            }}
          >
            <thead>
              <tr style={{ background: "#e6f0ff" }}>
                <th
                  style={{
                    padding: 8,
                    border: "1px solid #eee",
                    color: PRIMARY_BLUE,
                    background: "#e6f0ff",
                  }}
                >
                  Date
                </th>
                <th
                  style={{
                    padding: 8,
                    border: "1px solid #eee",
                    color: PRIMARY_BLUE,
                    background: "#e6f0ff",
                  }}
                >
                  Time
                </th>
                {/* <th
                  style={{
                    padding: 8,
                    border: "1px solid #eee",
                    color: PRIMARY_BLUE,
                    background: "#e6f0ff",
                  }}
                >
                  Center
                </th> */}
                <th
                  style={{
                    padding: 8,
                    border: "1px solid #eee",
                    color: PRIMARY_BLUE,
                    background: "#e6f0ff",
                  }}
                >
                  Title
                </th>
                <th
                  style={{
                    padding: 8,
                    border: "1px solid #eee",
                    color: PRIMARY_BLUE,
                    background: "#e6f0ff",
                  }}
                >
                  Type
                </th>
                <th
                  style={{
                    padding: 8,
                    border: "1px solid #eee",
                    color: PRIMARY_BLUE,
                    background: "#e6f0ff",
                  }}
                >
                  Status
                </th>
                <th
                  style={{
                    padding: 8,
                    border: "1px solid #eee",
                    color: PRIMARY_BLUE,
                    background: "#e6f0ff",
                  }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {events.map((a) => (
                <tr key={a.id} style={{ background: "#fff", color: "#222" }}>
                  <td
                    style={{
                      padding: 8,
                      border: "1px solid #eee",
                      background: "#fff",
                      color: "#222",
                    }}
                  >
                    {a.start.toLocaleDateString()}
                  </td>
                  <td
                    style={{
                      padding: 8,
                      border: "1px solid #eee",
                      background: "#fff",
                      color: "#222",
                    }}
                  >
                    {a.start.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}{" "}
                    -{" "}
                    {a.end.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  {/* <td
                    style={{
                      padding: 8,
                      border: "1px solid #eee",
                      background: "#fff",
                      color: "#222",
                    }}
                  >
                    {a.center || ""}
                  </td> */}
                  <td
                    style={{
                      padding: 8,
                      border: "1px solid #eee",
                      background: "#fff",
                      color: "#222",
                    }}
                  >
                    {a.title}
                  </td>
                  <td
                    style={{
                      padding: 8,
                      border: "1px solid #eee",
                      background: "#fff",
                      color: "#222",
                    }}
                  >
                    {a.type === "in-person" ? (
                      <span style={{ color: PRIMARY_BLUE, fontWeight: 600 }}>
                        🏢 In Person
                      </span>
                    ) : (
                      <span style={{ color: PRIMARY_BLUE, fontWeight: 600 }}>
                        💻 Remote
                      </span>
                    )}
                  </td>
                  <td
                    style={{
                      padding: 8,
                      border: "1px solid #eee",
                      background: "#fff",
                      color: "#222",
                    }}
                  >
                    <span
                      style={{
                        background:
                          a.status === "confirmed"
                            ? PRIMARY_BLUE
                            : a.status === "pending"
                            ? "#fb8500"
                            : a.status === "cancelled"
                            ? "#dc3545"
                            : "#6c757d",
                        color: "#fff",
                        borderRadius: 12,
                        padding: "2px 10px",
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      {a.status.charAt(0).toUpperCase() + a.status.slice(1)}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: 8,
                      border: "1px solid #eee",
                      background: "#fff",
                      color: "#222",
                    }}
                  >
                    {a.status === "pending" && (
                      <ActionDropdown
                        appointmentId={a.id}
                        onAccept={handleAccept}
                        onReject={handleReject}
                        onRequestAction={handleRequestAction}
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="calendar-legend" style={{ marginTop: 24 }}>
        <div className="legend-item">
          <span
            className="legend-color pending"
            style={{ background: "#fb8500" }}
          ></span>
          <span style={{ color: PRIMARY_BLUE }}>Pending</span>
        </div>
        <div className="legend-item">
          <span
            className="legend-color confirmed"
            style={{ background: PRIMARY_BLUE }}
          ></span>
          <span style={{ color: PRIMARY_BLUE }}>Confirmed</span>
        </div>
        <div className="legend-item">
          <span
            className="legend-color cancelled"
            style={{ background: "#dc3545" }}
          ></span>
          <span style={{ color: PRIMARY_BLUE }}>Cancelled</span>
        </div>
        <div className="legend-item">
          <span
            className="legend-color completed"
            style={{ background: "#6c757d" }}
          ></span>
          <span style={{ color: PRIMARY_BLUE }}>Completed</span>
        </div>
      </div>
      
      {/* Appointment Details Modal */}
      <AppointmentDetailsModal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        appointment={selectedAppointment}
      />
    </div>
  );
};

export default AppointmentCalendar;
