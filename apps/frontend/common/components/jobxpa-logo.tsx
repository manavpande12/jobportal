import { cn } from "@/common/lib/utils";

type Props = {
  className?: string;
  priority?: boolean;
};

export default function JobXpaLogo({ className }: Props) {
  return (
    <span className={cn("inline-flex shrink-0 items-center select-none", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/jobxpa-logo-light.svg"
        alt="JobXpa"
        width={198}
        height={64}
        className="h-10 w-auto dark:hidden sm:h-11"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/jobxpa-logo-dark.svg"
        alt="JobXpa"
        width={198}
        height={64}
        className="hidden h-10 w-auto dark:block sm:h-11"
      />
    </span>
  );
}
