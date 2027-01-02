export default function JobPostLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
    return (
        <div className="flex flex-1 flex-col lg:min-h-0">
            {children}
        </div>
    );
}