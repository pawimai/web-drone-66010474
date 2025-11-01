import { UseMutationOptions, UseQueryOptions } from "@tanstack/react-query";

export type TMutateOptions<
  TData = unknown,
  TError = unknown,
  TVariables = unknown,
  TContext = unknown,
> = Omit<UseMutationOptions<TData, TError, TVariables, TContext>, "mutationFn">;

export type TQueryOptions<TData = unknown, TError = unknown> = Omit<
  UseQueryOptions<TData, TError, TData>,
  "queryKey" | "queryFn"
>;
