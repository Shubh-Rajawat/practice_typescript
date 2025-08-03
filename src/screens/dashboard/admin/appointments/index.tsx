import { useEffect } from "react";
import AppointmentCalendar from "@/components/calendar/AppointmentCalendar";
import { useFetchNotaryAppointments } from "@/hooks/useAppointments";
import moment from "moment";
import { getStorage } from "@/utils/storage";

// Add a style object for the theme color
const THEME_COLOR = "#0D47A1";

interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  center?: string;
  type: "in-person" | "remote";
  status: "pending" | "confirmed" | "cancelled" | "completed" | "scheduled";
  url: string;
}

interface DataFormat {
  id: number;
  appointmentId: string;
  dossierId: string;
  notaryId: string;
  serviceId: string;
  status: string;
  modality: string;
  workflowId: string;
  createdAt: string;
  updatedAt: string;
  timeSlot: {
    id: number;
    timeSlotId: string;
    notaryId: string;
    startTime: string;
    endTime: string;
    status: string;
    modality: string;
    createdAt: string;
    updatedAt: string;
    serviceTypes: {
      id: number;
      serviceType: string;
    }[];
  };
}

function Appointment() {
  const { appointments, getAppointmentsData } = useFetchNotaryAppointments();

  useEffect(() => {
    const getUserInfo = async () => {
      const user = await getStorage();
      getAppointmentsData(user?.user?.userId);
    };

    getUserInfo();
  }, []);

  const convertDataToCalendarFormat = (data: DataFormat[]) => {
    return data.map((item) => {
      const start = moment(item.timeSlot.startTime).toDate();
      const end = moment(item.timeSlot.endTime).toDate();

      const titleService = item.timeSlot.serviceTypes
        .map((s) => s.serviceType)
        .join(", ");

      const title = `(${item.modality}) ${
        titleService.charAt(0).toUpperCase() + titleService.slice(1)
      }`;
      const id = item.id.toString();
      const url = `/dashboard/appointment/${item.appointmentId}`;

      return {
        title,
        start,
        end,
        url,
        id,
        dossierId: item.dossierId,
        type: item.modality as 'in-person' | 'remote',
        status: item.status as 'pending' | 'confirmed' | 'cancelled' | 'completed'
      };
    });
  };

  const calendarEvents: CalendarEvent[] = Array.isArray(appointments)
    ? convertDataToCalendarFormat(appointments)
    : [];

  return (
    <div className="row">
      <AppointmentCalendar events={calendarEvents} />
    </div>
  );
}

export default Appointment;
