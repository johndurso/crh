import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { PageHero } from "./ui";

export const legalListCls = "list-disc space-y-2 pl-6 marker:text-navy";

/** Shared layout for the text-only legal pages. */
export function LegalPage({
  title,
  intro,
  dateLabel = "Last updated",
  date,
  children,
}: {
  title: string;
  intro: string;
  dateLabel?: string;
  date: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={<p>{intro}</p>} crumbs={[{ label: title }]} />
      <section className="py-16 md:py-24">
        <div className="container-x max-w-3xl!">
          <div className="prose-crh">
            <p className="text-sm text-muted">
              {dateLabel}: {date}
            </p>
            {children}
          </div>
        </div>
      </section>
    </>
  );
}

export function LegalContact({ children }: { children: ReactNode }) {
  return (
    <>
      <p>
        {children} call <a href={site.phoneHref}>{site.phone}</a>, use our <Link href="/contact">contact form</Link>, or
        write to us at:
      </p>
      <address className="not-italic">
        {site.name}
        <br />
        {site.address.street}
        <br />
        {site.address.city}, {site.address.state} {site.address.zip}
      </address>
    </>
  );
}
