export default function ApplicantsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="flex flex-1 flex-col lg:min-h-0 lg:overflow-hidden">{children}</div>;
}
