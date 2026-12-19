
import { createFileRoute } from "@tanstack/react-router";

import { informationPageHead } from "@/components/public/page-head";
import { PublicLayout } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/privacy")({
  head: ({ match }) =>
    informationPageHead(match.context.language, "privacy", "/privacy", true),
  component: Page,
});

function Page() {
  return (
    <PublicLayout>
      <main className="mx-auto w-full max-w-4xl px-4 py-12 space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">
            Effective Date: 19 December 2026
          </p>
          <p>
            Welcome to ProofWork. We respect your privacy and are committed
            to protecting personal information. This Privacy Policy explains
            how information is collected, used, stored and shared when you
            access or use our digital workspace.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. About ProofWork</h2>
          <p>
            ProofWork is a digital workspace connecting individuals, teams
            and organizations through projects, tasks and collaboration.
            Users can publish work, discover opportunities, collaborate,
            submit evidence and verify completed work.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Information We Collect</h2>
          <p>Depending on the features you use, we may collect:</p>

          <h3 className="text-lg font-medium">Account information</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Name or display name.</li>
            <li>Email address and username.</li>
            <li>Account identifiers and authentication information.</li>
            <li>Profile information you choose to provide.</li>
          </ul>

          <h3 className="text-lg font-medium">Project and task information</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Projects and tasks you create or join.</li>
            <li>Task descriptions, assignments and deadlines.</li>
            <li>Work progress and completion records.</li>
            <li>Collaboration and relevant platform communications.</li>
          </ul>

          <h3 className="text-lg font-medium">Evidence and verification information</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Documents, images and other submitted evidence.</li>
            <li>Verification results and feedback.</li>
            <li>Dispute information and related records.</li>
          </ul>

          <h3 className="text-lg font-medium">Technical information</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Device and browser information.</li>
            <li>IP address and connection information where available.</li>
            <li>Authentication sessions and security logs.</li>
            <li>Technical diagnostics and application activity.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. Pi Network Information</h2>
          <p>
            If Pi Network features are enabled and you choose to use them,
            ProofWork may process relevant Pi account identifiers, usernames,
            wallet addresses, authentication information and transaction
            references as necessary to provide those features.
          </p>
          <p>
            ProofWork will never ask you to disclose your Pi wallet
            passphrase or private keys. Keep these credentials confidential.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">4. How We Use Information</h2>
          <p>Information may be used to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Create and manage user accounts.</li>
            <li>Provide project and task management services.</li>
            <li>Connect users with projects and work opportunities.</li>
            <li>Support collaboration and task assignments.</li>
            <li>Process submitted evidence and verification activities.</li>
            <li>Manage disputes and maintain project records.</li>
            <li>Support Pi Network features where implemented.</li>
            <li>Protect accounts and prevent fraud or misuse.</li>
            <li>Maintain, troubleshoot and improve the platform.</li>
            <li>Respond to support requests and legal obligations.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">5. Legal Basis for Processing</h2>
          <p>
            Where applicable, we process personal information to provide
            requested services, perform contractual obligations, meet legal
            requirements, protect legitimate interests such as platform
            security, or based on your consent.
          </p>
          <p>
            Where processing relies on consent, you may withdraw that consent,
            subject to legal limitations and the consequences for the
            associated service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">6. Information Sharing</h2>
          <p>
            ProofWork does not sell users' personal information. Information
            may be shared when necessary:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              With project owners, assigned participants and authorized
              collaborators to support project activities.
            </li>
            <li>
              With service providers supporting hosting, authentication,
              database management and platform operations.
            </li>
            <li>
              With Pi Network services when required for Pi features you use.
            </li>
            <li>
              With competent authorities where disclosure is legally required.
            </li>
            <li>
              To investigate fraud, security incidents or violations of
              our Terms of Service.
            </li>
          </ul>
          <p>
            We aim to limit information sharing to what is reasonably
            necessary for the relevant purpose.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">7. Data Storage and Security</h2>
          <p>
            ProofWork uses technical and organizational measures intended
            to protect personal information against unauthorized access,
            loss, alteration or disclosure. These may include authentication
            controls, database access restrictions and secure communication
            protocols.
          </p>
          <p>
            No online system can guarantee absolute security. Users should
            protect their login credentials and avoid sharing confidential
            information.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">8. Data Retention</h2>
          <p>
            We retain personal information for as long as reasonably
            necessary to provide our services, maintain project records,
            resolve disputes, meet legal obligations and protect the
            platform.
          </p>
          <p>
            When information is no longer required, reasonable steps will
            be taken to delete or anonymize it, subject to applicable legal
            and operational requirements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">9. Your Privacy Rights</h2>
          <p>
            Subject to applicable law, you may have the right to:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Request access to your personal information.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of eligible personal information.</li>
            <li>Object to or restrict certain processing.</li>
            <li>Withdraw consent where processing is based on consent.</li>
            <li>Raise a privacy concern or complaint.</li>
          </ul>
          <p>
            You can contact us using the details at the end of this policy
            to submit a privacy request.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">10. Cookies and Similar Technologies</h2>
          <p>
            ProofWork may use cookies or similar technologies where necessary
            for authentication, session management, security and application
            functionality. Any additional analytics or advertising
            technologies introduced will be disclosed as required by law.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">11. Third-Party Services</h2>
          <p>
            ProofWork may rely on third-party services for hosting,
            authentication, database infrastructure and Pi Network features.
            These providers may process information under their own privacy
            policies and terms. We encourage users to review those policies
            when using third-party services.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">12. Children's Privacy</h2>
          <p>
            ProofWork is not intentionally designed to collect personal
            information from children in violation of applicable law.
            If we become aware that personal information has been collected
            unlawfully from a child, we will take appropriate steps to
            address it.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">13. International Data Transfers</h2>
          <p>
            Depending on the infrastructure and service providers used,
            information may be processed or stored in countries other than
            your country of residence. We will take reasonable steps to
            respect applicable data protection requirements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">14. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy as ProofWork develops,
            introduces new features or responds to legal requirements.
            Updated versions will be published on this page with a revised
            effective date.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">15. Contact Us</h2>
          <p>
            For privacy questions, requests or concerns, contact:
          </p>
          <p>
            <strong>ProofWork Support</strong>
          </p>
          <p>
            Email:{" "}
            <a
              className="underline"
              href="mailto:proofwork300@gmail.com"
            >
              proofwork300@gmail.com
            </a>
          </p>
          <p>
            Website:{" "}
            <a
              className="underline"
              href="https://proofwork-task-atlas.lovable.app"
            >
              https://proofwork-task-atlas.lovable.app
            </a>
          </p>
        </section>
      </main>
    </PublicLayout>
  );
}
