import Link from "next/link";
import { SUPPORT_EMAIL } from "@/features/landing/constants/contact";
import JobXpaLogo from "./jobxpa-logo";

const PLATFORM_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Pricing Plans", href: "/pricing" },
  { label: "Contact Support", href: "/contact" },
];

const ACCOUNT_LINKS = [
  { label: "Sign In", href: "/login" },
  { label: "Job Seeker Sign Up", href: "/register?role=JOB_SEEKER" },
  { label: "Recruiter Sign Up", href: "/register?role=RECRUITER" },
];

const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3 sm:col-span-2 md:col-span-2">
            <Link href="/" aria-label="JobXpa Home" className="inline-flex">
              <JobXpaLogo />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              No fake listings • Verified jobs • One-click resume apply built for real job seekers and hiring teams.
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-block text-sm font-medium text-primary hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>

          {/* Platform */}
          <nav aria-label="Platform links" className="space-y-3">
            <h2 className="text-sm font-semibold text-foreground">Platform</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {PLATFORM_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Account */}
          <nav aria-label="Account links" className="space-y-3">
            <h2 className="text-sm font-semibold text-foreground">Get Started</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {ACCOUNT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/sitemap.xml" className="transition-colors hover:text-primary">
                  Sitemap
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-border/50 pt-6 text-xs text-muted-foreground/80 sm:flex-row">
          <p>© {new Date().getFullYear()} JobXpa. All rights reserved.</p>
          <p>Built for verified careers &amp; faster hiring.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
