export type TimeSlotTypes = {
  value: string;
  label: string;
}[];

export type TimeSlotType = {
  label: string;
  value: string;
};

export type GETParameters = {
  offset: number;
  limit: number;
  timeSlotId?: string;
  notaryId?: string;
  status?: string;
  modality?: string;
  startDate?: string;
  endDate?: string;
};