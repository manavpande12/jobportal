import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    approveCompanyRecruiter,
    createCompany,
    deleteCompany,
    getCompany,
    getCompanyRecruiters,
    getPublicCompanyBySlug,
    getPublicCompanyJobs,
    joinCompany,
    leaveCompany,
    removeCompanyRecruiter,
    searchCompanies,
    updateCompany,
} from "../services/company.service";

export const useUpdateCompany = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateCompany,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["company-me"] });
        },
    });
};

export const useCreateCompany = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createCompany,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["company-me"] });
            queryClient.invalidateQueries({ queryKey: ["recruiter-profile"] });
        },
    });
};

export const useGetCompany = (enabled = true) => {
    return useQuery({
        queryKey: ["company-me"],
        queryFn: async () => {
            const res = await getCompany();
            return res.data;
        },
        enabled,
    });
};

export const useSearchCompanies = (query: string) => {
    const trimmed = query.trim();
    return useQuery({
        queryKey: ["companies-search", trimmed],
        queryFn: async () => {
            const res = await searchCompanies(trimmed);
            return res.data;
        },
        enabled: trimmed.length >= 2,
    });
};

export const useJoinCompany = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: joinCompany,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["company-me"] });
            queryClient.invalidateQueries({ queryKey: ["recruiter-profile"] });
        },
    });
};

export const useGetCompanyRecruiters = (enabled = true) => {
    return useQuery({
        queryKey: ["company-recruiters"],
        queryFn: async () => {
            const res = await getCompanyRecruiters();
            return res.data;
        },
        enabled,
    });
};

export const useApproveCompanyRecruiter = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: approveCompanyRecruiter,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["company-recruiters"] });
        },
    });
};

export const useRemoveCompanyRecruiter = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: removeCompanyRecruiter,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["company-recruiters"] });
        },
    });
};

export const useDeleteCompany = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteCompany,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["company-me"] });
            queryClient.invalidateQueries({ queryKey: ["recruiter-profile"] });
            queryClient.invalidateQueries({ queryKey: ["company-recruiters"] });
        },
    });
};

export const useLeaveCompany = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: leaveCompany,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["company-me"] });
            queryClient.invalidateQueries({ queryKey: ["recruiter-profile"] });
        },
    });
};

export const useGetPublicCompany = (slug: string) => {
    return useQuery({
        queryKey: ["public-company", slug],
        queryFn: async () => {
            const res = await getPublicCompanyBySlug(slug);
            return res.data;
        },
        enabled: Boolean(slug),
    });
};

export const useGetPublicCompanyJobs = (slug: string) => {
    return useQuery({
        queryKey: ["public-company-jobs", slug],
        queryFn: async () => {
            const res = await getPublicCompanyJobs(slug);
            return res.data;
        },
        enabled: Boolean(slug),
    });
};
