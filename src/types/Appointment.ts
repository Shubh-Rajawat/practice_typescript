export type AppointmentTypes = {
  value: string;
  label: string;
}[];

export type AppointmentType = {
  label: string;
  value: string;
};

export type GETParameters = {
  offset: number;
  limit: number;
  id?: string;
  dossierId?: string;
  notaryId?: string;
  serviceId?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
};