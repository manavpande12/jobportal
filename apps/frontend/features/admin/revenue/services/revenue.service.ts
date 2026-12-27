import { api } from "@/common/lib/api";
import { ApiResponse, PageResponse } from "@/common/types/api.types";
import { RevenueOverviewResponse, RevenueRange, TopPayerResponse } from "../types/revenue.types";

export const getRevenueOverview = async (range: RevenueRange, year?: number) => {
  const res = await api.get<ApiResponse<RevenueOverviewResponse>>("/admins/revenue/overview", {
    params: { range, year },
  });
  return res.data;
};

export const getTopPayers = async (page: number, size: number) => {
  const res = await api.get<ApiResponse<PageResponse<TopPayerResponse>>>("/admins/revenue/top-payers", {
    params: { page, size },
  });
  return res.data;
};
