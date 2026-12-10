import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | LinQ" },
      {
        name: "description",
        content: "Privacy Policy for LinQ, operated by GoTogetherRides Private Limited.",
      },
    ],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  const updated = "December 11, 2026";

  return (
    <main className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <header className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            LinQ · Legal
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Last updated: {updated}
          </p>
          <p className="mt-5 leading-7 text-muted-foreground">
            This Privacy Policy explains how GoTogetherRides Private Limited
            ("LinQ", "we", "us" or "our") collects, uses, stores and shares
            information when you use the LinQ mobile application and related
            services.
          </p>
        </header>

        <div className="space-y-9 leading-7">
          <section>
            <h2 className="mb-3 text-xl font-semibold">1. Information We Collect</h2>
            <p>
              Depending on the features you use and the permissions you grant,
              LinQ may process the following categories of information:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong>Account information:</strong> information associated
                with registration and authentication, including your phone
                number and account identifiers.
              </li>
              <li>
                <strong>Profile information:</strong> details you provide when
                creating or updating your profile.
              </li>
              <li>
                <strong>Ride and location information:</strong> pickup and
                destination details, route information, ride preferences and
                location data when you use location-based features.
              </li>
              <li>
                <strong>Messages:</strong> messages and related information
                exchanged through LinQ chat.
              </li>
              <li>
                <strong>Emergency information:</strong> emergency contact
                details you provide and information processed when you use
                SOS or emergency features.
              </li>
              <li>
                <strong>Images and evidence:</strong> photos or other evidence
                you choose to capture or submit through supported features.
              </li>
              <li>
                <strong>Payment information:</strong> payment transaction
                references and payment status associated with purchases or
                wallet-related features. Payment processing is handled through
                the relevant payment provider.
              </li>
              <li>
                <strong>App diagnostics:</strong> technical, usage and crash
                information that may be processed to understand app
                performance and improve reliability.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">2. Location Permissions</h2>
            <p>
              LinQ uses location services to support features such as selecting
              pickup and drop locations, displaying routes, finding compatible
              journeys and providing emergency assistance.
            </p>
            <p className="mt-3">
              If you grant background location permission, location information
              may also be processed while the app is not actively displayed
              when an applicable feature, such as emergency location tracking,
              is running. You can manage location permissions through your
              device settings. Disabling permission may affect location-based
              features.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">3. Camera and Emergency Features</h2>
            <p>
              Camera or photo-library access may be requested when you choose
              to use profile-image, photo or SOS evidence features. Emergency
              features may process information such as emergency contacts,
              location and evidence that you choose to submit.
            </p>
            <p className="mt-3">
              Please use emergency features responsibly and provide contact
              details only when you are authorized to do so.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">4. How We Use Information</h2>
            <p>Information may be used to:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Create and manage accounts.</li>
              <li>Enable ride posting, discovery, matching and requests.</li>
              <li>Support communication between users.</li>
              <li>Provide location-based and emergency features.</li>
              <li>Process and verify payments.</li>
              <li>Maintain security, prevent misuse and investigate issues.</li>
              <li>Diagnose crashes and improve app performance.</li>
              <li>Respond to support requests and legal obligations.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">5. Service Providers and Sharing</h2>
            <p>
              We may use service providers to support authentication, backend
              infrastructure, data storage, app analytics, crash diagnostics,
              maps, location-related functionality and payment processing.
              These providers may process information as needed to deliver
              their services.
            </p>
            <p className="mt-3">
              Information may also be shared with other users when necessary
              to provide ride, profile or communication features, with your
              emergency contacts when you use applicable emergency features,
              or where disclosure is required by law or necessary to protect
              users and the service.
            </p>
            <p className="mt-3">
              We do not use this policy to imply that every provider receives
              every category of information. Actual processing depends on the
              feature used and the service involved.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">6. Data Retention and Deletion Requests</h2>
            <p>
              We retain information for as long as reasonably necessary for
              the purposes described in this policy, including providing the
              service, maintaining security, resolving disputes and meeting
              applicable legal requirements.
            </p>
            <p className="mt-3">
              To request access, correction or deletion of personal information,
              contact us at the email address below. We may need to verify your
              identity before processing a request. Some information may need
              to be retained where required by law or for legitimate
              operational purposes.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">7. Data Security</h2>
            <p>
              We use technical and organizational measures intended to protect
              information. No method of electronic storage or transmission
              can be guaranteed to be completely secure.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">8. Your Choices and Permissions</h2>
            <p>
              You can manage device permissions, including location, camera
              and notifications, through your device settings. You can also
              contact us about requests concerning your personal information.
              Some features may not work without the permissions or information
              they require.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">9. Children's Privacy</h2>
            <p>
              LinQ is not intended for children under 18. We do not knowingly
              seek to collect personal information from children under 18.
              If you believe a child has provided personal information,
              contact us so that we can review the matter.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy when our services or practices
              change. The updated version will be published on this page with
              a revised update date.
            </p>
          </section>

          <section className="rounded-xl border border-border p-5">
            <h2 className="mb-3 text-xl font-semibold">11. Contact Us</h2>
            <p>
              For privacy questions or requests relating to personal
              information, contact:
            </p>
            <p className="mt-3 font-semibold">GoTogetherRides Private Limited</p>
            <p>
              Email:{" "}
              <a
                className="text-primary underline underline-offset-4"
                href="mailto:gotogetherrides@gmail.com"
              >
                gotogetherrides@gmail.com
              </a>
            </p>
          </section>
        </div>

        <footer className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
          © {new Date().getFullYear()} GoTogetherRides Private Limited. All rights reserved.
        </footer>
      </article>
    </main>
  );
}
