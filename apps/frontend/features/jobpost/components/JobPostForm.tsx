"use client";

import RichTextEditor from "@/common/components/editor/RichTextEditor";
import FormCharacterCounter from "@/common/components/form/form-character-counter";
import ButtonSpinner from "@/common/components/loading/ButtonSpinner";
import SkillBadgeList from "@/common/components/skill/SkillBadgeList";
import SkillSelector from "@/common/components/skill/SkillSelector";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Input } from "@/common/components/ui/input";
import { Label } from "@/common/components/ui/label";
import { Separator } from "@/common/components/ui/separator";
import { useGetSkills } from "@/common/hooks/useSkills";
import { sanitizeHtml } from "@/common/lib/sanitize-html";
import { getPlainText } from "@/common/utils/html";
import { buildPatchPayload } from "@/common/utils/patch-util";
import { showApiError } from "@/common/utils/show-api-error";
import { zodResolver } from "@hookform/resolvers/zod";
import { BriefcaseBusiness, FileText, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { JobPostDescriptionSample } from "../constants/job-post-desc-sample";
import { useCreateJobPost, useGetJobPostById, useUpdateJobPostById } from "../hooks/useJobPost";
import {
  JOBPOST_LIMITS,
  UpdateJobPostFormData,
  updateJobPostSchema,
} from "../schemas/jobpost-schema";

type JobPostFormProps = {
  isCreate?: boolean;
  postId?: string;
};

export default function JobPostForm({ isCreate, postId }: JobPostFormProps) {
  const router = useRouter();
  const { data: jobPostData, isLoading } = useGetJobPostById(isCreate ? undefined : postId);
  const { data: skillsData, isPending: isSkillPending } = useGetSkills();
  const { mutateAsync: updateMutateAsync, isPending: updateIsPending } = useUpdateJobPostById();
  const { mutateAsync: createMutateAsync, isPending: createIsPending } = useCreateJobPost();

  const {
    handleSubmit,
    register,
    reset,
    control,
    setValue,
    formState: { isDirty, dirtyFields, errors },
  } = useForm<UpdateJobPostFormData>({
    resolver: zodResolver(updateJobPostSchema),
    defaultValues: {
      title: "",
      description: isCreate ? JobPostDescriptionSample : "",
      skillIds: [],
    },
  });

  const loading = isLoading || updateIsPending || createIsPending || isSkillPending;
  const title = useWatch({ control, name: "title" });
  const description = useWatch({ control, name: "description" });
  const selectedSkillIds = useWatch({ control, name: "skillIds" }) ?? [];
  const selectedSkills = skillsData?.filter((skill) => selectedSkillIds.includes(skill.id));

  useEffect(() => {
    if (jobPostData && !isCreate) {
      reset({
        title: jobPostData.title,
        description: jobPostData.description,
        skillIds: jobPostData.skills.map((s) => s.id),
      });
    }
  }, [jobPostData, isCreate, reset]);

  const onSubmit = async (data: UpdateJobPostFormData) => {
    try {
      if (isCreate) {
        const payload: UpdateJobPostFormData = {
          ...data,
          description: sanitizeHtml(data.description),
        };
        const res = await createMutateAsync(payload);
        toast.success(res.message ?? "Job post created as draft.");
        reset();
        router.push("/recruiter/job-posts");
      } else {
        const payload = buildPatchPayload(data, dirtyFields, {
          description: sanitizeHtml,
        });
        const res = await updateMutateAsync({ id: postId, data: payload });
        toast.success(res.message ?? "Job post updated successfully.");
        reset(data);
      }
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit, (formErrors) => {
        Object.values(formErrors).forEach((error) => {
          if (error?.message) toast.error(error.message);
        });
      })}
      className="flex flex-1 flex-col gap-4"
    >
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background px-4 py-3.5 shadow-sm sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl highlight-brand">
            <BriefcaseBusiness className="size-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight text-foreground sm:text-xl">
              {isCreate ? "Create New Job Post" : "Edit Job Post"}
            </h1>
            <p className="text-xs text-muted-foreground">
              {isCreate
                ? "New posts start as a draft and can be published anytime."
                : "Update the role title, skills, or description."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isDirty && (
            <Badge
              variant="outline"
              className="hidden sm:inline-flex highlight-warning border text-[10px] font-semibold"
            >
              Unsaved changes
            </Badge>
          )}
          <Button
            disabled={loading}
            onClick={() => (isDirty ? reset() : router.back())}
            type="button"
            variant="outline"
            className="h-9 px-4 text-xs sm:h-10 sm:text-sm"
          >
            {isDirty ? "Reset" : "Cancel"}
          </Button>
          <Button
            disabled={loading || !isDirty}
            type="submit"
            className="h-9 gradient-background px-5 text-xs font-semibold text-white shadow-sm hover:opacity-95 hover:text-white sm:h-10 sm:min-w-32 sm:text-sm"
          >
            {loading ? (
              <ButtonSpinner className="text-white" />
            ) : isCreate ? (
              "Create"
            ) : (
              "Save"
            )}
          </Button>
        </div>
      </div>

      {/* 2-Side Split Layout: Left (Title + Skills), Right (Big Description) */}
      <div className="grid flex-1 grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Left Side */}
        <div className="flex flex-col gap-4 xl:col-span-4">
          {/* Job Title Card */}
          <div className="flex flex-col gap-3 rounded-xl border bg-background p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="job-title" className="inline-flex items-center gap-1.5 text-sm font-bold">
                <BriefcaseBusiness className="size-4 text-primary" />
                Job Title
              </Label>
              <FormCharacterCounter max={JOBPOST_LIMITS.TITLE.MAX} value={title} />
            </div>
            <Input
              id="job-title"
              type="text"
              disabled={loading}
              placeholder="e.g., Senior Frontend Engineer"
              {...register("title")}
              className="h-11 text-sm"
            />
            {errors.title?.message && (
              <p className="text-xs font-medium text-destructive">{errors.title.message}</p>
            )}
          </div>

          {/* Skills Card below Title */}
          <div className="flex flex-1 flex-col gap-3 rounded-xl border bg-background p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <Label className="inline-flex items-center gap-1.5 text-sm font-bold">
                <Sparkles className="size-4 text-primary" />
                Required Skills
              </Label>
              <FormCharacterCounter
                value={selectedSkillIds.length}
                max={JOBPOST_LIMITS.SKILLS.MAX}
              />
            </div>

            <SkillSelector
              value={selectedSkillIds}
              max={JOBPOST_LIMITS.SKILLS.MAX}
              skillsData={skillsData}
              isPending={isSkillPending}
              disabled={loading}
              onChange={(skills) =>
                setValue("skillIds", skills, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
            />

            <Separator />

            <div className="flex-1 overflow-y-auto rounded-xl border bg-card/40 p-3 scrollbar-none">
              <SkillBadgeList
                skills={selectedSkills}
                size="lg"
                emptyMessage="No skills selected yet. Search above to add required skills."
              />
            </div>

            {errors.skillIds?.message && (
              <p className="text-xs font-medium text-destructive">{errors.skillIds.message}</p>
            )}
          </div>
        </div>

        {/* Right Side: Big Job Description Card */}
        <div className="flex min-w-0 flex-col gap-3 rounded-xl border bg-background p-4 shadow-sm sm:p-5 xl:col-span-8">
          <div className="flex items-center justify-between gap-2">
            <Label className="inline-flex items-center gap-1.5 text-sm font-bold">
              <FileText className="size-4 text-primary" />
              Job Description
            </Label>
            <FormCharacterCounter
              max={JOBPOST_LIMITS.DESCRIPTION.MAX}
              value={getPlainText(description ?? "")}
            />
          </div>

          <Separator />

          <div className="flex min-h-125 min-w-0 flex-1 flex-col">
            <RichTextEditor
              value={description}
              disabled={loading}
              placeholder="Describe the role, responsibilities, requirements, and expectations..."
              onChange={(value) =>
                setValue("description", value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
            />
          </div>

          {errors.description?.message && (
            <p className="text-xs font-medium text-destructive">{errors.description.message}</p>
          )}
        </div>
      </div>
    </form>
  );
}
