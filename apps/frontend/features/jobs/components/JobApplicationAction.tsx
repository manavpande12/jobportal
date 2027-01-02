"use client";

import { Button } from "@/common/components/ui/button";
import { Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { useApplyForJob, useHasApplied } from "@/features/application/hooks/useApplication";
import { useGetJobSeekerProfile } from "@/features/jobseeker/hooks/useJobSeekerProfile";
import { isPushEnabledLocally, sendBrowserNotification } from "@/features/settings/utils/notifications";
import { toast } from "sonner";
import { showApiError } from "@/common/utils/show-api-error";

type Props = {
    jobPostId: string;
    isActive: boolean;
    style?: React.CSSProperties;
};

export default function JobApplicationAction({ jobPostId, isActive, style, }: Props) {
    const router = useRouter();
    const { mutateAsync, isPending } = useApplyForJob();
    const { data: hasApplied, isLoading } = useHasApplied(jobPostId);
    const { data: profile } = useGetJobSeekerProfile();

    const handleApply = async () => {
        if (profile) {
            const missingResume = !profile.resumeUrl?.trim();
            const missingSkills = !profile.skills?.length;

            if (missingResume || missingSkills) {
                const message =
                    missingResume && missingSkills
                        ? "Please upload your resume and add at least 3 skill before applying."
                        : missingResume
                            ? "Please upload your resume before applying for a job."
                            : "Please add at least 3 skill before applying for a job.";
                const actionLabel =
                    missingResume && missingSkills
                        ? "Complete Profile"
                        : missingResume
                            ? "Upload Resume"
                            : "Add Skills";

                toast.error(message, {
                    action: {
                        label: actionLabel,
                        onClick: () => router.push("/job-seeker"),
                    },
                });
                return;
            }
        }
        try {
            const res = await mutateAsync(jobPostId)
            toast.success(res.message ?? "Application submitted successfully.");
            if (isPushEnabledLocally()) {
                sendBrowserNotification("Application Submitted", "Your job application has been sent successfully!");
            }
        }
        catch (err: unknown) {
            showApiError(err);
        }
    };

    return (
        <Button
            style={style}
            className="w-full lg:min-w-65 lg:w-auto py-6! text-xl"
            disabled={!isActive || hasApplied || isPending || isLoading}
            onClick={handleApply}
        >
            {isPending
                ? "Applying..."
                : hasApplied
                    ? "Applied"
                    : !isActive
                        ? "Applications Closed"
                        : "Apply Now"}


            <Send className="size-6" />
        </Button>
    );
}