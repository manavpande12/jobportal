import type { Metadata } from "next";
import SideBar from "@/common/components/sidebar";
import { SidebarProvider } from "@/common/provider/SidebarProvider";
import { RoleType } from "@/common/types/role.types";
import JobSeekerNav from "@/features/jobseeker/components/profile-ui/JobSeekerNav";

export const metadata: Metadata = {
    title: "Job Seeker Dashboard",
    robots: { index: false, follow: false },
};

const JobSeekerLayout = ({ children }: Readonly<{ children: React.ReactNode; }>) => {
    return (
        <SidebarProvider>
            <main className="flex min-h-dvh lg:h-dvh lg:overflow-hidden bg-card">
                <SideBar role={RoleType.JOB_SEEKER} />
                <div className="flex flex-1 flex-col min-h-0 min-w-0">
                    <JobSeekerNav />
                    <div className="flex flex-1 flex-col min-h-0 lg:overflow-y-auto p-3 sm:p-4 mt-16 lg:mt-0">
                        {children}
                    </div>
                </div>
            </main>
        </SidebarProvider>
    )
}
export default JobSeekerLayout;