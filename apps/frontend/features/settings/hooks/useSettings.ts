import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  changePassword,
  deleteOwnAccount,
  getActiveSessions,
  revokeOtherSessions,
  revokeSession,
} from "../services/settings.service";

export const useGetActiveSessions = () => {
  return useQuery({
    queryKey: ["active-sessions"],
    queryFn: getActiveSessions,
    staleTime: 1000 * 30,
  });
};

export const useRevokeSession = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: revokeSession,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["active-sessions"] });
    },
  });
};

export const useRevokeOtherSessions = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: revokeOtherSessions,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["active-sessions"] });
    },
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: changePassword,
  });
};

export const useDeleteOwnAccount = () => {
  return useMutation({
    mutationFn: deleteOwnAccount,
  });
};
