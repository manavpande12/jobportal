import JobApplicantsView from "@/features/recruiter/components/applicants/JobApplicantsView";

export default async function JobApplicantsPage({
  params,
}: {
  params: Promise<{ postId: string }>;
}) {
  const { postId } = await params;
  return (
    <div className="flex flex-1 flex-col gap-4 rounded-xl lg:h-full lg:min-h-0 lg:overflow-hidden">
      <JobApplicantsView postId={postId} />
    </div>
  );
}
