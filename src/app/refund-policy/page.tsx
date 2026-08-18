import type { Metadata } from "next";
import { Callout, LegalPage } from "@/components/legal-layout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description:
    "Cancellation terms, work-in-progress rules and refund exceptions for Evertiz Solutions projects.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPage() {
  return (
    <LegalPage
      eyebrow="Financial terms"
      title="Cancellation & Refund Policy"
      intro={
        <p>
          At Evertiz Solutions, we are committed to providing high-quality digital
          services. To ensure a fair, transparent and mutually accountable
          development process, we operate under the following cancellation terms.
        </p>
      }
      sections={[
        {
          title: "Order cancellation requests",
          body: (
            <>
              <p>
                We understand that sometimes you may need to cancel or make
                structural changes to the services you have purchased. If you wish
                to cancel your order, please notify us as soon as possible via
                formal written correspondence.
              </p>
              <Callout title="Standard cancellation fee">
                In most cases, if a cancellation is requested before significant
                asset compilation begins, we charge a standard cancellation fee of
                25% of the total project cost to cover initial technical scoping
                and resource provisioning.
              </Callout>
            </>
          ),
        },
        {
          title: "Active projects & work in progress",
          body: (
            <>
              <p>
                If the project development phase has already begun on our staging
                servers, we may not be able to offer a refund due to the dedicated
                engineering hours already expended.
              </p>
              <p>
                However, we value our business relationships and will work closely
                with your team to find a suitable functional alternative or project
                pivot strategy that meets your immediate commercial needs.
              </p>
            </>
          ),
        },
        {
          title: "Exceptions & clauses",
          body: (
            <>
              <p>
                Once payment milestones are settled and authenticated, we do not
                provide standard transaction refunds.
              </p>
              <Callout title="Force majeure & exceptional events">
                If there are exceptional circumstances beyond our operational
                control — such as verified natural disasters or other major
                unforeseen global events — our leadership panel will review your
                request case by case. If deemed appropriate, we will offer a partial
                refund or an equivalent service credit toward future work.
              </Callout>
            </>
          ),
        },
        {
          title: "Policy adaptations",
          body: (
            <p>
              We reserve the right to modify this financial policy framework at any
              time without prior standalone notice. The most current version of this
              policy will always be posted on this page.
            </p>
          ),
        },
      ]}
      outro={
        <div className="flex flex-col justify-between gap-6 border-t border-rule pt-10 md:flex-row md:items-end">
          <div>
            <h2 className="h-display text-[clamp(1.35rem,2.6vw,2rem)]">
              Questions or concerns?
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-soft">
              For clarification on a project setup, processing milestones or
              cancellation steps, get in touch with our billing team.
            </p>
          </div>
          <a
            href={`mailto:${site.email}?subject=Billing%20enquiry`}
            className="shrink-0 rounded-full bg-ink px-6 py-3 text-[13px] font-medium text-paper transition-colors duration-300 hover:bg-accent"
          >
            {site.email}
          </a>
        </div>
      }
    />
  );
}
