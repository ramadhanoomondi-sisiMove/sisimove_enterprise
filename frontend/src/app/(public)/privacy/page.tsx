import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Privacy Policy | sisiMove',
  description:
    'How sisiMove collects, uses, stores, shares and protects personal data across its journey marketplace.',
};

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-28 space-y-3 border-b border-[var(--border-subtle)] pb-7 last:border-0 last:pb-0"
    >
      <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)] sm:text-xl">
        {title}
      </h2>
      <div className="space-y-4 text-sm leading-7 text-[var(--foreground-secondary)] sm:text-[0.9375rem]">
        {children}
      </div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-[var(--brand)]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const sections = [
  ['overview', '1. About this Privacy Policy'],
  ['controller', '2. Who is responsible for your personal data'],
  ['data-we-collect', '3. Personal data we collect'],
  ['sensitive-data', '4. Identity and sensitive personal data'],
  ['sources', '5. How we obtain personal data'],
  ['purposes', '6. Why we use personal data'],
  ['lawful-basis', '7. Lawful bases for processing'],
  ['marketplace-sharing', '8. Sharing information between journey participants'],
  ['service-providers', '9. Service providers and other recipients'],
  ['international', '10. International transfers'],
  ['payments', '11. Payments and financial information'],
  ['communications', '12. Messages, support and notifications'],
  ['location', '13. Device and location information'],
  ['security', '14. Data security'],
  ['retention', '15. Data retention'],
  ['rights', '16. Your data protection rights'],
  ['children', '17. Children and age restrictions'],
  ['cookies', '18. Cookies and similar technologies'],
  ['changes', '19. Changes to this Privacy Policy'],
  ['contact', '20. Contact and complaints'],
] as const;

export default function PrivacyPage() {
  return (
    <main className="page-shell bg-[var(--background-brand)] py-6 sm:py-10 lg:py-14">
      <div className="page-container max-w-7xl">
        <div className="mb-6 flex items-center justify-between gap-4 px-1">
          <Link
            href="/"
            aria-label="sisiMove home"
            className="text-lg font-extrabold tracking-tight text-[var(--foreground)]"
          >
            sisi<span className="text-[var(--brand)]">Move</span>
          </Link>
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--foreground-muted)]">
            Legal information
          </span>
        </div>

        <article className="overflow-hidden rounded-[var(--radius-2xl)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-md)]">
          <header className="border-b border-[var(--border)] bg-[var(--background)] p-6 sm:p-8 lg:p-10">
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--brand)]"
                  />
                  sisiMove legal
                </p>
                <h1 className="max-w-3xl text-balance text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
                  Privacy Policy
                </h1>
                <p className="max-w-3xl text-pretty text-base leading-7 text-[var(--foreground-secondary)] sm:text-lg">
                  This Policy explains how sisiMove handles personal data when
                  you use our technology marketplace connecting passengers
                  with independent journey providers.
                </p>
              </div>

              <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--background-subtle)] p-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                    Document version
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
                    1.0.0
                  </dd>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--background-subtle)] p-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                    Effective date
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
                    [INSERT EFFECTIVE DATE]
                  </dd>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--background-subtle)] p-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                    Last updated
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
                    [INSERT DATE]
                  </dd>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--background-subtle)] p-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                    Data controller
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
                    [INSERT LEGAL ENTITY NAME]
                  </dd>
                </div>
              </dl>

              <div className="surface-muted p-4 text-sm leading-6 text-[var(--foreground-secondary)]">
                <strong className="text-[var(--foreground)]">
                  Publication note:
                </strong>{' '}
                Before publication, identify the correct legal data controller,
                add its registered contact details, confirm the service
                providers and international data-transfer arrangements, and
                complete the effective-date placeholders. Do not publish
                unverified retention periods or supplier names.
              </div>
            </div>
          </header>

          <nav
            aria-label="Privacy Policy contents"
            className="border-b border-[var(--border)] bg-[var(--background-subtle)] px-6 py-6 sm:px-8 lg:px-10"
          >
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[var(--foreground-muted)]">
              On this page
            </h2>
            <ol className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
              {sections.map(([id, title]) => (
                <li key={id}>
                  <a
                    className="inline-flex text-[var(--foreground-secondary)] underline-offset-4 transition-colors hover:text-[var(--brand)] hover:underline"
                    href={`#${id}`}
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-8 px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
            <Section id="overview" title="1. About this Privacy Policy">
              <p>
                This Privacy Policy describes how sisiMove collects, uses,
                stores, discloses and otherwise processes personal data when
                people access or use our website, applications and related
                platform services.
              </p>
              <p>
                sisiMove is a technology marketplace that helps passengers
                discover and book journeys published by independent journey
                providers. This Policy applies to passengers, providers,
                visitors, people who contact support and other individuals
                whose personal data we process in connection with the
                platform.
              </p>
              <p>
                We handle personal data in accordance with applicable Kenyan
                data protection law, including the Data Protection Act, 2019
                and applicable regulations. This Policy should be read
                together with the sisiMove Terms and Conditions.
              </p>
            </Section>

            <Section id="controller" title="2. Who is responsible for your personal data">
              <p>
                The data controller is the person or legal entity that
                determines the purposes and means of processing personal data.
                The controller responsible for sisiMove must be identified
                accurately in the details below before this Policy is
                published.
              </p>
              <address className="not-italic space-y-1 rounded-xl bg-[var(--background-subtle)] p-4">
                <p>
                  <strong className="text-[var(--foreground)]">
                    Data controller:
                  </strong>{' '}
                  [INSERT REGISTERED LEGAL ENTITY OR CONTROLLER NAME]
                </p>
                <p>
                  <strong className="text-[var(--foreground)]">Address:</strong>{' '}
                  [INSERT REGISTERED BUSINESS ADDRESS]
                </p>
                <p>
                  <strong className="text-[var(--foreground)]">Email:</strong>{' '}
                  [INSERT PRIVACY CONTACT EMAIL]
                </p>
                <p>
                  <strong className="text-[var(--foreground)]">Support:</strong>{' '}
                  [INSERT SUPPORT CONTACT DETAILS]
                </p>
              </address>
              <p>
                The proposed name SisiMove Technologies Limited must not be
                treated as the controller&apos;s registered legal name unless
                and until the entity has been incorporated and the relevant
                controller details have been confirmed. Where another person
                or entity is legally responsible for a particular processing
                activity, that responsibility should be explained in the
                relevant notice or arrangement.
              </p>
            </Section>

            <Section id="data-we-collect" title="3. Personal data we collect">
              <p>
                The categories of personal data processed depend on how you
                use sisiMove and which features you access. They may include:
              </p>
              <BulletList
                items={[
                  'Identity and profile information, such as your name, profile photograph, date of birth where required, and account profile details.',
                  'Contact information, such as your telephone number, email address and communication preferences.',
                  'Account and security information, such as authentication records, password hashes, session information, device records, verification status and security events.',
                  'Journey and booking information, such as origin, destination, route, departure details, seat quantities, booking status, passenger and provider associations, and journey preferences.',
                  'Provider and vehicle information, such as driving licence verification details, vehicle registration, make, model, colour, capacity and vehicle photographs.',
                  'Payment and financial records, such as payment status, transaction references, booking charges, platform fees, refunds, holds, releases, settlements, withdrawals and transaction history.',
                  'Communications and support information, such as messages, notifications, complaints, dispute descriptions, support correspondence and attachments you submit.',
                  'Trust and platform activity information, such as ratings, reviews, verification outcomes, trust events, reports and records needed to investigate misuse.',
                  'Technical information, such as IP address, browser or application details, device information, operating system, diagnostic events and access logs.',
                ]}
              />
              <p>
                We seek to collect information that is relevant and necessary
                for the purposes described in this Policy. The information
                actually collected may change as platform features evolve.
              </p>
            </Section>

            <Section id="sensitive-data" title="4. Identity and sensitive personal data">
              <p>
                Some verification materials may contain sensitive personal
                data or information requiring additional protection. Depending
                on the verification process, these materials may include
                government-issued identity documents, driving licence
                information, photographs or other evidence used to verify
                identity and provider eligibility.
              </p>
              <p>
                We use such information only for specified and lawful
                verification, safety, fraud-prevention, legal-compliance or
                related purposes, and apply additional safeguards where
                required by law. We do not ask users to submit sensitive
                information merely because it might be useful.
              </p>
              <p>
                Do not submit another person&apos;s identity document,
                photograph or private information unless you are legally
                authorized to do so and the platform specifically requires it.
              </p>
            </Section>

            <Section id="sources" title="5. How we obtain personal data">
              <p>We may obtain personal data:</p>
              <BulletList
                items={[
                  'Directly from you when you register, create or update a profile, publish a journey, make a booking, communicate, submit verification material or contact support.',
                  'From other platform participants when they provide information necessary for a shared journey, report an issue or submit a rating or complaint about an interaction.',
                  'Automatically from your use of the platform, including technical logs, session and device information, and records of actions performed.',
                  'From payment, identity-verification, communication or other service providers where they support a requested platform operation and are permitted to provide the information.',
                  'From public authorities or other lawful sources where necessary for a permitted verification, safety, fraud-prevention or legal-compliance purpose.',
                ]}
              />
              <p>
                Where personal data is obtained from another source, we will
                provide information about the processing as required by
                applicable law.
              </p>
            </Section>

            <Section id="purposes" title="6. Why we use personal data">
              <p>We may process personal data for the following purposes:</p>
              <BulletList
                items={[
                  'Create and administer user accounts, authenticate users and maintain account security.',
                  'Verify identity and provider eligibility, manage trust features and reduce impersonation or fraud.',
                  'Enable journey discovery, publication, booking, participant coordination, boarding and journey completion.',
                  'Process payment instructions, payment authorization, holds, releases, captures, refunds, provider settlements and withdrawals.',
                  'Calculate and disclose applicable platform fees and maintain accurate financial records.',
                  'Send essential service messages, booking updates, security alerts, support responses and notifications.',
                  'Receive and investigate complaints, completion disputes, safety reports, suspected fraud and violations of platform rules.',
                  'Maintain, troubleshoot, secure and improve platform functionality and service reliability.',
                  'Meet legal, regulatory, accounting, tax, audit and law-enforcement obligations where applicable.',
                  'Protect the rights, property, safety and legitimate interests of users, the platform and other affected persons.',
                ]}
              />
              <p>
                We will not use personal data for a materially different
                purpose unless the new purpose is compatible with the original
                purpose or we have another lawful basis and provide any notice
                required by law.
              </p>
            </Section>

            <Section id="lawful-basis" title="7. Lawful bases for processing">
              <p>
                We process personal data only where a lawful basis applies.
                Depending on the activity and circumstances, this may include:
              </p>
              <BulletList
                items={[
                  'Performance of a contract or steps requested by you before entering into a contract, such as account registration, booking and journey coordination.',
                  'Compliance with a legal obligation, including applicable financial, regulatory, record-keeping or lawful-authority requirements.',
                  'Your consent, where consent is the appropriate legal basis, including where required for particular optional processing activities.',
                  'Legitimate interests, where permitted by law and where those interests are not overridden by your rights and freedoms. Examples may include platform security, fraud prevention and service improvement.',
                  'Protection of vital interests or another lawful basis recognized by applicable data protection law, where relevant.',
                ]}
              />
              <p>
                Where we rely on consent, you may withdraw it. Withdrawal does
                not affect the lawfulness of processing carried out before
                withdrawal, and some processing may continue where another
                lawful basis applies.
              </p>
            </Section>

            <Section id="marketplace-sharing" title="8. Sharing information between journey participants">
              <p>
                sisiMove may disclose limited information to passengers and
                providers who are participants in the same journey where that
                information is reasonably necessary to arrange, coordinate or
                complete the journey.
              </p>
              <p>
                Depending on the booking and platform features, this may
                include names or profile details, relevant contact details,
                journey and booking information, participant status and
                information needed for pickup or other journey coordination.
              </p>
              <p>
                Participant information is not a public directory. Users must
                not copy, publish, sell or use another participant&apos;s
                information for unrelated marketing, harassment, surveillance
                or other unauthorized purposes. Access should be limited to
                the journey-related purpose for which it is provided.
              </p>
            </Section>

            <Section id="service-providers" title="9. Service providers and other recipients">
              <p>
                We may share personal data with carefully selected recipients
                where necessary for the purposes in this Policy and subject to
                appropriate safeguards. These recipients may include:
              </p>
              <BulletList
                items={[
                  'Cloud hosting, infrastructure, database, storage, backup and security providers.',
                  'Payment processors, mobile-money services, banks and financial transaction partners.',
                  'Identity and provider-verification services.',
                  'Email, SMS, push-notification and communications providers.',
                  'Customer support, analytics, diagnostics and platform maintenance providers.',
                  'Professional advisers, auditors, insurers and other service providers acting under appropriate confidentiality and data-protection obligations.',
                  'Courts, regulators, law-enforcement bodies or other authorities where disclosure is legally required or otherwise permitted.',
                ]}
              />
              <p>
                We do not sell personal data to advertisers. We do not disclose
                personal data to a recipient merely because it requests it.
                Access must be limited to what is necessary for the relevant
                purpose.
              </p>
              <p>
                The specific providers and their roles should be identified in
                our internal data-processing records and, where required,
                disclosed to users. This Policy does not claim that any
                particular supplier has been appointed unless that
                appointment has been confirmed.
              </p>
            </Section>

            <Section id="international" title="10. International transfers">
              <p>
                Some service providers or infrastructure may process or store
                personal data outside Kenya. The countries and locations used
                depend on the providers actually selected and configured by
                sisiMove.
              </p>
              <p>
                Where personal data is transferred outside Kenya, we will
                comply with applicable Kenyan data-protection requirements,
                including any applicable conditions for cross-border
                transfers, safeguards and user notices. We will not represent
                that data is stored only in Kenya unless that is verified.
              </p>
              <p>
                The locations, recipients and safeguards for international
                transfers must be confirmed and documented before production
                launch.
              </p>
            </Section>

            <Section id="payments" title="11. Payments and financial information">
              <p>
                sisiMove records information needed to coordinate booking
                payments and provider settlements. This may include payment
                references, amounts, transaction status, applicable fees,
                payment authorization and hold records, captures, releases,
                refunds, reversals, settlement amounts and withdrawal
                instructions.
              </p>
              <p>
                Payment details may be handled by the relevant payment
                provider. We do not intend to store full payment-card
                credentials unless a specific, secure and legally reviewed
                payment arrangement requires it. Payment providers may process
                data under their own privacy notices and legal obligations.
              </p>
              <p>
                Financial records may be retained where necessary to complete
                transactions, resolve disputes, prevent fraud, meet
                accounting or legal obligations and maintain an accurate
                transaction history.
              </p>
            </Section>

            <Section id="communications" title="12. Messages, support and notifications">
              <p>
                We process messages, support requests, complaints, attachments
                and notification records to provide platform services,
                coordinate journeys, respond to users and investigate
                relevant issues.
              </p>
              <p>
                Authorized personnel may access relevant communications where
                reasonably necessary for support, safety, fraud prevention,
                dispute resolution, platform security or legal compliance.
                Such access should be role-limited, purpose-limited and
                recorded where appropriate.
              </p>
              <p>
                Essential service communications may be sent even if you
                opt out of optional promotional messages. You may manage
                optional notification preferences through available settings
                or by contacting us.
              </p>
            </Section>

            <Section id="location" title="13. Device and location information">
              <p>
                We may process technical information such as IP address,
                device identifiers, browser or application type, operating
                system, access logs and diagnostic information to operate and
                secure the platform.
              </p>
              <p>
                Live GPS tracking is not currently available in this release.
                If location-based functionality is introduced in the future,
                we will provide appropriate information about what location
                data is collected, when it is collected, why it is used, who
                can access it and how users can manage relevant permissions.
              </p>
              <p>
                Do not assume that sisiMove continuously tracks a user&apos;s
                live location.
              </p>
            </Section>

            <Section id="security" title="14. Data security">
              <p>
                We use appropriate technical and organizational measures
                designed to protect personal data against unauthorized access,
                loss, misuse, alteration or disclosure. Measures may include
                access controls, authentication safeguards, encryption where
                appropriate, secure development practices, monitoring,
                backups and staff or contractor confidentiality obligations.
              </p>
              <p>
                No online service or storage system can be guaranteed to be
                completely secure. Users should protect their credentials,
                use secure devices and notify us promptly if they suspect
                unauthorized access to their account.
              </p>
              <p>
                Where a personal data breach occurs, we will assess and
                respond to it in accordance with applicable legal
                requirements, including notification obligations where
                applicable.
              </p>
            </Section>

            <Section id="retention" title="15. Data retention">
              <p>
                We retain personal data only for as long as reasonably
                necessary for the purposes for which it was collected,
                including providing the service, maintaining account and
                transaction records, resolving disputes, preventing fraud,
                meeting legal obligations and establishing or defending legal
                claims.
              </p>
              <p>
                Retention periods may differ by data category. For example,
                identity verification records, financial records, account
                security logs, journey records, support communications and
                dispute evidence may be subject to different operational and
                legal requirements.
              </p>
              <p>
                We have not stated fixed retention periods in this Policy
                because the applicable periods must be confirmed against our
                legal obligations, operational needs and retention schedule.
                When data is no longer required, we will securely delete,
                anonymize or otherwise dispose of it in accordance with
                applicable law.
              </p>
            </Section>

            <Section id="rights" title="16. Your data protection rights">
              <p>
                Subject to applicable law and any lawful limitations, you may
                have the right to:
              </p>
              <BulletList
                items={[
                  'Be informed about the collection and use of your personal data.',
                  'Request access to personal data we hold about you.',
                  'Request correction of inaccurate, incomplete or misleading personal data.',
                  'Request deletion of personal data where the law provides that right.',
                  'Object to or request restriction of certain processing activities where applicable.',
                  'Withdraw consent where processing is based on consent.',
                  'Request portability of personal data where the statutory conditions apply.',
                  'Not be subject to a decision based solely on automated processing where the law provides protection, including applicable rights relating to such decisions.',
                  'Lodge a complaint with the Office of the Data Protection Commissioner in Kenya.',
                ]}
              />
              <p>
                To exercise a right, contact us using the details in section
                20. We may need to verify your identity before acting on a
                request. We will respond within the period required by
                applicable law and explain where a request cannot lawfully be
                fulfilled in full.
              </p>
            </Section>

            <Section id="children" title="17. Children and age restrictions">
              <p>
                sisiMove is intended for people who are at least 18 years old.
                We do not knowingly invite children under 18 to register for
                or use the platform as account holders.
              </p>
              <p>
                If we become aware that personal data has been collected from
                a person under 18 in circumstances where it should not have
                been collected, we will take appropriate steps in accordance
                with applicable law.
              </p>
            </Section>

            <Section id="cookies" title="18. Cookies and similar technologies">
              <p>
                The website or application may use cookies, local storage or
                similar technologies where needed for essential operation,
                security, session management, preference storage, diagnostics
                or other disclosed purposes.
              </p>
              <p>
                Any non-essential cookies or similar technologies that
                require consent will be used only in accordance with
                applicable law and the choices presented to users. The exact
                technologies in use should be reflected in the production
                cookie and tracking configuration.
              </p>
            </Section>

            <Section id="changes" title="19. Changes to this Privacy Policy">
              <p>
                We may update this Policy to reflect changes in our services,
                data practices, technology, legal requirements or user
                protections.
              </p>
              <p>
                Where a change is material, we will take reasonable steps to
                bring it to users&apos; attention and obtain renewed consent
                where required by law. The current version and effective date
                will be displayed on the platform. Previous versions may be
                retained for compliance and audit purposes.
              </p>
            </Section>

            <Section id="contact" title="20. Contact and complaints">
              <p>
                For privacy questions, data-protection requests or complaints,
                contact the data controller using the details below:
              </p>
              <address className="not-italic space-y-1 rounded-xl bg-[var(--background-subtle)] p-4">
                <p>
                  <strong className="text-[var(--foreground)]">
                    Data controller:
                  </strong>{' '}
                  [INSERT LEGAL ENTITY OR CONTROLLER NAME]
                </p>
                <p>
                  <strong className="text-[var(--foreground)]">Address:</strong>{' '}
                  [INSERT REGISTERED ADDRESS]
                </p>
                <p>
                  <strong className="text-[var(--foreground)]">Privacy email:</strong>{' '}
                  [INSERT PRIVACY CONTACT EMAIL]
                </p>
                <p>
                  <strong className="text-[var(--foreground)]">Support:</strong>{' '}
                  [INSERT SUPPORT CONTACT DETAILS]
                </p>
              </address>
              <p>
                You may also lodge a complaint with the Office of the Data
                Protection Commissioner in Kenya. Contacting sisiMove first
                may help us understand and address your concern, but it does
                not remove any right you have to approach the regulator.
              </p>
            </Section>
          </div>

          <footer className="border-t border-[var(--border)] bg-[var(--background-subtle)] px-6 py-5 text-center text-xs leading-6 text-[var(--foreground-muted)] sm:px-8">
            <p className="font-semibold text-[var(--foreground-secondary)]">
              sisiMove Privacy Policy
            </p>
            <p>
              Version 1.0.0 · Please review this Policy before using the
              platform.
            </p>
            <p className="mt-2">
              <Link
                href="/terms"
                className="font-medium text-[var(--brand)] underline-offset-4 hover:underline"
              >
                Read the Terms and Conditions
              </Link>
            </p>
          </footer>
        </article>
      </div>
    </main>
  );
}
