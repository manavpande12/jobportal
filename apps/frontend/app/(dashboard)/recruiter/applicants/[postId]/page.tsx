import JobApplicantsView from "@/features/recruiter/components/applicants/JobApplicantsView";

export default async function JobApplicantsPage({
  params,
}: {
  params: Promise<{ postId: string }>;
}) {
  const { postId } = await params;
  return (
    <div className="flex min-h-[88vh] flex-col gap-4 rounded-xl">
      <JobApplicantsView postId={postId} />
    </div>
  );
}
