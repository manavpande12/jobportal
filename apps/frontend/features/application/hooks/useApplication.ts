import {
  applyForJob,
  getApplicationsForJob,
  getJobSeekerApplications,
  getJobSeekerApplicationStatusCount,
  getRecruiterApplications,
  getRecruiterApplicationStatusCount,
  hasApplied,
  updateApplicationStatus,
} from "../services/application.service";
import {
  ApplicationPageRequest,
  JobSeekerApplicationRequest,
  RecruiterApplicationRequest,
  UpdateApplicationStatusRequest,
} from "../types/application.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useApplyForJob = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: applyForJob,
    onSuccess: (_, jobPostId) => {
      queryClient.invalidateQueries({ queryKey: ["jobseeker-applications"] });
      queryClient.invalidateQueries({ queryKey: ["has-applied", jobPostId] });
    },
  });
};

export const useGetJobSeekerApplications = (params: JobSeekerApplicationRequest) => {
  return useQuery({
    queryKey: ["jobseeker-applications", params],
    queryFn: () => getJobSeekerApplications(params),
    staleTime: 1000 * 60 * 5,
  });
};

export const useGetRecruiterApplications = (params: RecruiterApplicationRequest) => {
  return useQuery({
    queryKey: ["recruiter-applications", params],
    queryFn: () => getRecruiterApplications(params),
    staleTime: 1000 * 60 * 5,
  });
};

export const useGetApplicationsForJob = (jobPostId?: string, params?: ApplicationPageRequest) => {
  return useQuery({
    queryKey: ["job-applications", jobPostId, params],
    queryFn: () => getApplicationsForJob(jobPostId!, params!),
    enabled: !!jobPostId,
    staleTime: 1000 * 60 * 5,
  });
};

export const useUpdateApplicationStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateApplicationStatusRequest }) => updateApplicationStatus(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["recruiter-applications"],
      });
      queryClient.invalidateQueries({
        queryKey: ["jobseeker-applications"],
      });
      queryClient.invalidateQueries({
        queryKey: ["job-applications"],
      });
      queryClient.invalidateQueries({
        queryKey: ["recruiter-application-status-count"],
      });
      queryClient.invalidateQueries({
        queryKey: ["my-application-status-count"],
      });
    },
  });
};

export const useHasApplied = (jobPostId?: string) => {
  return useQuery({
    queryKey: ["has-applied", jobPostId],
    queryFn: () => hasApplied(jobPostId!),
    enabled: !!jobPostId,
    staleTime: 1000 * 60 * 5,
  });
};

export const useGetJobSeekerApplicationStatusCount = () => {
  return useQuery({
    queryKey: ["my-application-status-count"],
    queryFn: getJobSeekerApplicationStatusCount,
    staleTime: 1000 * 60 * 5,
  });
};

export const useGetRecruiterApplicationStatusCount = () => {
  return useQuery({
    queryKey: ["recruiter-application-status-count"],
    queryFn: getRecruiterApplicationStatusCount,
    staleTime: 1000 * 60 * 5,
  });
};
