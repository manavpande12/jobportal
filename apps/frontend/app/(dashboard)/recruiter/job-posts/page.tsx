import JobPostView from "@/features/jobpost/components/JobPostView";
export default function JobPostsPage() {
    return (
        <div className="flex min-h-[88vh] flex-col gap-4 rounded-xl">
            <JobPostView />
        </div>
    );
}