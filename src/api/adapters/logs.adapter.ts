import {
  TLogRequest,
  TLogsResponse,
  TLogsQueryParams,
} from "@/types/logs.type";
import axiosInstance from "../axios";
import { buildUrlParams } from "@/lib/utils";

export const getLogs = async (params: TLogsQueryParams) => {
  const { data } = await axiosInstance.get<TLogsResponse[]>(
    `/logs/${params.droneId}?${buildUrlParams(params)}`
  );
  return data;
};

export const createLog = async (payload: TLogRequest) => {
  const { data } = await axiosInstance.post<TLogsResponse>(`/logs`, payload);
  return data;
};
