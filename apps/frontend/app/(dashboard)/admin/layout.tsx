import type { Metadata } from "next";
import SideBar from "@/common/components/sidebar";
import { SidebarProvider } from "@/common/provider/SidebarProvider";
import { RoleType } from "@/common/types/role.types";
import AdminNav from "@/features/admin/components/profile-ui/AdminNav";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

const AdminLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <SidebarProvider>
      <main className="flex min-h-dvh lg:h-dvh lg:overflow-hidden bg-card">
        <SideBar role={RoleType.ADMIN} />
        <div className="flex flex-1 flex-col min-h-0 min-w-0">
          <AdminNav />
          <div className="flex flex-1 flex-col min-h-0 lg:overflow-y-auto p-3 sm:p-4 mt-16 lg:mt-0">{children}</div>
        </div>
      </main>
    </SidebarProvider>
  );
};
export default AdminLayout;
