import JobPostPage from "@/features/jobpost/components/JobPostPage";

type Props = {
  params: Promise<{
    postId: string;
  }>;
};

export default async function JobViewPage({ params }: Props) {
  const { postId } = await params;
  return <JobPostPage id={postId} />;
}
