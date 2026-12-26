import axios from "axios";
import { api } from "@/common/lib/api";
import { ApiResponse, PageResponse } from "@/common/types/api.types";
import { JobSearchRequest, JobsResponse } from "../types/jobs.types";

export const getJobById = async (id: string): Promise<ApiResponse<JobsResponse> | null> => {
  try {
    const res = await api.get<ApiResponse<JobsResponse>>(`/jobs/${id}`);
    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
};

export const searchJobs = async (params: JobSearchRequest) => {
  const res = await api.get<ApiResponse<PageResponse<JobsResponse>>>("/jobs", { params });
  return res.data.data;
};
