import { api } from "@/common/lib/api";
import { ApiResponse, PageResponse } from "@/common/types/api.types";
import { RevenueCurrency, RevenueOverviewResponse, RevenueRange, TopPayerResponse } from "../types/revenue.types";

export const getRevenueOverview = async (range: RevenueRange, year: number, currency: RevenueCurrency) => {
  const res = await api.get<ApiResponse<RevenueOverviewResponse>>("/admins/revenue/overview", {
    params: { range, year, currency },
  });
  return res.data;
};

export const getTopPayers = async (page: number, size: number, currency: RevenueCurrency) => {
  const res = await api.get<ApiResponse<PageResponse<TopPayerResponse>>>("/admins/revenue/top-payers", {
    params: { page, size, currency },
  });
  return res.data;
};
