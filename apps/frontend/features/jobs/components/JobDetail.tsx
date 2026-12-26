"use client";

import { Button } from "@/common/components/ui/button";
import { Skeleton } from "@/common/components/ui/skeleton";
import { getColorFromText, hsl } from "@/common/constants/color";
import { useGetPublicCompany } from "@/features/company/hooks/useCompany";
import { BriefcaseBusiness, Clock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGetJobById } from "../hooks/useJobs";
import JobDetailDescription from "./JobDetailDescription";
import JobDetailSidebar from "./JobDetailSidebar";

export default function JobDetail({ id }: { id: string }) {
  const router = useRouter();
  const { data, isLoading, isError } = useGetJobById(id);
  const { data: company } = useGetPublicCompany(data?.slug ?? "");

  const clr = getColorFromText(`${data?.title}-${data?.id}`);
  const boxClr = {
    backgroundColor: hsl(clr, 0.08),
    borderColor: hsl(clr, 0.18),
    color: hsl(clr),
  };
  const neBoxClr = {
    backgroundColor: hsl(clr),
    borderColor: hsl(clr),
    color: clr.l > 60 ? "#000" : "#fff",
  };

  if (isLoading) {
    return (
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 p-4 pt-20 xl:h-[calc(100vh-1rem)] xl:grid-cols-12">
        <Skeleton className="h-96 rounded-2xl xl:col-span-8 xl:h-full" />
        <div className="flex flex-col gap-3 xl:col-span-4">
          <Skeleton className="h-40 rounded-2xl" />
          <Skeleton className="h-44 rounded-2xl" />
          <Skeleton className="flex-1 min-h-32 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!data || isError) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-lg flex-col items-center justify-center p-6 text-center">
        <div className="flex w-full flex-col items-center gap-4 rounded-2xl border bg-background p-8 shadow-sm">
          <div className="flex size-16 items-center justify-center rounded-2xl border border-warning/30 highlight-warning">
            <Clock className="size-8" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-foreground sm:text-2xl">
              Job No Longer Available
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              This job posting is currently unavailable. The recruiter may have closed it or filled the position.
            </p>
          </div>
          <div className="mt-2 flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Go Back
            </Button>
            <Button asChild className="gradient-background gap-2 text-white">
              <Link href="/jobs">
                <BriefcaseBusiness className="size-4" />
                Browse Open Jobs
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      style={{
        background: `linear-gradient(to bottom, ${hsl(clr, 0.05)} 0%, ${hsl(clr, 0.015)} 50%, transparent 100%)`,
      }}
      className="relative mt-16 p-3 sm:p-5 xl:h-[calc(100vh-4rem)] xl:overflow-hidden"
    >
      <div className="mx-auto grid h-full w-full max-w-7xl grid-cols-1 gap-4 xl:grid-cols-12">
        <JobDetailDescription job={data} company={company} clr={clr} boxClr={boxClr} />
        <JobDetailSidebar
          job={data}
          company={company}
          clr={clr}
          boxClr={boxClr}
          neBoxClr={neBoxClr}
        />
      </div>
    </section>
  );
}
