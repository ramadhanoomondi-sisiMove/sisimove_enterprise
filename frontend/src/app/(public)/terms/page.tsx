import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Terms and Conditions | sisiMove',
  description: 'The terms governing use of the sisiMove journey marketplace.',
};

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-28 space-y-3 border-b border-[var(--border-subtle)] pb-7 last:border-0 last:pb-0">
      <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)] sm:text-xl">{title}</h2>
      <div className="space-y-4 text-sm leading-7 text-[var(--foreground-secondary)] sm:text-[0.9375rem]">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-[var(--brand)]">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

const sections = [
  ['introduction', '1. Introduction and acceptance'],
  ['role-of-sisimove', '2. The role of sisiMove'],
  ['eligibility', '3. Eligibility and registration'],
  ['verification', '4. Identity and provider verification'],
  ['providers-vehicles', '5. Journey providers and vehicle requirements'],
  ['journey-publication', '6. Journey creation and publication'],
  ['pricing', '7. Journey pricing'],
  ['bookings', '8. Bookings and payment authorization'],
  ['fees', '9. sisiMove platform fees'],
  ['boarding', '10. Journey lifecycle and boarding'],
  ['changes', '11. Changes to confirmed journeys'],
  ['contacts', '12. Participant contact information'],
  ['cancellations', '13. Cancellations and refunds'],
  ['completion', '14. Journey completion and confirmation'],
  ['disputes', '15. Completion dispute period'],
  ['settlement', '16. Payment capture and provider settlement'],
  ['withdrawals', '17. Provider withdrawals'],
  ['ratings', '18. Ratings and reviews'],
  ['conduct', '19. User conduct and safety'],
  ['messaging', '20. Messaging and communications'],
  ['complaints', '21. Complaints and dispute resolution'],
  ['accounts', '22. Account restrictions, suspension and closure'],
  ['records', '23. Financial records'],
  ['intellectual-property', '24. Intellectual property'],
  ['availability', '25. Platform availability and maintenance'],
  ['location', '26. Live location and future features'],
  ['liability', '27. Disclaimers and limitation of responsibility'],
  ['indemnity', '28. Indemnity'],
  ['changes-to-terms', '29. Changes to these Terms'],
  ['governing-law', '30. Governing law and jurisdiction'],
  ['contact', '31. Contact information'],
] as const;

export default function TermsPage() {
  return (
    <main className="page-shell bg-[var(--background-brand)] py-6 sm:py-10 lg:py-14">
      <div className="page-container max-w-7xl">
        <div className="mb-6 flex items-center justify-between gap-4 px-1">
          <Link href="/" aria-label="sisiMove home" className="text-lg font-extrabold tracking-tight text-[var(--foreground)]">sisi<span className="text-[var(--brand)]">Move</span></Link>
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--foreground-muted)]">Legal information</span>
        </div>
        <article className="overflow-hidden rounded-[var(--radius-2xl)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-md)]">
        <header className="border-b border-[var(--border)] bg-[var(--background)] p-6 sm:p-8 lg:p-10">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand)]"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--brand)]" /> sisiMove legal</p>
          <h1 className="max-w-3xl text-balance text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">Terms and Conditions</h1>
          <p className="max-w-3xl text-pretty text-base leading-7 text-[var(--foreground-secondary)] sm:text-lg">
            These Terms govern access to and use of sisiMove, a technology marketplace connecting passengers
            with independent journey providers.
          </p>
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--background-subtle)] p-3"><dt className="text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">Document version</dt><dd className="mt-1 text-sm font-medium text-[var(--foreground)]">1.0.0</dd></div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--background-subtle)] p-3"><dt className="text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">Effective date</dt><dd className="mt-1 text-sm font-medium text-[var(--foreground)]">[INSERT EFFECTIVE DATE]</dd></div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--background-subtle)] p-3"><dt className="text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">Last updated</dt><dd className="mt-1 text-sm font-medium text-[var(--foreground)]">[INSERT DATE]</dd></div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--background-subtle)] p-3"><dt className="text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">Legal entity</dt><dd className="mt-1 text-sm font-medium text-[var(--foreground)]">[INSERT REGISTERED LEGAL ENTITY NAME]</dd></div>
          </dl>
          <div className="surface-muted p-4 text-sm leading-6 text-[var(--foreground-secondary)]">
            <strong>Publication note:</strong> Complete the legal entity, address, contact and effective-date
            placeholders before making this page available to users.
          </div>
        </header>

        <nav aria-label="Terms contents" className="border-b border-[var(--border)] bg-[var(--background-subtle)] px-6 py-6 sm:px-8 lg:px-10">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[var(--foreground-muted)]">Contents</h2>
          <ol className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {sections.map(([id, title]) => (
              <li key={id}><a className="inline-flex text-[var(--foreground-secondary)] underline-offset-4 transition-colors hover:text-[var(--brand)] hover:underline" href={`#${id}`}>{title}</a></li>
            ))}
          </ol>
        </nav>

        <div className="space-y-8 px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
          <Section id="introduction" title="1. Introduction and acceptance">
            <p>Welcome to sisiMove. These Terms and Conditions (&quot;Terms&quot;) govern your access to and use of the sisiMove website, mobile applications, platform services and related features.</p>
            <p>sisiMove is a technology marketplace that connects passengers with independent journey providers. The platform facilitates journey discovery, journey creation, bookings, participant communication, boarding records, journey completion, payment coordination and provider settlements.</p>
            <p>By creating an account or using sisiMove, you agree to these Terms and our Privacy Policy. You must separately accept the Terms and Privacy Policy during registration. If you do not agree, you must not register or use the platform.</p>
          </Section>

          <Section id="role-of-sisimove" title="2. The role of sisiMove">
            <p>sisiMove operates as a technology marketplace and intermediary platform. It does not itself operate vehicles or physically provide the transportation services offered by independent journey providers.</p>
            <p>Independent providers are responsible for offering and delivering their transportation services. sisiMove provides technology that enables users to discover and publish journeys, make bookings, communicate, record boarding and completion, coordinate payments and settlements, and submit ratings, complaints and disputes.</p>
            <p>A booking facilitated through sisiMove creates a service arrangement between the relevant passenger and independent provider. The provider remains responsible for delivering the transportation service. sisiMove does not guarantee that every published journey will be available, completed or free from disruption.</p>
          </Section>

          <Section id="eligibility" title="3. Eligibility and registration">
            <p>You must be at least 18 years old to register for and use sisiMove. You agree to provide accurate registration information, use your own identity and contact details, maintain accurate profile information, protect your login credentials and promptly report suspected unauthorized access.</p>
            <p>You must not create duplicate, fraudulent or misleading accounts or use another person&apos;s identity. You are responsible for activity carried out through your account, subject to applicable law and security incidents outside your reasonable control.</p>
            <p>Registration does not automatically authorize you to operate as a verified journey provider. Provider access is subject to the applicable verification and approval process.</p>
          </Section>

          <Section id="verification" title="4. Identity and provider verification">
            <p>sisiMove may require identity and contact verification to establish user accountability and platform trust. Journey providers must submit a valid driving licence for verification.</p>
            <p>Verification may include identity information, profile photographs, government-issued identification, driving licence information, contact details and other information reasonably required for platform verification.</p>
            <p>Verification does not guarantee a user&apos;s character, conduct, competence or future behaviour. sisiMove&apos;s verification process is not vehicle certification, a roadworthiness inspection or regulatory approval.</p>
          </Section>

          <Section id="providers-vehicles" title="5. Journey providers and vehicle requirements">
            <p>Providers may publish journeys using vehicles they own or vehicles they are lawfully authorized to use. A provider using a vehicle they do not own must have the owner&apos;s permission or other lawful authority.</p>
            <p>When creating a journey, providers must submit accurate vehicle information, including applicable details such as:</p>
            <BulletList items={['Vehicle make and model.','Registration number.','Vehicle year and colour, where requested.','Passenger capacity.','Accurate and representative vehicle photographs.','Other information requested by sisiMove.']} />
            <p>Providers must not upload false, misleading, stolen or unauthorized vehicle images or information.</p>
            <p>Providers are independently responsible for complying with all applicable laws governing their driving and transportation activities, including licensing, road-safety, insurance and vehicle requirements. The fact that sisiMove may not require insurance or vehicle inspection documents during platform onboarding does not exempt providers from their legal obligations.</p>
          </Section>

          <Section id="journey-publication" title="6. Journey creation and publication">
            <p>Providers may publish journeys by supplying the information requested by the platform. This may include origin and destination, route and waypoints, departure and expected arrival information, available passenger capacity, journey price, vehicle details and photographs, and journey preferences.</p>
            <p>Providers must ensure published information is accurate and update it where necessary in accordance with these Terms. sisiMove may reject, remove, restrict or request corrections to listings that are misleading, unlawful, unsafe or inconsistent with platform requirements.</p>
          </Section>

          <Section id="pricing" title="7. Journey pricing">
            <p>Providers are responsible for setting their own journey prices. Providers must enter accurate and honest prices and must not misrepresent the cost of a journey.</p>
            <p>Before confirming a booking, the passenger must be shown the applicable journey price, sisiMove booking fee and total payable amount. No undisclosed sisiMove platform charge may be added to a transaction.</p>
          </Section>

          <Section id="bookings" title="8. Bookings and payment authorization">
            <p>A passenger may book an available journey through sisiMove. A booking may be subject to availability, provider acceptance, payment authorization and other applicable platform requirements.</p>
            <p>The platform records booking information, including relevant journey details, passenger information, seat quantities, pricing and payment status. Where a payment is authorized or held, the provider may see expected proceeds as pending. Pending amounts are not necessarily available for withdrawal.</p>
            <p>Payment authorization, holding, capture, release, refund and settlement are separate financial operations. A payment authorization or hold does not by itself mean that the provider has received settled funds.</p>
          </Section>

          <Section id="fees" title="9. sisiMove platform fees">
            <h3 className="font-semibold text-[var(--foreground)]">9.1 Passenger booking fee</h3>
            <p>The passenger may be charged a booking fee not exceeding <strong>5%</strong> of the applicable booking-fee calculation base. The applicable fee and total payable amount must be disclosed before payment confirmation.</p>
            <h3 className="font-semibold text-[var(--foreground)]">9.2 Provider settlement commission</h3>
            <p>The provider may be charged a settlement commission not exceeding <strong>10%</strong> of the applicable settlement calculation base. The applicable commission must be disclosed to the provider before settlement is processed.</p>
            <h3 className="font-semibold text-[var(--foreground)]">9.3 Payment-provider charges</h3>
            <p>Users are responsible for transaction charges imposed by third-party payment providers, banks or mobile-money services in connection with their own transactions. sisiMove does not add a separate withdrawal processing fee. Third-party charges are distinct from sisiMove platform fees.</p>
          </Section>

          <Section id="boarding" title="10. Journey lifecycle and boarding">
            <p>sisiMove records the journey lifecycle through available platform functionality, including journey creation and publication, booking, boarding initiation and participant records, boarding confirmation and no-show records where applicable, journey commencement, completion requests and confirmations, and payment and settlement records.</p>
            <p>Users must provide truthful boarding and participation information. Providers must not falsely record a passenger as boarded, absent, withdrawn or removed. Passengers must not falsely represent whether they participated in a journey.</p>
            <p>Journey and boarding records may be considered when resolving cancellations, no-shows, completion disputes and other complaints.</p>
          </Section>

          <Section id="changes" title="11. Changes to confirmed journeys">
            <p>A provider may change the departure time of a confirmed journey only where the change is made more than 24 hours before the originally scheduled departure. A departure-time change must not be made within the final 24 hours before the originally scheduled departure.</p>
            <p>Other essential journey details, including destination, published route and journey price, must not be unilaterally changed after confirmation.</p>
            <p>Participants may communicate directly and make additional arrangements where they choose. An off-platform arrangement is not automatically reflected in sisiMove&apos;s booking records and is not automatically covered by sisiMove&apos;s booking payment, refund or dispute-resolution processes. The original platform booking and transaction records remain relevant to platform review.</p>
          </Section>

          <Section id="contacts" title="12. Participant contact information">
            <p>sisiMove may make relevant contact information available to participants within the context of a shared journey to facilitate legitimate journey-related communication.</p>
            <p>Contact details are not a public directory and must not be collected, shared or used for unrelated purposes, harassment, unsolicited marketing or other misuse. Users must respect the privacy and communication preferences of other participants.</p>
          </Section>

          <Section id="cancellations" title="13. Cancellations and refunds">
            <h3 className="font-semibold text-[var(--foreground)]">13.1 Cancellation at least 24 hours before departure</h3>
            <p>A passenger who cancels at least 24 hours before the scheduled departure qualifies for a full refund of the applicable booking payment.</p>
            <h3 className="font-semibold text-[var(--foreground)]">13.2 Cancellation less than 24 hours before departure</h3>
            <p>A cancellation made after the standard cancellation window closes is not automatically eligible for a refund. Such cases are assessed individually, taking account of the circumstances and available evidence.</p>
            <h3 className="font-semibold text-[var(--foreground)]">13.3 Exceptional circumstances</h3>
            <p>sisiMove may consider illness, accidents, emergencies, family emergencies, severe weather or other reasonable circumstances. Passengers and providers may be asked to provide relevant information or evidence.</p>
            <h3 className="font-semibold text-[var(--foreground)]">13.4 Provider cancellations</h3>
            <p>Where a provider cancels a confirmed journey, sisiMove will review the circumstances and determine the appropriate passenger refund and other applicable adjustments. Passenger protection will be considered.</p>
            <h3 className="font-semibold text-[var(--foreground)]">13.5 No-shows</h3>
            <p>No-show cases are assessed using available records, including boarding information, participant activity, communications and other relevant evidence. A no-show does not automatically establish entitlement to a refund or forfeiture of funds.</p>
            <h3 className="font-semibold text-[var(--foreground)]">13.6 Refund processing</h3>
            <p>Approved refunds are processed through applicable payment arrangements. The time required for a refund to appear may depend on the relevant payment provider or financial institution.</p>
          </Section>

          <Section id="completion" title="14. Journey completion and confirmation">
            <p>The ordinary completion and settlement process requires confirmation from both the provider and at least one passenger associated with the journey.</p>
            <p>The provider must record completion and confirm that the transportation service was delivered. sisiMove will contact at least one passenger to request confirmation.</p>
            <p>Where the passenger does not respond, sisiMove will make multiple contact attempts during a period of up to 24 hours following the provider&apos;s completion confirmation. If the passenger remains unreachable after that period, the matter will be escalated to an authorized administrator for review.</p>
            <p>Contact attempts and outcomes may be recorded. A failure to respond is not itself passenger confirmation. An administrator may review available evidence and make a documented decision about unresolved completion. The decision must not be based on silence alone.</p>
          </Section>

          <Section id="disputes" title="15. Completion dispute period">
            <p>Once the provider and at least one passenger have confirmed completion, a <strong>24-hour passenger dispute period</strong> begins.</p>
            <p>During this period, an eligible passenger may raise a completion dispute through sisiMove. A dispute may concern a journey not being completed, a passenger or provider not travelling, the wrong destination, early termination, a safety issue or another relevant completion concern.</p>
            <p>If no dispute is raised within the 24-hour period, the ordinary payment capture and provider settlement process may proceed, subject to applicable financial and operational checks.</p>
            <p>Where a dispute is raised within the permitted period, the relevant funds may remain held pending review and resolution.</p>
          </Section>

          <Section id="settlement" title="16. Payment capture and provider settlement">
            <p>Following successful service delivery and the applicable completion confirmation and dispute process, sisiMove may proceed with payment capture and provider settlement.</p>
            <p>The provider&apos;s expected earnings may remain pending until settlement is completed. The settlement amount reflects applicable deductions, including sisiMove&apos;s settlement commission and other properly disclosed and authorized adjustments.</p>
            <p>A settlement may be delayed, held, reversed or adjusted where a legitimate dispute, failed transaction, legal obligation or security concern requires it.</p>
          </Section>

          <Section id="withdrawals" title="17. Provider withdrawals">
            <p>Providers may request withdrawals of available and settled earnings to an eligible registered M-PESA number or bank account. Only amounts shown as available for withdrawal may be requested. Pending, held or disputed amounts are not available for withdrawal.</p>
            <p>sisiMove may apply reasonable verification and security checks before processing a withdrawal. Payment-provider charges are payable by the user and are separate from sisiMove platform fees. Every withdrawal should be reflected in the user&apos;s transaction history with its relevant status and reference.</p>
          </Section>

          <Section id="ratings" title="18. Ratings and reviews">
            <p>Ratings and reviews are permitted only after a journey has been completed. Passengers may rate providers, and providers may rate passengers, subject to platform functionality.</p>
            <p>Ratings must relate to genuine journey experiences. Users must not purchase or sell ratings, manipulate ratings, threaten another user to obtain a rating, submit fraudulent reviews, or use reviews to harass or disclose another person&apos;s private information.</p>
            <p>sisiMove may moderate or remove ratings and reviews that violate these Terms or applicable law. Cancelled journeys and no-shows do not qualify for journey ratings.</p>
          </Section>

          <Section id="conduct" title="19. User conduct and safety">
            <p>Users must behave lawfully, honestly and respectfully. Prohibited conduct includes harassment, threats, intimidation, violence, unlawful discrimination, fraud, impersonation, identity misuse, illegal activities, deliberate property damage, false bookings, no-show manipulation, misuse of contact information, unlawful content and interference with platform security.</p>
            <p>Providers may refuse boarding where a passenger violates platform rules or presents a reasonable safety concern. The provider must record the reason through sisiMove where that functionality is available.</p>
            <p>A refusal must not be based on unlawful discrimination, retaliation or arbitrary treatment. The affected passenger may submit a complaint for review.</p>
          </Section>

          <Section id="messaging" title="20. Messaging and communications">
            <p>Users may use sisiMove messaging for legitimate journey-related communication. Users must not use messaging to threaten, harass, defraud, impersonate, distribute unlawful material or conduct prohibited activities.</p>
            <p>Authorized administrators may review relevant platform messages where reasonably necessary to investigate booking or payment disputes, safety incidents, harassment, threats, fraud, suspected violations of these Terms or legal obligations. Access must be limited to authorized personnel and legitimate purposes, subject to the Privacy Policy and applicable law.</p>
          </Section>

          <Section id="complaints" title="21. Complaints and dispute resolution">
            <p>Users may submit complaints and disputes through the sisiMove application. Where supported, the process may include a complaint reference number, issue description, supporting messages, photographs and documents, relevant booking and transaction information, progress updates and a recorded outcome.</p>
            <p>Initial service targets are:</p>
            <BulletList items={['Complaint acknowledgement: within 24 hours.','Initial review: within 48 hours.','Target resolution: within five business days.']} />
            <p>Complex cases may require additional time. Where reasonably practicable, users will be informed of the reason for delay and the revised expected timeline. These are service targets, not guarantees that every matter will be resolved within those periods. Users may request further review through the support process.</p>
          </Section>

          <Section id="accounts" title="22. Account restrictions, suspension and closure">
            <p>sisiMove may restrict, suspend or close an account where reasonably necessary due to suspected fraud, safety concerns, identity or verification misrepresentation, repeated violations, unlawful activity, abuse of platform functionality, or security or regulatory requirements.</p>
            <p>Restrictions may be temporary or permanent depending on the circumstances. Users will generally be informed of the reason, subject to security, investigative and legal limitations. Users may appeal restrictions or suspensions through the sisiMove support system. Appeals must be reviewed by an authorized administrator and the outcome recorded.</p>
            <p>Users may request account closure through sisiMove. Account closure does not automatically cancel outstanding bookings, disputes, refunds, withdrawals, financial obligations or other unresolved matters.</p>
          </Section>

          <Section id="records" title="23. Financial records">
            <p>Users may access their available financial transaction history and download transaction statements through platform functionality. Financial records may include journey prices, passenger booking fees, provider settlement commissions, payment authorizations, held and released amounts, captured payments, refunds and reversals, settlements, withdrawals, transaction references and statuses.</p>
            <p>Records are subject to the Privacy Policy and applicable legal retention requirements.</p>
          </Section>

          <Section id="intellectual-property" title="24. Intellectual property">
            <p>sisiMove retains ownership of its platform software, source code, branding, trademarks, designs, interfaces, documentation and other proprietary materials, except where rights belong to another party.</p>
            <p>Users retain ownership of content they upload, subject to third-party rights. By uploading content, users grant sisiMove a limited, non-exclusive licence to store, process, reproduce and display that content as necessary to operate the platform, facilitate journeys, communicate with participants, investigate disputes and comply with legal obligations.</p>
            <p>Users must have the rights and permissions necessary to upload and authorize the use of that content. sisiMove may remove unlawful, misleading or policy-violating content.</p>
          </Section>

          <Section id="availability" title="25. Platform availability and maintenance">
            <p>sisiMove may temporarily suspend or restrict platform services for planned maintenance, software upgrades, security incidents, technical failures, emergency operational requirements or legal and regulatory requirements.</p>
            <p>Reasonable efforts may be made to notify users of planned interruptions. sisiMove will seek to restore affected services as soon as reasonably practicable.</p>
            <p>A service interruption does not automatically cancel existing bookings, erase financial obligations or remove users&apos; rights to refunds or dispute resolution.</p>
          </Section>

          <Section id="location" title="26. Live location and future features">
            <p>Live GPS tracking is not currently available in this release. sisiMove may introduce live location functionality in a future release for active journey monitoring, boarding support, safety and dispute investigation.</p>
            <p>Any future location-processing functionality will be subject to appropriate user notices, privacy controls and the Privacy Policy.</p>
          </Section>

          <Section id="liability" title="27. Disclaimers and limitation of responsibility">
            <p>sisiMove provides technology and marketplace functionality. It does not physically deliver transportation services. Independent providers remain responsible for their transportation services, driving conduct, vehicles and interactions with passengers.</p>
            <p>To the extent permitted by applicable law, sisiMove is not responsible for acts or omissions of independent providers or passengers that are outside its reasonable control.</p>
            <p>Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited under Kenyan law. Nothing removes mandatory consumer rights or other statutory protections.</p>
          </Section>

          <Section id="indemnity" title="28. Indemnity">
            <p>To the extent permitted by law, users may be responsible for losses, claims, damages or expenses arising from their unlawful conduct, material misrepresentation, infringement of third-party rights or breach of these Terms. This provision does not remove any liability or protection that cannot lawfully be excluded.</p>
          </Section>

          <Section id="changes-to-terms" title="29. Changes to these Terms">
            <p>sisiMove may update these Terms to reflect changes in platform functionality, business operations, legal requirements or user protection measures.</p>
            <p>Where a change materially affects users, sisiMove will take reasonable steps to communicate it. Where required, users may be asked to review and accept an updated version before continuing to use relevant services. The current version and effective date will be displayed on the platform.</p>
          </Section>

          <Section id="governing-law" title="30. Governing law and jurisdiction">
            <p>These Terms are governed by the laws of Kenya. Users should first seek to resolve complaints through sisiMove&apos;s internal support and dispute-resolution process. Unresolved disputes may be referred to the competent courts in Kenya.</p>
            <p>Nothing in this section prevents a user from exercising rights or remedies available under applicable Kenyan law.</p>
          </Section>

          <Section id="contact" title="31. Contact information">
            <p>For questions, complaints or legal notices relating to these Terms, contact:</p>
            <address className="not-italic space-y-1 rounded-xl bg-[var(--background-subtle)] p-4">
              <p><strong>Legal entity:</strong> [INSERT REGISTERED LEGAL ENTITY NAME]</p>
              <p><strong>Address:</strong> [INSERT REGISTERED ADDRESS]</p>
              <p><strong>Email:</strong> [INSERT OFFICIAL LEGAL CONTACT EMAIL]</p>
              <p><strong>Support:</strong> [INSERT SUPPORT CONTACT OR IN-APP SUPPORT DETAILS]</p>
            </address>
          </Section>
        </div>

        <footer className="border-t border-[var(--border)] bg-[var(--background-subtle)] px-6 py-5 text-center text-xs leading-6 text-[var(--foreground-muted)] sm:px-8">
          sisiMove Terms and Conditions · Version 1.0.0
        </footer>
        </article>
      </div>
    </main>
  );
}
