import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [
      { title: "Delete Your LinQ Account | GoTogetherRides" },
      {
        name: "description",
        content: "Instructions to request deletion of your LinQ account and associated data.",
      },
    ],
  }),
  component: DeleteAccount,
});

function DeleteAccount() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <header className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            LinQ · Account Support
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Delete Your LinQ Account
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            GoTogetherRides Private Limited
          </p>
        </header>

        <div className="space-y-8 leading-7">
          <section>
            <h2 className="mb-3 text-xl font-semibold">How to request account deletion</h2>
            <p>
              You can request deletion of your LinQ account by emailing our
              support team. You do not need to reinstall or continue using
              the app to make this request.
            </p>
            <div className="mt-4 rounded-xl border border-border p-5">
              <p><strong>Email:</strong> gotogetherrides@gmail.com</p>
              <p><strong>Subject:</strong> LinQ Account Deletion Request</p>
              <p className="mt-3">Please include:</p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                <li>Your registered phone number or email address.</li>
                <li>Your account or user ID, if available.</li>
                <li>A clear statement that you want your LinQ account deleted.</li>
              </ul>
              <p className="mt-3 text-sm text-muted-foreground">
                Do not email your password, OTP, or payment-card details.
                We may contact you to verify account ownership before
                processing the request.
              </p>
              <a
                className="mt-4 inline-flex rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground"
                href="mailto:gotogetherrides@gmail.com?subject=LinQ%20Account%20Deletion%20Request"
              >
                Email account deletion request
              </a>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">What happens to your data?</h2>
            <p>
              After verifying your request, we will process the deletion of
              your account and associated personal data, to the extent that
              the data can be deleted and is not required to be retained.
            </p>
            <p className="mt-3">Data that may be deleted includes:</p>
            <ul className="mt-2 list-disc space-y-2 pl-6">
              <li>Account and profile information.</li>
              <li>Saved preferences and account identifiers.</li>
              <li>Ride posts and ride-request information associated with your account.</li>
              <li>Chat and location information associated with your account, where eligible for deletion.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">Data that may be retained</h2>
            <p>
              Certain limited information may be retained where necessary
              for legal or regulatory compliance, payment and accounting
              records, security, fraud prevention, dispute resolution, or
              enforcement of our terms. We retain such information only
              for the applicable purpose or required period and delete it
              when retention is no longer necessary.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">Request deletion of specific data</h2>
            <p>
              If you want to request deletion of specific personal data
              without deleting your account, email us with the subject
              "LinQ Data Deletion Request" and describe the information
              concerned.
            </p>
          </section>

          <section className="rounded-xl border border-border p-5">
            <h2 className="mb-3 text-xl font-semibold">Need help?</h2>
            <p>
              GoTogetherRides Private Limited
            </p>
            <p>
              Email:{" "}
              <a className="text-primary underline" href="mailto:gotogetherrides@gmail.com">
                gotogetherrides@gmail.com
              </a>
            </p>
            <p className="mt-3">
              <a className="text-primary underline" href="/privacy-policy">
                Read our Privacy Policy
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
