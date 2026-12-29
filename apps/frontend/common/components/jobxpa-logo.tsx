import { cn } from "@/common/lib/utils";

type Props = {
  className?: string;
  priority?: boolean;
  variant?: "full" | "icon";
};

export default function JobXpaLogo({ className, variant = "full" }: Props) {
  if (variant === "icon") {
    return (
      <span className={cn("inline-flex shrink-0 items-center justify-center select-none", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/jobxpa-icon-light.svg"
          alt="JobXpa"
          width={512}
          height={512}
          className="h-8 w-8 dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/jobxpa-icon-dark.svg"
          alt="JobXpa"
          width={512}
          height={512}
          className="hidden h-8 w-8 dark:block"
        />
      </span>
    );
  }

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
