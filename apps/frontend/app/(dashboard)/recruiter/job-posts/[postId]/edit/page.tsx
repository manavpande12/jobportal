import JobPostForm from "@/features/jobpost/components/JobPostForm";
import JobPostTips from "@/features/jobpost/components/JobPostTips";

type Props = {
  params: Promise<{
    postId: string;
  }>;
};

export default async function EditJobPostPage({ params }: Props) {
  const { postId } = await params;

  return (
    <div className="flex flex-1 flex-col">
      <JobPostForm isCreate={false} postId={postId} />
      <JobPostTips />
    </div>
  );
}
