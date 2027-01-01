import Link from 'next/link';
import LegalDocument, { type LegalSection } from '@/app/(main)/_components/legal-document';
import { company, legalEffectiveDate, productContacts } from '@/lib/legal';

export const metadata = {
  title: 'Privacy Policy',
  description: `How ${company.tradingName} collects, uses, and protects personal data under Uganda's Data Protection and Privacy Act, 2019.`,
  alternates: { canonical: '/privacy' },
};

const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;

const sections: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    content: (
      <>
        <p>
          {company.name} (&ldquo;{company.tradingName}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is {company.form},{' '}
          {company.incorporation}, based in {company.location}. We design, build, and run data infrastructure, software
          systems, managed data services, and analytics for organisations.
        </p>
        <p>
          This policy is written to meet the Data Protection and Privacy Act, 2019 (the &ldquo;Act&rdquo;) and the Data
          Protection and Privacy Regulations, 2021 of Uganda. It covers two things: personal data we collect about you
          through {company.site} and in our own business, and personal data we handle on behalf of the organisations we
          work for.
        </p>
        <p>
          Our products have their own privacy notices that apply when you use them
          {productContacts.map((p) => (
            <span key={p.site}>
              {' '}— for {p.name}, see <a href={`https://${p.site}/privacy`} target="_blank" rel="noopener noreferrer">{p.site}/privacy</a>{' '}
              or email <a href={`mailto:${p.email}`}>{p.email}</a>
            </span>
          ))}
          .
        </p>
      </>
    ),
  },
  {
    id: 'data-we-collect',
    title: 'Personal data we collect',
    content: (
      <>
        <p>We collect only what is needed to work with you and to run this website:</p>
        <ul>
          <li><strong>Contact and account details</strong> — such as your name, email address, phone number, organisation, and, if you create an account, a password stored only as a secure hash.</li>
          <li><strong>What you send us</strong> — messages, requests, feedback, and any documents you choose to upload.</li>
          <li><strong>Technical data</strong> — such as IP address, browser type, and request logs, used to keep the website available and secure.</li>
        </ul>
        <p>
          We do not ask for sensitive personal data (such as health, religious or political beliefs, or financial
          information) through this website. Please do not include it in messages or documents.
        </p>
      </>
    ),
  },
  {
    id: 'client-data',
    title: 'Data we handle for our clients',
    content: (
      <>
        <p>
          When an organisation engages us to build or manage its data systems, that organisation remains the data
          controller and we act as its data processor. In that role we:
        </p>
        <ul>
          <li>process client data only on the client&rsquo;s documented instructions and for the work agreed in our contract;</li>
          <li><strong>never</strong> use client data for our own purposes — we do not sell it, use it for advertising, combine it with other clients&rsquo; data, or use it to build or train our own products without written permission;</li>
          <li>keep it confidential and limit access to the people working on that engagement;</li>
          <li>store it in locations the client has approved, and protect it with the measures described in <a href="#security">How we protect data</a>;</li>
          <li>notify the client without undue delay of any breach affecting its data; and</li>
          <li>return or securely delete the data when the engagement ends, unless the law requires us to keep it.</li>
        </ul>
        <p>
          If you are an individual whose data is held by one of our clients, please contact that organisation first to
          exercise your rights. We will help them respond.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How we use it and our lawful basis',
    content: (
      <>
        <p>Under the Act we process personal data only for a specific, lawful purpose:</p>
        <ul>
          <li><strong>Responding to you</strong> — answering messages and requests, arranging consultations, and acting on feedback. Basis: your consent and steps you ask us to take before entering a contract.</li>
          <li><strong>Providing our services</strong> — delivering and managing the work our clients engage us for. Basis: performance of a contract.</li>
          <li><strong>Running your account</strong> — signing you in and showing your activity. Basis: performance of our agreement with you.</li>
          <li><strong>Security and legal duties</strong> — preventing abuse, keeping records we are required to keep, and responding to lawful requests. Basis: legal obligation and our legitimate interest in a secure service.</li>
        </ul>
        <p>
          We do not sell personal data, use it for advertising, or make decisions about you based solely on automated
          processing. We will only send marketing emails if you ask us to, and you can opt out at any time.
        </p>
      </>
    ),
  },
  {
    id: 'consent',
    title: 'Consent',
    content: (
      <p>
        By submitting a form you consent to us processing the data in it for the purpose described. You may withdraw
        consent at any time by emailing {mail}. Withdrawing consent does not affect processing already carried out, and we
        may be unable to continue helping you without the data.
      </p>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share data with',
    content: (
      <>
        <p>
          We share personal data only with carefully selected service providers — such as hosting, database, email, and
          file-storage providers — that process it on our instructions and under written confidentiality and security
          obligations.
        </p>
        <p>
          Within {company.tradingName}, access is limited to staff who need it for their role. We may disclose data where
          required by Ugandan law, a court order, or a lawful request from a public authority.
        </p>
      </>
    ),
  },
  {
    id: 'transfers',
    title: 'Storage and transfers outside Uganda',
    content: (
      <p>
        Some of our providers store or process data on servers outside Uganda. As required by the Act, we only transfer
        personal data where the recipient country or provider offers protection at least equivalent to the Act — for
        example through contractual data protection commitments — or where you have consented to the transfer.
      </p>
    ),
  },
  {
    id: 'security',
    title: 'How we protect data',
    content: (
      <>
        <p>
          We use appropriate technical and organisational measures, including encrypted connections (HTTPS), hashed
          passwords, role-based access with row-level security in our database, and access limited to authorised staff.
        </p>
        <p>
          If a data breach puts your personal data at risk, we will notify the Personal Data Protection Office as required by
          the Act and inform affected individuals without undue delay.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep data',
    content: (
      <ul>
        <li><strong>Accounts</strong> — until you ask us to delete your account.</li>
        <li><strong>Messages, requests, and documents you send us</strong> — only as long as needed for the purpose you sent them, and no longer than 24 months after our last interaction unless they become part of an engagement.</li>
        <li><strong>Client data</strong> — as set out in the client&rsquo;s contract, then returned or securely deleted.</li>
        <li><strong>Records required by law</strong> — for the period the law requires.</li>
      </ul>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    content: (
      <>
        <p>Under the Data Protection and Privacy Act, 2019 you have the right to:</p>
        <ul>
          <li>be informed about how your data is used;</li>
          <li>access the personal data we hold about you and obtain a copy;</li>
          <li>have inaccurate, incomplete, or outdated data corrected;</li>
          <li>have data deleted or destroyed where we are no longer authorised to keep it;</li>
          <li>object to, or ask us to stop, processing that causes you unwarranted harm;</li>
          <li>stop the use of your data for direct marketing;</li>
          <li>not be subject to decisions based solely on automated processing; and</li>
          <li>withdraw consent at any time.</li>
        </ul>
        <p>
          To exercise any right, email {mail}. We may need to verify your identity first, and we will respond within 30 days.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    content: (
      <p>
        We use only strictly necessary cookies — mainly the session cookie that keeps you signed in. We do not use
        advertising, analytics, or cross-site tracking cookies. If this changes, we will update this policy and ask for
        your consent where required.
      </p>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    content: (
      <p>
        This website is intended for adults and organisations. We do not knowingly collect personal data from anyone under
        18 without the consent of a parent or guardian, as required by the Act. If you believe a child has given us their
        data, contact us and we will delete it.
      </p>
    ),
  },
  {
    id: 'complaints',
    title: 'Complaints',
    content: (
      <p>
        If you have a concern, please contact us first at {mail} so we can put it right. You also have the right to
        complain to the Personal Data Protection Office (PDPO) of Uganda, established under the National Information
        Technology Authority – Uganda (NITA-U).
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    content: (
      <p>
        We may update this policy. We will change the effective date above and, for material changes, tell account holders
        by email before they take effect. See also our <Link href="/terms">Terms of Service</Link>.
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

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      summary={`This policy explains what personal data ${company.tradingName} collects through ${company.site}, why we collect it, who we share it with, and the rights you have under Ugandan law.`}
      effectiveDate={legalEffectiveDate}
      sections={sections}
    />
  );
}
