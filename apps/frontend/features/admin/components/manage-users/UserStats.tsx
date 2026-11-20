import { Carousel, CarouselContent, CarouselItem } from "@/common/components/ui/carousel";
import { Card, CardContent } from "@/common/components/ui/card";
import { useGetUserStats } from "../../hooks/useAdmin";
import { Users, UserRound, BriefcaseBusiness, ShieldCheck, UserX } from "lucide-react";

export default function UserStats() {
  const { data, isLoading } = useGetUserStats();

  const USER_STATS = [
    { label: "Total Users", value: data?.totalUsers ?? 0, icon: Users, color: "#3B82F6" },
    { label: "Job Seekers", value: data?.jobseekers ?? 0, icon: UserRound, color: "#10B981" },
    { label: "Recruiters", value: data?.recruiters ?? 0, icon: BriefcaseBusiness, color: "#A855F7" },
    { label: "Admins", value: data?.admins ?? 0, icon: ShieldCheck, color: "#F59E0B" },
    { label: "Deleted Users", value: data?.deletedUsers ?? 0, icon: UserX, color: "#EF4444" },
  ];

  return (
    <Carousel opts={{ align: "start" }} className="w-full">
      <CarouselContent className="-ml-3">
        {USER_STATS.map((stat, idx) => {
          const Icon = stat.icon;

          const boxClr = {
            backgroundColor: `${stat.color}15`,
            borderColor: `${stat.color}50`,
            color: stat.color,
          };

          return (
            <CarouselItem key={idx} className="pl-2 basis-1/3 sm:basis-1/2 lg:basis-1/3 xl:basis-1/5">
              <Card className="relative h-full overflow-hidden border bg-background ring-0">
                {/* Background glow */}
                <div
                  style={{
                    background: `radial-gradient(circle, ${stat.color}60 0%, ${stat.color}25 40%, transparent 70%)`,
                  }}
                  className="pointer-events-none absolute -bottom-8 -right-8 size-40 rounded-full blur-3xl"
                />

                <CardContent className="relative z-10 flex flex-col items-center justify-center gap-2 sm:flex-row sm:justify-start sm:gap-4">
                  {/* Icon container */}
                  <div style={boxClr} className="flex size-16 shrink-0 items-center justify-center rounded-full border sm:size-18">
                    <Icon className="size-8 sm:size-10" />
                  </div>

                  {/* Stats */}
                  <div className="min-w-0 text-center sm:text-left">
                    <p className="truncate text-xs font-medium text-muted-foreground sm:text-sm">{stat.label}</p>
                    <p className="mt-1 text-2xl font-semibold tracking-tight">{isLoading ? "0" : (stat.value ?? 0)}</p>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          );
        })}
      </CarouselContent>
    </Carousel>
  );
}
