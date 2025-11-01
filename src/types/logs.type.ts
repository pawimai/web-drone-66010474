export type TLogsResponse = {
  drone_id: number;
  drone_name: string;
  country: string;
  celsius: number;
  created: string;
};

export type TLogsQueryParams = {
  droneId: number;
  page?: number;
  perPage?: number;
};

export type TLogRequest = {
  drone_id: number;
  drone_name: string;
  country: string;
  celsius: number;
};