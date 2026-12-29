import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import {
  Briefcase,
  Globe,
  LocationEditIcon,
  LucideChartNoAxesCombined,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { buildPageMetadata } from "@/common/lib/seo";
import { RoleType } from "@/common/types/role.types";
import RegisterPage from "@/features/auth/components/register/RegisterPage";

type RegisterPageProps = {
  searchParams: Promise<{ role?: string }>;
};

const ROLE_CONTENT = {
  [RoleType.JOB_SEEKER]: {
    titlePrefix: "Join the Future of",
    titleHighlight: "Work Opportunities",
    subtitle: "Discover Your Dream Career",
    aspects: [
      { icon: LucideChartNoAxesCombined, label: "Top Companies" },
      { icon: LocationEditIcon, label: "Fast & Secure" },
      { icon: Globe, label: "Global Jobs" },
    ],
  },
  [RoleType.RECRUITER]: {
    titlePrefix: "Hire Top Talent",
    titleHighlight: "Without the Noise",
    subtitle: "Build Your Dream Team Faster",
    aspects: [
      { icon: ShieldCheck, label: "Verified Candidates" },
      { icon: SlidersHorizontal, label: "Skill Match Filters" },
      { icon: Briefcase, label: "Fast Hiring" },
    ],
  },
};

function resolveRegisterRole(role?: string | null): RoleType.JOB_SEEKER | RoleType.RECRUITER {
  if (role === RoleType.RECRUITER || role === "RECRUITER") {
    return RoleType.RECRUITER;
  }
  return RoleType.JOB_SEEKER;
}

export async function generateMetadata({ searchParams }: RegisterPageProps): Promise<Metadata> {
  const { role } = await searchParams;
  const isRecruiter = resolveRegisterRole(role) === RoleType.RECRUITER;

  if (isRecruiter) {
    return buildPageMetadata({
      title: "Recruiter Sign Up - Post Jobs & Hire Faster",
      description:
        "Create a JobXpa recruiter account to post verified jobs, manage your company profile, and filter candidates by skill match.",
      path: "/register?role=RECRUITER",
      keywords: ["recruiter sign up", "post jobs", "hire developers", "JobXpa recruiter"],
    });
  }

  return buildPageMetadata({
    title: "Create Your Account - Start Applying in Seconds",
    description:
      "Join JobXpa free. Upload your resume once and apply to verified jobs from top global companies with one click.",
    path: "/register",
    keywords: ["JobXpa register", "create job seeker account", "sign up for jobs", "upload resume"],
  });
}

export default async function RegisterPageLayout({ searchParams }: RegisterPageProps) {
  const { role } = await searchParams;
  const activeRole = resolveRegisterRole(role);
  const content = ROLE_CONTENT[activeRole];

  return (
    <div className="h-full w-full flex flex-1 bg-card relative">
      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden">
        <Image
          src="/auth/jobxpa-register-city.png"
          alt="Global skyline illustrating career growth and hiring opportunities on JobXpa"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
          className="object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/5" />

        {/* Content */}
        <div className="relative z-10 mt-21 flex flex-col px-20 w-full justify-center">
          {/* Heading */}
          <h1 className="text-5xl font-bold leading-tight text-white mt-0 animate-in slide-in-from-left duration-1000">
            {content.titlePrefix}{" "}
            <span className="gradient-text font-bold">
              {content.titleHighlight}
            </span>
          </h1>

          <p className="mt-3 text-lg tracking-widest text-white mb-35 animate-in slide-in-from-left duration-1000">
            {content.subtitle}
          </p>

          {/* Feature Boxes */}
          <div className="flex flex-row gap-6 mt-8">
            {content.aspects.map((item, i) => (
              <div
                key={i}
                className="bg-white/3 backdrop-blur-md p-6 flex-1 rounded-xl flex flex-col items-center text-center animate-in zoom-in duration-1000"
              >
                <item.icon className="w-10 h-10 text-primary mb-2" />
                <p className="text-sm font-medium text-white">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full min-h-screen lg:w-1/2 flex items-center justify-center p-2 sm:p-8">
        <div className="w-full max-w-md bg-background rounded-2xl shadow-2xl p-8 animate-in sm:slide-in-from-right-50 sm:slide-in-from-bottom-0 slide-in-from-bottom-50 duration-1000 overflow-hidden">
          <Suspense fallback={null}>
            <RegisterPage />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
