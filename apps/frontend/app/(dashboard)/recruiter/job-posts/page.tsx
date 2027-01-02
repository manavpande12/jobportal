import JobPostView from "@/features/jobpost/components/JobPostView";
export default function JobPostsPage() {
    return (
        <div className="flex flex-1 flex-col gap-4 rounded-xl lg:h-full lg:min-h-0 lg:overflow-hidden">
            <JobPostView />
        </div>
    );
}