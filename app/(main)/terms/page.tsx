import Link from 'next/link';
import LegalDocument, { type LegalSection } from '@/app/(main)/_components/legal-document';
import { company, legalEffectiveDate } from '@/lib/legal';

export const metadata = {
  title: 'Terms of Service',
  description: `The terms that govern use of ${company.site}, operated by ${company.name} under the laws of Uganda.`,
  alternates: { canonical: '/terms' },
};

const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;

const sections: LegalSection[] = [
  {
    id: 'agreement',
    title: 'Agreement',
    content: (
      <>
        <p>
          These terms govern your use of {company.site} (the &ldquo;Site&rdquo;), operated by {company.name}, {company.form}{' '}
          {company.incorporation} (&ldquo;{company.tradingName}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
        </p>
        <p>
          By using the Site or creating an account you agree to these terms. Under the Electronic Transactions Act, 2011,
          accepting them electronically is as binding as signing them. If you do not agree, do not use the Site.
        </p>
      </>
    ),
  },
  {
    id: 'scope',
    title: 'What these terms cover',
    content: (
      <p>
        The Site presents our services and products and lets you get in touch with us. Client engagements — data infrastructure, analytics, custodianship, or product licences — are
        governed by a separate written agreement, which prevails over these terms. Our products, such as{' '}
        <a href="https://abysocials.com" target="_blank" rel="noopener noreferrer">Aby Socials</a>, have their own terms (questions about Aby Socials: <a href="mailto:info@abysocials.com">info@abysocials.com</a>).
      </p>
    ),
  },
  {
    id: 'eligibility',
    title: 'Eligibility and accounts',
    content: (
      <ul>
        <li>You must be at least 18 years old, or use the Site with the consent of a parent or guardian.</li>
        <li>If you act for an organisation, you confirm you are authorised to bind it.</li>
        <li>Give accurate information and keep your password confidential. You are responsible for activity on your account.</li>
        <li>Tell us promptly at {mail} if you suspect unauthorised use of your account.</li>
      </ul>
    ),
  },
  {
    id: 'submissions',
    title: 'Enquiries and requests',
    content: (
      <p>
        Sending us a message or request does not create a client relationship or an obligation on either side. Any quotes,
        proposals, or information we share before a signed agreement are non-binding. You confirm that the information
        and documents you send are accurate and that you have the right to share them.
      </p>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    content: (
      <>
        <p>You must not:</p>
        <ul>
          <li>break any law of Uganda, including the Computer Misuse Act, 2011 and the Data Protection and Privacy Act, 2019;</li>
          <li>attempt to gain unauthorised access to the Site, other accounts, or our systems, or probe, scan, or test their vulnerabilities without our written permission;</li>
          <li>upload malware, or files you do not have the right to share;</li>
          <li>submit false, misleading, defamatory, or abusive content, or impersonate anyone;</li>
          <li>scrape, overload, or disrupt the Site; or</li>
          <li>collect other people&rsquo;s personal data from the Site.</li>
        </ul>
        <p>We may suspend or remove accounts and content that breach these terms.</p>
      </>
    ),
  },
  {
    id: 'ip',
    title: 'Intellectual property',
    content: (
      <>
        <p>
          The Site, its content, and the {company.tradingName}, Metis, and Aby Socials names and logos belong to{' '}
          {company.name} or its licensors. You may view and share pages for personal or internal business use, but you may
          not copy, modify, or reuse them commercially without our written permission.
        </p>
        <p>
          You keep ownership of what you submit. You give us a licence to use it only as needed to respond to you, run the
          Site, and — for feedback — to improve our services.
        </p>
      </>
    ),
  },
  {
    id: 'third-parties',
    title: 'Third-party links',
    content: (
      <p>
        The Site may link to websites we do not control. We are not responsible for their content or practices, and their
        own terms and policies apply.
      </p>
    ),
  },
  {
    id: 'information',
    title: 'Information on the Site',
    content: (
      <p>
        We try to keep the Site accurate, but content is for general information only and is not professional advice.
        Statistics are drawn from public sources and may change. Descriptions of services and products are not an offer
        and may change without notice.
      </p>
    ),
  },
  {
    id: 'availability',
    title: 'Availability',
    content: (
      <p>
        We may change, suspend, or discontinue any part of the Site at any time. We do not guarantee that the Site will be
        uninterrupted or error-free.
      </p>
    ),
  },
  {
    id: 'disclaimers',
    title: 'Disclaimers',
    content: (
      <p>
        To the extent permitted by the laws of Uganda, the Site is provided &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo;, without warranties of any kind, express or implied. Nothing in these terms limits rights you have
        that cannot be excluded by law.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    content: (
      <p>
        To the extent permitted by law, {company.tradingName} is not liable for indirect, incidental, or consequential loss,
        or loss of data, profit, or goodwill, arising from your use of the Site. Our total liability for any claim relating
        to the Site is limited to UGX 500,000. This does not limit liability for fraud, or for death or personal injury
        caused by negligence.
      </p>
    ),
  },
  {
    id: 'indemnity',
    title: 'Indemnity',
    content: (
      <p>
        You agree to cover reasonable losses and costs we incur from claims arising from your breach of these terms or from
        content you submit.
      </p>
    ),
  },
  {
    id: 'termination',
    title: 'Ending your use',
    content: (
      <p>
        You may stop using the Site at any time and ask us to delete your account by emailing {mail}. We may suspend or
        close accounts that breach these terms. Sections on intellectual property, disclaimers, liability, indemnity, and
        governing law survive termination.
      </p>
    ),
  },
  {
    id: 'privacy',
    title: 'Privacy',
    content: (
      <p>
        Our <Link href="/privacy">Privacy Policy</Link> explains how we handle personal data under the Data Protection and
        Privacy Act, 2019, and forms part of these terms.
      </p>
    ),
  },
  {
    id: 'governing-law',
    title: 'Governing law and disputes',
    content: (
      <p>
        These terms are governed by the laws of the Republic of Uganda. If a dispute arises, we will first try to resolve it
        through good-faith discussion. If it is not resolved within 30 days, either party may refer it to the competent
        courts of Uganda sitting at Kampala, or, if both parties agree in writing, to mediation or arbitration under the
        Arbitration and Conciliation Act.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    content: (
      <p>
        We may update these terms. We will change the effective date above and, for material changes, tell account holders
        by email before they take effect. Continuing to use the Site after that means you accept the updated terms.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    content: (
      <p>
        {company.name}, {company.location}. Email: {mail}.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms of Service"
      summary={`These terms set out the rules for using ${company.site}. They are governed by the laws of Uganda.`}
      effectiveDate={legalEffectiveDate}
      sections={sections}
    />
  );
}
