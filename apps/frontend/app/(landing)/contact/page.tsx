import type { Metadata } from "next";
import JsonLd from "@/common/components/json-ld";
import { buildPageMetadata } from "@/common/lib/seo";
import { breadcrumbJsonLd, contactPageJsonLd } from "@/common/lib/structured-data";
import { GetInTouch } from "@/features/landing/components/contact/GetInTouch";
import { SendUsMessage } from "@/features/landing/components/contact/SendUsMessage";
import { Headset } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Support",
  description:
    "Need help with your JobXpa account, job applications, recruiter company profile, or subscription? Contact our support team directly.",
  path: "/contact",
  keywords: ["JobXpa contact", "JobXpa support", "job portal help", "recruiter support"],
});

const ContactPage = () => {
  return (
    <div className="relative min-h-[calc(100vh-5.25rem)] px-4 py-12 overflow-hidden">
      <JsonLd
        data={[
          contactPageJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      {/* Background */}
      <div className="absolute left-1/2 top-20 size-80 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px] pointer-events-none" />
      <div className="absolute right-0 top-0 size-72 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        <header className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex rounded-xl bg-primary/10 p-3 mb-4">
            <Headset className="size-7 text-primary" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">We&apos;re here to help.</h1>

          <p className="text-muted-foreground mt-3">
            Have a question or need assistance? Send us a message and our support team will get back to you.
          </p>
        </header>

        <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-6 items-start">
          <GetInTouch />
          <SendUsMessage />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
