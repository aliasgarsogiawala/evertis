import type { Metadata } from "next";
import Link from "next/link";
import { Bullets, LegalPage } from "@/components/legal-layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Evertiz Solutions collects, uses, stores and protects personal data across evertiz.com.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Data governance"
      title="Privacy Policy"
      intro={
        <>
          <p>
            Evertiz Solutions (&ldquo;us&rdquo;, &ldquo;we&rdquo;, or
            &ldquo;our&rdquo;) operates the evertiz.com website (the
            &ldquo;Service&rdquo;). We are committed to protecting your online
            privacy. This statement explains our practices concerning user data
            protection.
          </p>
          <p>
            This page informs you of our policies regarding the collection, use and
            disclosure of personal data when you use our Service and the choices
            you have associated with that data. Unless otherwise defined here,
            terms used have the same meanings as in our{" "}
            <Link href="/terms" className="text-ink underline underline-offset-4">
              Terms &amp; Conditions
            </Link>
            .
          </p>
        </>
      }
      sections={[
        {
          title: "Definitions",
          body: (
            <Bullets
              items={[
                <>
                  <strong className="font-medium text-ink">Service</strong> — the evertiz.com
                  website operated by Evertiz Solutions.
                </>,
                <>
                  <strong className="font-medium text-ink">Personal Data</strong> — data about
                  a living individual who can be identified from those data
                  parameters.
                </>,
                <>
                  <strong className="font-medium text-ink">Usage Data</strong> — data
                  collected automatically through use of the infrastructure, such
                  as page visit duration.
                </>,
                <>
                  <strong className="font-medium text-ink">Cookies</strong> — small pieces of
                  data stored on your local device.
                </>,
                <>
                  <strong className="font-medium text-ink">Data Controller</strong> — the
                  legal entity determining processing frameworks. Evertiz Solutions
                  is your Data Controller.
                </>,
                <>
                  <strong className="font-medium text-ink">Data Subject / User</strong> — any
                  living individual using our Service who is the subject of
                  personal data.
                </>,
              ]}
            />
          ),
        },
        {
          title: "Information collection & use",
          body: (
            <>
              <p>
                We collect several different types of information for various
                purposes to provide and improve our Service to you.
              </p>
              <Bullets
                items={[
                  "Identity data — first name, last name, business details.",
                  "Contact parameters — email addresses, phone numbers, localised address details.",
                  "Technical analytics — IP profiles, browser types, timezone variants, device platforms.",
                  "Media attachments — voluntary photographs and videos taken during public events.",
                ]}
              />
              <p>
                We may use your personal data to contact you with newsletters,
                marketing or promotional materials and other information that may
                be of interest. You may opt out at any time by following the
                unsubscribe link or instructions provided in any email we send.
              </p>
            </>
          ),
        },
        {
          title: "Tracking & cookies",
          body: (
            <>
              <p>
                We use cookies and similar tracking technologies (beacons, tags and
                scripts) to track activity on our platform. You can instruct your
                browser to refuse all cookies, though certain parts of our site may
                then become inaccessible.
              </p>
              <Bullets
                items={[
                  "Comments — if you leave a comment, your data choices persist for one year for convenience.",
                  "Login states — session cookies discard on browser close. Authenticated login files last two days, screen setup choices last one year, and “Remember Me” extends validation for two weeks.",
                  "Content creation — single post-author ID cookies expire after 24 hours.",
                ]}
              />
            </>
          ),
        },
        {
          title: "Analytics & remarketing providers",
          body: (
            <>
              <p>
                We employ third-party services to analyse user metrics and
                distribute relevant marketing messages:
              </p>
              <Bullets
                items={[
                  <>
                    <strong className="font-medium text-ink">Google Analytics &amp; Ads</strong>{" "}
                    — tracks and reports website traffic. Opt out at{" "}
                    <a
                      href="https://tools.google.com/dlpage/gaoptout"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline underline-offset-4"
                    >
                      tools.google.com/dlpage/gaoptout
                    </a>
                    .
                  </>,
                  <>
                    <strong className="font-medium text-ink">Facebook Pixel</strong> — tracks
                    conversions within the Facebook Ads dashboard. Review controls
                    at{" "}
                    <a
                      href="https://www.facebook.com/about/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline underline-offset-4"
                    >
                      facebook.com/about/privacy
                    </a>
                    .
                  </>,
                  <>
                    <strong className="font-medium text-ink">LinkedIn Page Analytics</strong> —
                    measures the reach and demographics of our business presence.
                  </>,
                  <>
                    <strong className="font-medium text-ink">HubSpot</strong> — monitors CRM
                    touchpoints, content interaction and lead processing flows.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "GDPR compliance (EEA users)",
          body: (
            <>
              <p>
                If you are a resident of the European Economic Area, you have
                explicit data protection rights under the General Data Protection
                Regulation.
              </p>
              <Bullets
                items={[
                  "The right to access, update or completely delete tracked data.",
                  "The right of data rectification and processing objection.",
                  "The right to restrict processing or request machine-readable data portability.",
                  "The right to withdraw data processing consent at any time.",
                ]}
              />
            </>
          ),
        },
        {
          title: "Storage, security & global transfers",
          body: (
            <>
              <p>
                Your information, including personal data, may be transferred to and
                maintained on computers located outside of your state, province or
                country where data protection laws may differ from your
                jurisdiction.
              </p>
              <p>
                If you are located outside India and choose to provide information
                to us, please note that we transfer the data, including personal
                data, to India and process it there. Your consent to this policy
                represents your agreement to that transfer.
              </p>
              <p>
                While we strive to use commercially acceptable means to protect your
                personal data, no method of transmission over the internet is 100%
                secure. We cannot guarantee its absolute security.
              </p>
            </>
          ),
        },
        {
          title: "Payment gateways",
          body: (
            <p>
              We do not store or collect payment card details locally. Those details
              are provided directly to third-party processors adhering to PCI-DSS
              requirements managed by the PCI Security Standards Council.
            </p>
          ),
        },
        {
          title: "Children's data",
          body: (
            <p>
              Our platform does not address or knowingly gather data from anyone
              under the age of 18 (&ldquo;Children&rdquo;). If we determine that a
              minor has submitted personal information without verified parental
              clearance, we will delete that record from our databases.
            </p>
          ),
        },
        {
          title: "Policy updates",
          body: (
            <p>
              We may update this Privacy Policy from time to time. Any changes are
              put in force by posting the new policy on this page. There will be no
              explicit notification for modifications, so you are advised to review
              this page periodically.
            </p>
          ),
        },
      ]}
    />
  );
}
