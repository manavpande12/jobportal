import SideBar from "@/common/components/sidebar";
import { SidebarProvider } from "@/common/provider/SidebarProvider";
import { RoleType } from "@/common/types/role.types";
import RecruiterNav from "../../../features/recruiter/components/profile-ui/RecruiterNav";

const RecruiterLayout = ({ children }: Readonly<{ children: React.ReactNode; }>) => {

    return (
        <SidebarProvider>
            <main className="flex min-h-dvh lg:h-dvh lg:overflow-hidden bg-card">
                <SideBar role={RoleType.RECRUITER} />
                <div className="flex flex-1 flex-col min-h-0 min-w-0">
                    <RecruiterNav />
                    <div className="flex flex-1 flex-col min-h-0 lg:overflow-y-auto p-3 sm:p-4 mt-16 lg:mt-0">
                        {children}
                    </div>
                </div>
            </main>
        </SidebarProvider>
    )
}
export default RecruiterLayout;