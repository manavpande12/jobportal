import { useQuery } from "@tanstack/react-query";
import { api } from "@/common/lib/api";
import { ApiResponse } from "@/common/types/api.types";

export type CurrencyInfo = {
  currency: "INR" | "USD";
  countryCode: string;
  symbol: "₹" | "$";
};

export const useDetectedCurrency = () => {
  return useQuery({
    queryKey: ["detected-currency"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<CurrencyInfo>>("/currency");
      return res.data.data;
    },
    staleTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
  });
};
