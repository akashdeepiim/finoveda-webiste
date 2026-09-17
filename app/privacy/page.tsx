import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Notice",
  description: "How Finoveda collects, uses, shares and protects information submitted through its website and free startup finance diagnostic.",
  path: "/privacy",
});

const sections = [
  {
    id: "scope",
    title: "Scope of this notice",
    content: <>
      <p>This Privacy Notice explains how Finoveda handles personal data when you visit finoveda.com, submit the diagnostic form or communicate with us about a potential engagement. Finoveda determines why and how this information is used for those activities.</p>
      <p>Client records created after a formal engagement begins may also be covered by the engagement letter, professional obligations and service-specific notices. If those terms differ for engagement records, the more specific terms apply to that processing.</p>
    </>,
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: <>
      <p><strong>Information you provide.</strong> The diagnostic form asks for your name, work email, company, company stage, area of interest and a short description of what you need. A telephone number is optional.</p>
      <p><strong>Communications.</strong> If you contact us or continue the conversation, we keep the messages, attachments and contact history needed to understand and respond to the enquiry.</p>
      <p><strong>Basic technical information.</strong> Our hosting and security infrastructure may process request time, IP address, browser or device type, referring page and similar logs needed to deliver, diagnose and protect the Website.</p>
      <div className="legal-callout"><strong>What we do not collect on this Website.</strong><p>Finoveda does not currently offer user accounts or payments through the Website, and does not use advertising or cross-site behavioural tracking cookies.</p></div>
    </>,
  },
  {
    id: "how-we-use-data",
    title: "How we use information",
    content: <>
      <p>We use personal data for clear, limited business purposes:</p>
      <ul><li>to receive, review and respond to your diagnostic request;</li><li>to understand your company’s stage, needs and suitable Finoveda capabilities;</li><li>to arrange calls, prepare a proposal and manage pre-engagement checks;</li><li>to maintain an accurate record of enquiries and communications;</li><li>to operate, secure, troubleshoot and improve the Website; and</li><li>to meet legal, regulatory, professional or dispute-resolution requirements.</li></ul>
      <p>We do not sell personal data or use diagnostic submissions for third-party advertising.</p>
    </>,
  },
  {
    id: "permission",
    title: "Permission and fair processing",
    content: <>
      <p>When you deliberately submit the form, you ask Finoveda to review the information and contact you. We process that information to respond to your request, take steps toward a potential engagement, protect the Website and comply with applicable obligations.</p>
      <p>You can withdraw a request or object to further enquiry-related contact at any time. Withdrawal does not affect processing already completed and may not require deletion of records we must keep under applicable law or for the establishment, exercise or defence of legal claims.</p>
    </>,
  },
  {
    id: "how-an-enquiry-moves",
    title: "How an enquiry moves",
    content: <>
      <ol className="legal-flow"><li><span>01</span><div><strong>You submit</strong><p>The encrypted web request carries the fields shown on the diagnostic form to our application.</p></div></li><li><span>02</span><div><strong>Resend delivers</strong><p>Our transactional email provider, Resend, converts the submission into an email for authorised Finoveda recipients.</p></div></li><li><span>03</span><div><strong>Our team responds</strong><p>A Finoveda team member reviews the context and follows up using the contact details you supplied.</p></div></li></ol>
    </>,
  },
  {
    id: "sharing",
    title: "Who receives information",
    content: <>
      <p>Access is limited to Finoveda team members and advisers who need the information to handle the enquiry, protect our rights or meet an obligation. We also use carefully selected providers for website hosting, security, email transmission and business communications.</p>
      <p>We may disclose information where required by law, a court or competent authority; to investigate fraud, abuse or a security incident; or in connection with a business reorganisation, subject to appropriate confidentiality and lawful-processing requirements.</p>
      <p>Some providers may process information in another country. Where that happens, we use contractual, organisational and other safeguards appropriate to the information and applicable Indian law.</p>
    </>,
  },
  {
    id: "retention",
    title: "How long we keep it",
    content: <>
      <p>We keep enquiry information only while it is reasonably needed to handle the conversation, maintain appropriate business records, manage an engagement or proposed engagement, meet legal or professional obligations, and resolve potential disputes.</p>
      <p>Retention depends on the nature of the record, whether an engagement proceeds and any legal hold or statutory period that applies. When information is no longer required, we delete it, securely dispose of it or anonymise it so that it no longer identifies an individual.</p>
    </>,
  },
  {
    id: "security",
    title: "How we protect it",
    content: <>
      <p>Finoveda uses proportionate technical and organisational measures designed to protect personal data from unauthorised access, alteration, disclosure or loss. These include encrypted transmission, restricted recipient access, input validation, anti-spam controls and provider access controls.</p>
      <p>If we identify a personal-data breach, we will investigate, contain and document it and make notifications where applicable law requires them.</p>
    </>,
  },
  {
    id: "your-rights",
    title: "Your rights and choices",
    content: <>
      <p>Subject to applicable law, you may ask us to provide information about how we process your personal data, correct or update inaccurate information, erase information that is no longer required, withdraw consent, or address a grievance. Where the law provides it, you may also nominate another person to exercise rights on your behalf.</p>
      <p>Email <a href="mailto:info@finoveda.com">info@finoveda.com</a> with the subject “Privacy Request”. Tell us what you are asking for and identify the email address used in your enquiry. We may request reasonable verification before acting and will respond within the period required by applicable law.</p>
    </>,
  },
  {
    id: "children",
    title: "Children’s data",
    content: <>
      <p>The Website is designed for founders, operators and business representatives and is not directed to children. A person under 18 should not submit personal data through the diagnostic form. If you believe a child has provided information, contact us so we can review and remove it as appropriate.</p>
    </>,
  },
  {
    id: "external-sites",
    title: "External sites",
    content: <>
      <p>The Website may link to websites operated by regulators, professional bodies or other third parties. Their privacy practices are outside Finoveda’s control, so you should review the notice provided by the relevant operator before sharing information with it.</p>
    </>,
  },
  {
    id: "updates",
    title: "Updates to this notice",
    content: <>
      <p>We may update this Notice when our Website, providers, services or applicable requirements change. The date shown at the top identifies the current version. If a change materially affects how an existing enquiry is handled, we will take reasonable steps to communicate it where required.</p>
    </>,
  },
  {
    id: "contact",
    title: "Contact and grievances",
    content: <>
      <p>For a privacy request, question or grievance, email <a href="mailto:info@finoveda.com">info@finoveda.com</a> with the subject “Privacy Request”. Include enough information for us to identify the relevant interaction and understand the outcome you want.</p>
      <p>We will acknowledge and review the request, involve the appropriate person, and communicate the outcome or next step. You may also use any complaint or remedy available to you under applicable law.</p>
    </>,
  },
];

export default function PrivacyPage() {
  return <LegalDocument
    documentNumber="02"
    title="Privacy notice"
    intro="A clear account of what the Finoveda website collects, where an enquiry goes and the control you keep over your information."
    updated="17 September 2026"
    signals={[
      { value: "NO", label: "Personal data sold" },
      { value: "NO", label: "Advertising trackers" },
      { value: "YES", label: "Direct human follow-up" },
    ]}
    sections={sections}
    contactTitle="Your data. Your question. A human answer."
    contactCopy="Tell us what you want to understand, correct or remove. We will verify the request and respond through a direct, accountable channel."
  />;
}
