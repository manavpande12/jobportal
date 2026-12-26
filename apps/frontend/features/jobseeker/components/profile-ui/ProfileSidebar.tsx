"use client";
import { Briefcase, ExternalLink, File, Mail, Pen, User2Icon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/common/components/ui/button";
import InfoItem from "@/common/components/info-item";
import { useGetUser } from "@/common/hooks/useUser";
import { JobSeekerProfileResponse } from "../../types/jobseeker.types";

const ProfileSidebar = ({ data, onEdit }: { data: JobSeekerProfileResponse; onEdit: () => void; }) => {
    const { data: user } = useGetUser();
    return (
        <div className="flex-1 bg-background rounded-xl flex flex-col py-6 transition-all duration-300 hover:shadow-lg">
            <div className="flex flex-col items-center px-6">
                <div className="rounded-full highlight-brand p-12 mt-6 mb-8 shadow">
                    <User2Icon className="w-16 h-16 fill-secondary stroke-none" />
                </div>

                <h1 className="text-2xl text-center font-bold">
                    {data.firstName ?? "No"} {data.lastName ?? "Name"}
                </h1>


                <span className="text-sm sm:text-lg text-muted-foreground text-center font-semibold max-w-88">
                    {data.headline ?? "~"}
                </span>

                <div className="w-full px-8">

                    <div className="h-0.5 bg-card mt-4 mb-8 w-full" />
                </div>
            </div>
            <div className="flex flex-col gap-6 px-6">

                <InfoItem
                    Icon={Mail}
                    title="Email"
                    value={data.email}
                />

                <InfoItem
                    Icon={Briefcase}
                    title="Experience"
                    value={`${data.yearsOfExperience ?? 0} Years`}
                />

                <InfoItem
                    Icon={File}
                    title="Resume"
                    value={
                        <Link
                            href={data.resumeUrl ?? "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary underline"
                        >
                            Download
                        </Link>
                    }
                />

                <div className="flex flex-col gap-2">
                    {user?.id && (
                        <Button asChild variant="outline" className="h-10! w-full gap-2 font-semibold">
                            <Link href={`/profile/${user.id}`}>
                                <ExternalLink className="size-4" />
                                <span>Public Profile</span>
                            </Link>
                        </Button>
                    )}

                    <Button
                        onClick={onEdit}
                        className="gradient-background font-semibold text-lg text-white hover:text-white gap-4 h-10!"
                        variant="outline"
                    >
                        <Pen className="w-5! h-5!" />
                        <span>Edit Profile</span>
                    </Button>
                </div>

            </div>
        </div>
    );
}

export default ProfileSidebar;