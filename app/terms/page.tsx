import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/LegalDocument";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: "The terms governing access to the Finoveda website, its startup finance capability information and the diagnostic enquiry flow.",
  path: "/terms",
});

const sections = [
  {
    id: "scope",
    title: "Scope and acceptance",
    content: <>
      <p>These Terms of Use govern access to finoveda.com, its pages and the diagnostic enquiry flow operated under the Finoveda brand (together, the “Website”). By accessing the Website or submitting an enquiry, you agree to these Terms and our <Link href="/privacy">Privacy Notice</Link>.</p>
      <p>If you use the Website for a company or another organisation, you confirm that you are authorised to act for it and that “you” includes that organisation.</p>
    </>,
  },
  {
    id: "website-and-services",
    title: "The Website and our services",
    content: <>
      <p>The Website explains Finoveda’s finance, accounting, compliance, tax and advisory capabilities and provides a way to request an initial diagnostic conversation. Website content describes our general approach; the scope, team, timetable, fees and deliverables for any client assignment are set out separately in a written proposal or engagement letter.</p>
      <p>Using the Website, receiving a response or taking part in an introductory call does not by itself create an advisor–client relationship. An engagement begins only when the required checks are complete and the relevant parties have accepted written engagement terms.</p>
    </>,
  },
  {
    id: "enquiries",
    title: "Enquiries and communications",
    content: <>
      <p>When you submit an enquiry, you agree that Finoveda may use the details provided to evaluate your request and contact you by email or telephone. You are responsible for keeping the information accurate and for having the right to share information about your company or any other person.</p>
      <div className="legal-callout"><strong>Keep credentials out of the form.</strong><p>Do not submit passwords, payment-card details, bank login credentials, private keys or full identity documents through the diagnostic form. We will arrange an appropriate channel if sensitive records are needed later.</p></div>
      <p>Finoveda may decline an enquiry or proposed assignment, including where there is a conflict, independence concern, capability constraint or a mismatch in scope.</p>
    </>,
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    content: <>
      <p>You may use the Website only for lawful business purposes. You must not:</p>
      <ul><li>attempt to gain unauthorised access to the Website, its infrastructure or another user’s information;</li><li>introduce malicious code, overload the Website, scrape it at scale or interfere with its normal operation;</li><li>submit false, misleading, unlawful, infringing or harmful material;</li><li>impersonate another person or misrepresent your authority to act for a business; or</li><li>use Website content, branding or design to mislead others about an association with Finoveda.</li></ul>
    </>,
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    content: <>
      <p>The Website, including its visual identity, writing, graphics, interfaces and original materials, is owned by or licensed to Finoveda and is protected by applicable intellectual-property laws. Finoveda and its logo are brand identifiers of Finoveda.</p>
      <p>You may view, download or print a reasonable extract for your internal business evaluation. You may not reproduce, sell, modify, publish, frame, distribute or create a competing product from Website materials without prior written permission. Rights in materials supplied during a client engagement are governed by the relevant engagement terms.</p>
    </>,
  },
  {
    id: "third-parties",
    title: "Third-party services and links",
    content: <>
      <p>The Website may rely on service providers for hosting, security and email delivery, and may link to third-party websites for convenience. Third parties operate under their own terms and privacy practices. A link does not mean that Finoveda controls or endorses the linked service.</p>
    </>,
  },
  {
    id: "availability",
    title: "Availability and changes",
    content: <>
      <p>We may change, suspend or withdraw any part of the Website to maintain security, improve the experience or reflect changes in our business. We aim to keep material useful and the Website available, but interruptions, delays and errors can occur.</p>
      <p>Where the Website refers to a law, filing, threshold, incentive or process, its application depends on the relevant facts and the position in force at that time. Current, assignment-specific advice will be documented through an engagement.</p>
    </>,
  },
  {
    id: "responsibility",
    title: "Responsibility and liability",
    content: <>
      <p>You remain responsible for decisions made from publicly available Website content and for maintaining appropriate professional review of your company’s affairs. To the maximum extent permitted by law, Finoveda is not liable for indirect, incidental, special or consequential loss arising solely from access to, reliance on or inability to use the Website.</p>
      <p>Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited. Liability arising from an active client engagement is addressed in the applicable engagement terms.</p>
    </>,
  },
  {
    id: "privacy",
    title: "Privacy and submitted information",
    content: <>
      <p>Our <Link href="/privacy">Privacy Notice</Link> explains what information the Website collects, why it is used, who may process it and the choices available to you. Information exchanged after an engagement begins may also be governed by the engagement letter and service-specific confidentiality obligations.</p>
    </>,
  },
  {
    id: "governing-law",
    title: "Governing law and disputes",
    content: <>
      <p>These Terms are governed by the laws of India. Before starting formal proceedings, you and Finoveda will first try in good faith to resolve the issue through written notice and a reasonable discussion. Courts and tribunals with jurisdiction under applicable law will have authority over any unresolved dispute.</p>
    </>,
  },
  {
    id: "updates",
    title: "Updates to these Terms",
    content: <>
      <p>We may update these Terms as the Website, our services or applicable requirements change. The date shown at the top identifies the current version. Continued use of the Website after an update means the revised Terms apply from that point onward.</p>
    </>,
  },
  {
    id: "contact",
    title: "Contact",
    content: <>
      <p>Questions about these Terms, permissions to use Website material or notices relating to the Website can be sent to <a href="mailto:info@finoveda.com">info@finoveda.com</a>. Please include “Website Terms” in the subject line and enough detail for us to identify and respond to the issue.</p>
    </>,
  },
];

export default function TermsPage() {
  return <LegalDocument
    documentNumber="01"
    title="Terms of use"
    intro="The practical rules for using Finoveda’s website, sharing an enquiry and moving from a first conversation into a formal engagement."
    updated="17 September 2026"
    signals={[
      { value: "01", label: "Website access" },
      { value: "02", label: "Diagnostic enquiry" },
      { value: "03", label: "Written engagement" },
    ]}
    sections={sections}
    contactTitle="Let’s resolve it clearly."
    contactCopy="Send us the page, question or concern. We will route it to the right person and respond with a practical next step."
  />;
}
