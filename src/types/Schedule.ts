export type ScheduleType = {
  _id?: string;
  appointmentDate: string;
  time?: string;
  center: string;
  contact?: string;
  country?: string;
  province?: string;
  district?: string;
  cell?: string;
  village?: string;
  sector?: string;
  slots?: any[];
  appointment_number?: string;
  phoneNumber?: string;
  email?: string;
};

export type GETParameters = {
  offset?: number;
  limit?: number;
  id?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
  appointmentNo?: string;
  requestNo?: string;
  center?: string;
  status?: string;
};

export type BookSchedule = {
  _id?: string;
  date?: string;
  appointmentDate?: string;
  timeSlotId?: string;
  centerId?: any;
  requestId?: string;
  scheduleId?: string;
  postedBy?: string;
  status?: string;
  appointmentNo?: string;
  request?: any;
  phoneNumber?: string;
  email?: string;
};

export type GETTimeSlotsParameters = {
  center?: string[];
  offset: number;
  limit: number;
  search?: string;
  province?: string;
};

export type TimeSlotType = {
  center: any;
  name: string;
  _id?: string;
  time?: string;
};

export type AppointmentType = {
  centerId?: any;
  requestId?: string;
  _id?: string;
  timeSlotId?: string;
  postedBy: string;
  status?: string;
};
