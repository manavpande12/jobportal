"use client";
import FormCharacterCounter from "@/common/components/form/form-character-counter";
import FormError from "@/common/components/form/form-error";
import ButtonSpinner from "@/common/components/loading/ButtonSpinner";
import { Button } from "@/common/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/common/components/ui/dialog";
import { Input } from "@/common/components/ui/input";
import { Label } from "@/common/components/ui/label";
import { showApiError } from "@/common/utils/show-api-error";
import { useCreateCompany, useUpdateCompany } from "@/features/company/hooks/useCompany";
import {
  COMPANY_LIMITS,
  UpdateCompanyFormData,
  updateCompanySchema,
} from "@/features/company/schemas/company.schema";
import { CompanyResponse } from "@/features/company/types/company";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building, Calendar, Factory, Globe, Hash, Pen, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import CompanySearchPopover from "./CompanySearchPopover";

type CreateEditCompanyProps = {
  data?: CompanyResponse;
  isCreate: boolean;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function CreateEditCompany({ isCreate, open, setOpen, data }: CreateEditCompanyProps) {
  const { mutateAsync: updateMutateAsync, isPending: updateIsPending } = useUpdateCompany();
  const { mutateAsync: createMutateAsync, isPending: createIsPending } = useCreateCompany();
  const [searchOpen, setSearchOpen] = useState(false);

  const {
    handleSubmit,
    register,
    reset,
    control,
    formState: { errors, isDirty, dirtyFields },
  } = useForm<UpdateCompanyFormData>({
    resolver: zodResolver(updateCompanySchema),
  });

  const name = useWatch({ control, name: "name" });
  const headline = useWatch({ control, name: "headline" });
  const industry = useWatch({ control, name: "industry" });
  const loading = updateIsPending || createIsPending;

  const nameField = register("name");

  useEffect(() => {
    if (data && !isCreate) {
      reset({
        name: data.name,
        headline: data.headline,
        domain: data.domain,
        companySize: data.companySize,
        foundedYear: data.foundedYear,
        industry: data.industry,
      });
    }
  }, [data, isCreate, reset]);

  const onSubmit = async (formData: UpdateCompanyFormData) => {
    try {
      if (isCreate) {
        const res = await createMutateAsync(formData);
        toast.success(res.message ?? "Company Created Successfully.");
      } else {
        const payload: Partial<UpdateCompanyFormData> = {};
        if (dirtyFields.name) payload.name = formData.name;
        if (dirtyFields.headline) payload.headline = formData.headline;
        if (dirtyFields.domain) payload.domain = formData.domain;
        if (dirtyFields.industry) payload.industry = formData.industry;
        if (dirtyFields.foundedYear) payload.foundedYear = formData.foundedYear;
        if (dirtyFields.companySize) payload.companySize = formData.companySize;
        const res = await updateMutateAsync(payload);
        toast.success(res.message ?? "Company Updated Successfully.");
      }
      setSearchOpen(false);
      reset();
      setOpen(false);
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  const nameInput = (
    <div className="relative">
      <Building className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="text"
        disabled={loading}
        placeholder="Microsoft"
        {...nameField}
        onFocus={() => {
          if (isCreate && (name ?? "").trim().length >= 2) {
            setSearchOpen(true);
          }
        }}
        onChange={(e) => {
          nameField.onChange(e);
          if (isCreate) {
            setSearchOpen(e.target.value.trim().length >= 2);
          }
        }}
        className="h-12 pl-10"
      />
    </div>
  );

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) setSearchOpen(false);
        setOpen(nextOpen);
      }}
    >
      <DialogContent className="bg-background p-0 shadow-2xl sm:max-w-2xl" showCloseButton={false}>
        <div className="relative overflow-hidden bg-linear-to-br from-primary/10 via-primary/5 to-background px-6 py-6">
          <div className="absolute right-0 top-0 opacity-10">
            <Sparkles className="h-28 w-28" />
          </div>
          <DialogHeader className="relative z-10 space-y-2">
            <DialogTitle className="text-2xl font-bold tracking-tight">
              {isCreate ? "Join or Create Company" : "Edit Company Profile"}
            </DialogTitle>
            <DialogDescription className="max-w-lg text-sm leading-relaxed text-muted-foreground">
              {isCreate
                ? "Type your company name — if it already exists you can join it right away, or finish the form to create a new one."
                : "Update your company information to help candidates understand your brand, culture, and organization."}
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 px-6 py-6 overflow-y-auto max-h-[65vh] scrollbar-none">
          <div className="space-y-2">
            <Label>Company Name</Label>
            {isCreate ? (
              <CompanySearchPopover
                query={name ?? ""}
                open={searchOpen}
                onOpenChange={setSearchOpen}
                disabled={loading}
                onJoined={() => {
                  reset();
                  setOpen(false);
                }}
              >
                {nameInput}
              </CompanySearchPopover>
            ) : (
              nameInput
            )}
            <FormCharacterCounter max={COMPANY_LIMITS.NAME.MAX} value={name} />
            <FormError message={errors.name?.message} />
          </div>

          <div className="space-y-2">
            <Label>Company Headline</Label>
            <div className="relative">
              <Pen className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                disabled={loading}
                placeholder="Short branding statement for your company"
                {...register("headline")}
                className="h-12 pl-10"
              />
            </div>
            <FormCharacterCounter max={COMPANY_LIMITS.HEADLINE.MAX} value={headline} />
            <FormError message={errors.headline?.message} />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Industry</Label>
              <div className="relative">
                <Factory className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  disabled={loading}
                  placeholder="Information Technology"
                  {...register("industry")}
                  className="h-12 pl-10"
                />
              </div>
              <FormCharacterCounter max={COMPANY_LIMITS.INDUSTRY.MAX} value={industry} />
              <FormError message={errors.industry?.message} />
            </div>

            <div className="space-y-2">
              <Label>Company Website</Label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  disabled={loading}
                  placeholder="https://company.com"
                  {...register("domain")}
                  className="h-12 pl-10"
                />
              </div>
              <FormError message={errors.domain?.message} />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Company Size</Label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="number"
                  disabled={loading}
                  placeholder="500"
                  {...register("companySize", { valueAsNumber: true })}
                  className="h-12 pl-10"
                />
              </div>
              <FormError message={errors.companySize?.message} />
            </div>
            <div className="space-y-2">
              <Label>Founded Year</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="number"
                  disabled={loading}
                  placeholder="1998"
                  {...register("foundedYear", { valueAsNumber: true })}
                  className="h-12 pl-10"
                />
              </div>
              <FormError message={errors.foundedYear?.message} />
            </div>
          </div>

          <DialogFooter className="gap-3 pt-4">
            <DialogClose asChild>
              <Button
                disabled={loading}
                onClick={() => {
                  setSearchOpen(false);
                  reset();
                }}
                type="button"
                variant="outline"
                className="h-11 px-6"
              >
                Cancel
              </Button>
            </DialogClose>

            <Button disabled={loading || !isDirty} type="submit" className="gradient-background h-11 md:w-44 font-semibold shadow-sm">
              {loading ? <ButtonSpinner className="text-white" /> : isCreate ? "Create Company" : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
