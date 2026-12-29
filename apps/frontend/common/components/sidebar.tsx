"use client";
import { ChevronRight, Sidebar } from "lucide-react";
import JobXpaLogo from "./jobxpa-logo";
import { Button } from "./ui/button";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { RoleType } from "@/common/types/role.types";
import { GET_ROUTE_TABS, TabsTypes } from "@/common/config/routes";
import { useSidebar } from "../provider/SidebarProvider";
import { useIsMobile } from "../hooks/useMobile";

const SideBar = ({ role }: { role: RoleType }) => {
    const data: TabsTypes[] = GET_ROUTE_TABS(role)
    const pathname = usePathname();
    const router = useRouter();
    const { open, setOpen, mounted } = useSidebar();
    const isMobile = useIsMobile();
    const isSidebarVisible = isMobile ? open : true;
    const isCollapsed = !isMobile && !open;
    useEffect(() => {
        if (isMobile && open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }, [open, isMobile]);
    if (!mounted) return null;
    return (
        <>
            {/* Overlay (only mobile + open) */}
            {isMobile && open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm opacity-100 transition-opacity duration-300"
                />
            )}
            <aside
                className={`
                ${isMobile ? "fixed z-50" : "sticky top-0 z-30 shrink-0"}
                ${isSidebarVisible ? "translate-x-0" : "-translate-x-full"}
                ${isCollapsed ? "w-16 p-2" : "w-68 p-5"}
                bg-background/60 backdrop-blur-md supports-backdrop-filter:bg-background/80 border-r h-dvh flex flex-col overflow-hidden
                transition-all duration-300
            `}
            >
                <div className={`group/header flex min-w-0 items-center py-2 ${isCollapsed ? "justify-center" : "justify-between gap-2"}`}>
                    {isCollapsed ? (
                        <button
                            type="button"
                            onClick={() => setOpen(true)}
                            aria-label="Expand sidebar"
                            title="Expand sidebar"
                            className="group/toggle relative flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-colors duration-200 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            <JobXpaLogo
                                variant="icon"
                                className="transition-opacity duration-200 group-hover/toggle:opacity-0 group-focus-visible/toggle:opacity-0"
                            />
                            <Sidebar className="absolute w-6! h-6! text-muted-foreground opacity-0 transition-opacity duration-200 group-hover/toggle:opacity-100 group-focus-visible/toggle:opacity-100" />
                        </button>
                    ) : (
                        <>
                            <button
                                type="button"
                                onClick={() => setOpen((prev) => !prev)}
                                aria-label="Collapse sidebar"
                                title="Collapse sidebar"
                                className="min-w-0 cursor-pointer rounded-lg transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <JobXpaLogo />
                            </button>
                            <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Collapse sidebar"
                                title="Collapse sidebar"
                                className="shrink-0 cursor-pointer transition-all duration-200 hover:scale-95 lg:opacity-0 lg:group-hover/header:opacity-100 lg:focus-visible:opacity-100"
                                onClick={() => setOpen((prev) => !prev)}
                            >
                                <Sidebar className="w-6! h-6! text-muted-foreground" />
                            </Button>
                        </>
                    )}
                </div>
                <div className="mt-6 flex flex-col flex-1">
                    {/* Main Route */}
                    <div className="flex flex-col gap-y-2.5 text-sm font-medium">
                        {data.map((item, idx) => {
                            const active: boolean = pathname === item.path;
                            const Icon = item.icon;
                            if (item.hide) return;
                            return (
                                <div onClick={() => { router.push(item.path); setOpen(false); }} key={item.label + idx} className={`${active && open ? "bg-primary/10 font-bold" : " "} ${open ? " hover:bg-card hover:scale-95" : ""} relative p-2 rounded-xl flex gap-2 items-center cursor-pointer duration-300`}>
                                    <Icon className={`w-6 h-6 ${active ? "text-primary" : "text-muted-foreground"}`} />
                                    {open && <span className={active ? "text-primary" : "text-muted-foreground"}>{item.label}</span>}
                                    {active && open && <ChevronRight className="w-6 h-6 text-primary  absolute right-2 top-1/2 -translate-y-1/2" />}
                                </div>
                            )
                        })}
                    </div>
                </div>

            </aside>
        </>
    );
}

export default SideBar;