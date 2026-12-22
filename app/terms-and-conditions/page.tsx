import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms that govern use of the Charfoos Reiter Hébert, PC website.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro="The terms that apply when you use this website."
      dateLabel="Effective date"
      date="December 2026"
    >
      <p>
        These Terms and Conditions (&ldquo;Terms&rdquo;) govern your use of{" "}
        <Link href="/">www.michigancompdefense.com</Link> (the &ldquo;Site&rdquo;), operated by {site.name} (&ldquo;we,&rdquo;
        &ldquo;us,&rdquo; or &ldquo;our&rdquo;). By accessing or using the Site, you agree to these Terms. If you do not
        agree, please do not use the Site.
      </p>

      <h2 className="font-medium">1. Use of the Site</h2>
      <p>
        You agree to use the Site only for lawful purposes and in a way that does not infringe the rights of others or
        restrict their use of the Site.
      </p>

      <h2 className="font-medium">2. No legal advice or attorney-client relationship</h2>
      <p>
        The Site provides general information only. It is not legal advice, and you should not rely on it as a substitute
        for advice about your situation. Using the Site or contacting us through it does not create an attorney-client
        relationship. Please do not send confidential information until that relationship has been established. Legal
        services we provide are governed by a separate agreement with the client, not by these Terms.
      </p>

      <h2 className="font-medium">3. Intellectual property</h2>
      <p>
        The content on the Site, including text, graphics, logos, and images, belongs to {site.name} or its licensors and is
        protected by intellectual property laws. You may not reproduce, distribute, or exploit it without our prior written
        consent.
      </p>

      <h2 className="font-medium">4. Links to third-party sites</h2>
      <p>
        The Site may link to websites we do not operate. We are not responsible for the content or practices of those
        websites.
      </p>

      <h2 className="font-medium">5. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {site.name} is not liable for any direct, indirect, incidental,
        consequential, or punitive damages arising from your use of the Site. This section does not limit any professional
        responsibility we owe to our clients.
      </p>

      <h2 className="font-medium">6. Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless {site.name} and its officers, employees, and agents from any claims,
        damages, losses, or expenses arising from your misuse of the Site or your violation of these Terms.
      </p>

      <h2 className="font-medium">7. Termination</h2>
      <p>We may suspend or end your access to the Site without notice if you violate these Terms or applicable law.</p>

      <h2 className="font-medium">8. Governing law</h2>
      <p>
        These Terms are governed by the laws of the State of Michigan, United States, without regard to its conflict of law
        principles.
      </p>

      <h2 className="font-medium">9. Privacy</h2>
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/cookie-policy">Cookie Policy</Link> explain
        how information is handled when you use the Site.
      </p>

      <h2 className="font-medium">10. Changes to these Terms</h2>
      <p>
        We may update these Terms at any time. Changes take effect when posted on this page. By continuing to use the Site
        after that, you accept the updated Terms.
      </p>

      <h2 className="font-medium">11. Contact us</h2>
      <LegalContact>If you have questions about these Terms,</LegalContact>
    </LegalPage>
  );
}
