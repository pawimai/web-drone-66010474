import axiosInstance from "../axios";
import { type TConfigQueryParams, type TConfigResponse } from "@/types/config.type";

export const getConfig = async ({ droneId }: TConfigQueryParams) => {
  const { data } = await axiosInstance.get<TConfigResponse>(`/configs/${droneId}`);
  return data;
};

