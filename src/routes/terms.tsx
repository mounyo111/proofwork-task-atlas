
import { createFileRoute } from "@tanstack/react-router";
import { informationPageHead } from "@/components/public/page-head";
import { PublicLayout } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/terms")({
  head: ({ match }) =>
    informationPageHead(match.context.language, "terms", "/terms", true),
  component: Page,
});

function Page() {
  return (
    <PublicLayout>
      <main className="mx-auto w-full max-w-4xl px-4 py-12 space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold">Terms of Service</h1>
          <p className="text-sm text-muted-foreground">
            Effective Date: 19 December 2026
          </p>
          <p>
            Welcome to ProofWork, a digital workspace connecting individuals,
            teams and organizations through projects, tasks and collaboration.
            These Terms govern your access to and use of ProofWork.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
          <p>
            By accessing or using ProofWork, you agree to these Terms of
            Service. If you do not agree, please do not use the platform.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Eligibility and Accounts</h2>
          <p>
            You must provide accurate information when creating an account.
            You are responsible for protecting your login credentials and for
            activities performed through your account. Notify us if you
            suspect unauthorized access.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. Our Services</h2>
          <p>ProofWork may provide services including:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Project creation and management.</li>
            <li>Task publishing, discovery and assignment.</li>
            <li>Collaboration between individuals and organizations.</li>
            <li>Submission and review of work evidence.</li>
            <li>Task verification and dispute management.</li>
            <li>Pi Network features where available and enabled.</li>
          </ul>
          <p>
            Features may change as the platform develops.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">4. User Responsibilities</h2>
          <p>You agree to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Provide truthful and accurate information.</li>
            <li>Submit genuine evidence of completed work.</li>
            <li>Respect other users and their rights.</li>
            <li>Meet the requirements of tasks you accept.</li>
            <li>Keep confidential information secure.</li>
            <li>Comply with applicable laws and regulations.</li>
          </ul>
          <p>
            Fraud, impersonation, fabricated evidence, harassment and
            unauthorized access are prohibited.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">5. Projects and Tasks</h2>
          <p>
            Project owners are responsible for providing clear descriptions,
            requirements and deadlines. Participants should review task
            conditions before accepting assignments. ProofWork provides
            collaboration tools but does not guarantee that a project will
            be completed or that a user will receive work opportunities.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">6. Evidence and Verification</h2>
          <p>
            Users may submit documents, images and other materials as evidence
            of completed work. Verification is based on available information
            and applicable platform procedures. It is not necessarily a
            professional, legal or financial certification. False or
            misleading evidence is prohibited.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">7. Disputes</h2>
          <p>
            Users should attempt to resolve disagreements professionally.
            Where dispute tools are available, ProofWork may review relevant
            evidence and project records. We do not guarantee a particular
            outcome in every dispute.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">8. Pi Network and Payments</h2>
          <p>
            ProofWork may provide Pi Network authentication or payment
            features where implemented. Users must follow applicable Pi
            Network requirements and authorize transactions through the
            appropriate processes.
          </p>
          <p>
            ProofWork will never ask users to disclose their Pi wallet
            passphrases. Transaction availability and confirmation may depend
            on Pi Network infrastructure and network conditions.
          </p>
          <p>
            Any applicable fees, payment conditions or refund arrangements
            must be disclosed before a transaction is authorized.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">9. Intellectual Property</h2>
          <p>
            Users retain rights to content they lawfully create, subject to
            third-party rights. By submitting content, you allow ProofWork to
            host, store, display and process it as necessary to operate the
            services. ProofWork's software, branding and platform materials
            remain protected by applicable intellectual property laws.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">10. Prohibited Activities</h2>
          <p>You must not:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Use ProofWork for unlawful or fraudulent activities.</li>
            <li>Submit fabricated or misleading work evidence.</li>
            <li>Harass, threaten or abuse other users.</li>
            <li>Access accounts or information without authorization.</li>
            <li>Interfere with platform security or operations.</li>
            <li>Upload malicious software or harmful content.</li>
            <li>Misuse another person's personal information.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">11. Suspension and Termination</h2>
          <p>
            ProofWork may restrict or suspend accounts where there is
            reasonable evidence of serious violations, fraud, security threats
            or unlawful conduct. Account closure requests are subject to
            applicable legal and record-retention requirements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">12. Availability</h2>
          <p>
            We aim to provide reliable services but cannot guarantee
            uninterrupted or error-free operation. Maintenance, technical
            failures or third-party interruptions may affect availability.
            Features may be changed or discontinued as the platform develops.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">13. Limitation of Liability</h2>
          <p>
            To the extent permitted by law, ProofWork is not liable for
            indirect or consequential losses arising from use of the platform.
            Nothing in these Terms excludes liability that cannot lawfully
            be excluded. Users remain responsible for their own agreements
            and decisions when working with others.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">14. Privacy</h2>
          <p>
            Your use of ProofWork is also governed by our Privacy Policy,
            available at{" "}
            <a className="underline" href="/privacy">/privacy</a>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">15. Changes to These Terms</h2>
          <p>
            We may update these Terms as the platform or applicable
            requirements change. Updated versions will be published on this
            page with a revised effective date.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">16. Governing Law</h2>
          <p>
            These Terms are governed by the applicable laws of Kenya,
            subject to mandatory legal protections that may apply in other
            jurisdictions.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">17. Contact Us</h2>
          <p>
            For questions or support, contact ProofWork:
          </p>
          <p>
            Email:{" "}
            <a className="underline" href="mailto:proofwork300@gmail.com">
              proofwork300@gmail.com
            </a>
          </p>
          <p>
            Website:{" "}
            <a className="underline" href="https://proofwork-task-atlas.lovable.app">
              https://proofwork-task-atlas.lovable.app
            </a>
          </p>
        </section>
      </main>
    </PublicLayout>
  );
}
