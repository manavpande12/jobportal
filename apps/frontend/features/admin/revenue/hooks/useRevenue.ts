import { useQuery } from "@tanstack/react-query";
import { getRevenueOverview, getTopPayers } from "../services/revenue.service";
import { RevenueCurrency, RevenueRange } from "../types/revenue.types";

export const useGetRevenueOverview = (range: RevenueRange, year: number, currency: RevenueCurrency) => {
  return useQuery({
    queryKey: ["admin-revenue", "overview", range, year, currency],
    queryFn: async () => {
      const res = await getRevenueOverview(range, year, currency);
      return res.data;
    },
    staleTime: 1000 * 60 * 2,
  });
};

export const useGetTopPayers = (page: number, size: number, currency: RevenueCurrency) => {
  return useQuery({
    queryKey: ["admin-revenue", "top-payers", page, size, currency],
    queryFn: async () => {
      const res = await getTopPayers(page, size, currency);
      return res.data;
    },
    staleTime: 1000 * 60 * 2,
  });
};
