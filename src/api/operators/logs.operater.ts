import type { AxiosError } from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type TLogsQueryParams, type TLogsResponse, type TLogRequest } from "@/types/logs.type";
import { getLogs, createLog } from "../adapters/logs.adapter";
import { TMutateOptions, TQueryOptions } from "@/types/generic";

export const useGetLogs = (
  queryParams: TLogsQueryParams,
  options?: TQueryOptions<TLogsResponse[], AxiosError>,
) =>
  useQuery({
    queryKey: ["getLogs", queryParams],
    queryFn: () => getLogs(queryParams),
    ...options,
  });

export const useCreateLog = (
  options?: TMutateOptions<TLogsResponse, AxiosError, TLogRequest>,
) =>
  useMutation({
    mutationFn: createLog,
    ...options,
  });
