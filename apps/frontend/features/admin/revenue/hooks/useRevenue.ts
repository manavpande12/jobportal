import { useQuery } from "@tanstack/react-query";
import { getRevenueOverview, getTopPayers } from "../services/revenue.service";
import { RevenueRange } from "../types/revenue.types";

export const useGetRevenueOverview = (range: RevenueRange, year: number) => {
  return useQuery({
    queryKey: ["admin-revenue", "overview", range, year],
    queryFn: async () => {
      const res = await getRevenueOverview(range, year);
      return res.data;
    },
    staleTime: 1000 * 60 * 2,
  });
};

export const useGetTopPayers = (page: number, size: number) => {
  return useQuery({
    queryKey: ["admin-revenue", "top-payers", page, size],
    queryFn: async () => {
      const res = await getTopPayers(page, size);
      return res.data;
    },
    staleTime: 1000 * 60 * 2,
  });
};
