import { useQuery } from "@tanstack/react-query";
import { getAvailableFeatures } from "../services/feature.service";

export const useGetAvailableFeatures = () => {
  return useQuery({
    queryKey: ["available-features"],
    queryFn: async () => {
      const res = await getAvailableFeatures();
      return res.data;
    },
    staleTime: 1000 * 60 * 10,
  });
};
