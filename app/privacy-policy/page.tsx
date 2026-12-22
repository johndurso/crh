import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Charfoos Reiter Hébert, PC collects, uses, and shares personal information through its website.",
  alternates: { canonical: "/privacy-policy" },
};

// Keep this page in step with the site. Adding analytics, ad pixels, text messaging,
// or a new form provider means updating the sections below.
const lastUpdated = "December 2026";

const listCls = "list-disc space-y-2 pl-6 marker:text-navy";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        intro={<p>What we collect through this website, why we collect it, and who helps us handle it.</p>}
        crumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="py-16 md:py-24">
        <div className="container-x max-w-3xl!">
          <div className="prose-crh">
            <p className="text-sm text-muted">Last updated: {lastUpdated}</p>
            <p>
              {site.name} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your privacy. This policy
              explains how we handle personal information collected through this website and when you contact us about
              our services.
            </p>

            <h2 className="font-medium">Information we collect</h2>
            <p>
              <strong>Information you give us.</strong> Our contact form asks for your name, email address, and message.
              You may also give us your company, phone number, and role. If you call, write, or email us, we receive the
              information you choose to share.
            </p>
            <p>
              <strong>Information collected automatically.</strong> Like most websites, ours receives basic technical
              information when you visit, such as your IP address, browser and device type, the pages requested, and the
              time of your visit.
            </p>

            <h2 className="font-medium">How we use information</h2>
            <p>We use this information to:</p>
            <ul className={listCls}>
              <li>Respond to your questions and requests</li>
              <li>Evaluate whether we can assist you, including checking for conflicts of interest</li>
              <li>Operate, secure, and improve this website</li>
              <li>Meet our legal and professional obligations</li>
            </ul>

            <h2 className="font-medium">Cookies and embedded maps</h2>
            <p>
              We do not use advertising or analytics cookies or tracking pixels on this website. Our contact page includes
              a Google Map. When it loads, Google receives information such as your IP address and may use its own cookies.
              See{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                Google&rsquo;s Privacy Policy
              </a>{" "}
              and our <Link href="/cookie-policy">Cookie Policy</Link> for details.
            </p>

            <h2 className="font-medium">How we share information</h2>
            <p>
              We do not sell your personal information or share it with third parties for their advertising. We may share
              it with:
            </p>
            <ul className={listCls}>
              <li>
                <strong>Service providers</strong> that help us run this website and receive messages, including Vercel
                (website hosting) and Resend (contact form email delivery)
              </li>
              <li>
                <strong>Courts, regulators, or other parties</strong> when required by law or legal process, or when needed
                to prevent fraud or protect the rights, property, or safety of our firm or others
              </li>
            </ul>

            <h2 className="font-medium">Confidential information</h2>
            <p>
              Contacting us through this website does not create an attorney-client relationship. Please do not send
              confidential information until that relationship has been established. If you become a client, our
              professional duties of confidentiality also apply to information about your matter.
            </p>

            <h2 className="font-medium">Links to other websites</h2>
            <p>
              This website links to websites we do not control. Their own privacy policies apply when you visit them.
            </p>

            <h2 className="font-medium">Changes to this policy</h2>
            <p>
              We may update this policy from time to time. We will post changes on this page and revise the date at the
              top.
            </p>

            <h2 className="font-medium">Contact us</h2>
            <p>
              To ask about this policy, or to request access to, correction of, or deletion of information you submitted
              through this website, call <a href={site.phoneHref}>{site.phone}</a>, use our{" "}
              <Link href="/contact">contact form</Link>, or write to us at:
            </p>
            <address className="not-italic">
              {site.name}
              <br />
              {site.address.street}
              <br />
              {site.address.city}, {site.address.state} {site.address.zip}
            </address>
            <p>We may need to keep some information to meet legal or professional obligations.</p>
          </div>
        </div>
      </section>
    </>
  );
}
