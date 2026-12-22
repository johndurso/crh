import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage, legalListCls } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How cookies and similar technologies are used on the Charfoos Reiter Hébert, PC website.",
  alternates: { canonical: "/cookie-policy" },
};

// Keep this page in step with the site. Adding analytics, ad pixels, chat, or other embeds
// means updating the sections below, and may mean adding a cookie consent banner.
const browserHelp = [
  { label: "Google Chrome", href: "https://support.google.com/chrome/answer/95647" },
  { label: "Mozilla Firefox", href: "https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" },
  { label: "Apple Safari", href: "https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" },
  { label: "Microsoft Edge", href: "https://support.microsoft.com/help/4027947/microsoft-edge-delete-cookies" },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro="What cookies are, where they may be used on this website, and how you can control them."
      date="December 2026"
    >
      <p>
        This Cookie Policy explains how {site.name} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) uses cookies
        and similar technologies on <Link href="/">www.michigancompdefense.com</Link> (the &ldquo;Website&rdquo;).
      </p>

      <h2 className="font-medium">What are cookies?</h2>
      <p>
        Cookies are small text files stored on your device when you visit a website. Websites use them to work properly,
        remember preferences, and measure how they are used. Cookies can be:
      </p>
      <ul className={legalListCls}>
        <li>
          <strong>First-party cookies</strong>, set by the website you are visiting
        </li>
        <li>
          <strong>Third-party cookies</strong>, set by another company whose service appears on that website
        </li>
      </ul>

      <h2 className="font-medium">Cookies we use</h2>
      <p>
        We do not set our own cookies to run this Website, and we do not use analytics, personalization, or advertising
        cookies.
      </p>

      <h2 className="font-medium">Third-party cookies</h2>
      <p>
        Our <Link href="/contact">contact page</Link> includes a map provided by Google. When the map loads, Google may set
        or read its own cookies and receive information such as your IP address. We do not control those cookies. See{" "}
        <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">
          how Google uses cookies
        </a>{" "}
        for details.
      </p>

      <h2 className="font-medium">How to manage or disable cookies</h2>
      <p>
        You can block or delete cookies in your browser settings. Blocking them may affect the map on our contact page, but
        the rest of this Website will still work. For instructions, see the help page for your browser:
      </p>
      <ul className={legalListCls}>
        {browserHelp.map((b) => (
          <li key={b.href}>
            <a href={b.href} target="_blank" rel="noopener noreferrer">
              {b.label}
            </a>
          </li>
        ))}
      </ul>

      <h2 className="font-medium">Updates to this policy</h2>
      <p>
        We may update this Cookie Policy from time to time. We will post changes on this page and revise the date at the
        top. To learn how we handle personal information, see our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2 className="font-medium">Contact us</h2>
      <LegalContact>If you have questions about our use of cookies,</LegalContact>
    </LegalPage>
  );
}
