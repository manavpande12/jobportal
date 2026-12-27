import { api } from "@/common/lib/api";
import { ApiResponse } from "@/common/types/api.types";
import { FeatureDefinitionResponse } from "../types/feature.types";

export const getAvailableFeatures = async () => {
  const res = await api.get<ApiResponse<FeatureDefinitionResponse[]>>("/features");
  return res.data;
};
