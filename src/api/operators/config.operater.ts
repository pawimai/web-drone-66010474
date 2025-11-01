import type { AxiosError } from "axios";
import { useQuery } from "@tanstack/react-query";
import { type TConfigQueryParams, type TConfigResponse } from "@/types/config.type";
import { getConfig } from "../adapters/config.adapter";
import { TQueryOptions } from "@/types/generic";

export const useGetConfig = (
  queryParams: TConfigQueryParams,
  options?: TQueryOptions<TConfigResponse, AxiosError>,
) =>
  useQuery({
    queryKey: ["getConfig", queryParams],
    queryFn: () => getConfig(queryParams),
    ...options,
  });

