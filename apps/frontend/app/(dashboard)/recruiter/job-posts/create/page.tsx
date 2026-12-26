import JobPostForm from "@/features/jobpost/components/JobPostForm";
import JobPostTips from "@/features/jobpost/components/JobPostTips";

export default function CreateJobPostPage() {
  return (
    <div className="flex flex-1 flex-col">
      <JobPostForm isCreate={true} />
      <JobPostTips />
    </div>
  );
}
