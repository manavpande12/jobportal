import ApplicantsView from "@/features/recruiter/components/applicants/ApplicantsView";

const Applications = () => {
  return (
    <div className="flex flex-1 flex-col gap-4 rounded-xl lg:h-full lg:min-h-0 lg:overflow-hidden">
      <ApplicantsView />
    </div>
  );
};
export default Applications;
