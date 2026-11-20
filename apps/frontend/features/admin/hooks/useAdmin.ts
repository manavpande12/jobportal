import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { UserDeletionRequest, UserFilterRequest, UserPageRequest } from "../types/admin.types";
import { getAllUsers, getUserStats, updateUserDeletionStatus } from "../services/admin.service";

export const useGetAllUsers = (filter?: UserFilterRequest, pagination?: UserPageRequest) => {
  return useQuery({
    queryKey: ["users", filter, pagination],
    queryFn: async () => {
      const res = await getAllUsers(filter, pagination);
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });
};
export const useGetUserStats = () => {
  return useQuery({
    queryKey: ["user-stats"],
    queryFn: async () => {
      const res = await getUserStats();
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });
};

export const useUserDeletionStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UserDeletionRequest }) => updateUserDeletionStatus(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["user-stats"] });
    },
  });
};
