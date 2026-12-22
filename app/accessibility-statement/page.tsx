import type { Metadata } from "next";
import { LegalContact, LegalPage, legalListCls } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Charfoos Reiter Hébert, PC's commitment to an accessible website, and how to report a problem or ask for help.",
  alternates: { canonical: "/accessibility-statement" },
};

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility Statement"
      intro={`${site.name} takes accessibility seriously.`}
      date="December 2026"
    >
      <p>
        {site.name} is committed to making www.michigancompdefense.com accessible to individuals with disabilities. We work
        to improve the website on an ongoing basis, with the goal of meeting the W3C&rsquo;s{" "}
        <a href="https://www.w3.org/WAI/standards-guidelines/wcag/" target="_blank" rel="noopener noreferrer">
          Web Content Accessibility Guidelines (WCAG)
        </a>{" "}
        2.2 at Level AA.
      </p>

      <h2 className="font-medium">Feedback and help</h2>
      <p>
        If you have trouble using any part of this website, or have ideas that would make it easier to use, please tell us.
        If you can, include:
      </p>
      <ul className={legalListCls}>
        <li>The web address (URL) of the page</li>
        <li>The specific problem you had</li>
        <li>The browser, device, or assistive technology you were using</li>
      </ul>
      <p>If you need information from this website in another way, call us and we will help.</p>

      <h2 className="font-medium">Contact us</h2>
      <LegalContact>To report a problem or ask for help,</LegalContact>
    </LegalPage>
  );
}
