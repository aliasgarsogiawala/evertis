import type { Metadata } from "next";
import { Bullets, Callout, LegalPage } from "@/components/legal-layout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms governing projects, scope, milestones, licensing and support at Evertiz Solutions, Navi Mumbai.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal framework"
      title="Terms & Conditions"
      intro={
        <>
          <p>
            Please read these terms carefully before initiating a project. By
            accepting any estimate or project scope with Evertiz Solutions, you
            enter into a binding agreement governed by the clauses outlined below.
          </p>
          <p>
            By accepting a quote, you agree to and accept the terms and conditions
            of Evertiz Solutions. Acceptance can be verbal, by email, message,
            advance payment for initiation, or signing a quote. All estimates and
            quotes are based on our understanding of your requirements and as per
            the given time-frame.
          </p>
        </>
      }
      sections={[
        {
          title: "Requirements & scope clarity",
          body: (
            <>
              <p>
                The client is to ensure that we have included all requirements in
                the quotes, proposals or estimates and that we fully understand
                their requirements.
              </p>
              <p>
                Clients must provide us with clear guidelines along with the flow
                or specific details they may require. When such details are not
                provided, we will proceed with our understanding of the
                requirements and quote accordingly. At a later stage, if a
                discrepancy arises, it may lead to additional costs to accommodate
                the changes.
              </p>
              <p>
                Any complexity related to specific tasks must be advised in advance
                and included in the proposal for costing purposes. We operate in
                good faith and rely on our clients to disclose the full picture at
                the time of quotation. Any discrepancy arising due to unclear
                requirements will not be borne by Evertiz Solutions.
              </p>
            </>
          ),
        },
        {
          title: "Alterations, micro-improvements & re-work",
          body: (
            <Bullets
              items={[
                "Any changes to functionality, including micro-improvements, may incur additional costs. Please clarify our understanding in a face-to-face meeting.",
                "There are limited man-hours allocated to each task including project management. Minor changes may be included within the allocated hours, analysed case-by-case.",
                "Any re-work on an already completed task will attract additional charges. Any changes in the design after design approval will incur additional charges.",
                "Any modifications requested during development or after Go-Live approval will incur additional charges.",
                "All additional work over and above the estimates is charged separately. Under no circumstances will Evertiz Solutions be liable for delays caused by a change in the project brief.",
              ]}
            />
          ),
        },
        {
          title: "Milestones, delays & administrative halts",
          body: (
            <>
              <Bullets
                items={[
                  "Evertiz Solutions will make every effort to complete the project or changes in the given timeframe. Reasonable delays are accepted if functionalities are redefined or modified.",
                  "Any delays at the client's end may delay the project and proposed timeframes, which may incur additional costs.",
                  "Website content and all related materials need to be provided within the first two weeks of starting the project. Delays thereafter may delay the project and may incur additional charges.",
                ]}
              />
              <Callout title="Project stalling policy">
                At any stage during the project, stalling for over two calendar
                weeks will incur INR 5,000 per week in administration costs, and
                may increase previously approved time estimates. If you require the
                project to be put on hold, advise us in writing in advance with the
                account payment up to date based on work done.
              </Callout>
            </>
          ),
        },
        {
          title: "Testing, deployment & environment constraints",
          body: (
            <Bullets
              items={[
                "Websites and applications are generally tested on PCs with recent versions of Firefox, Chrome and Safari. Testing on any other browser must be requested in advance.",
                "Responsive pages are tested on an Android phone and browser. Testing on other devices should be discussed in advance.",
                "If your website is not hosted on an Evertiz Solutions server, additional man-hours required due to server or network issues are not covered in our quotes and may be charged separately.",
                "The website or application is designed to be deployed using a commercial-grade web server or similar setup. Depending on traffic, it may not perform on a generic office network environment.",
              ]}
            />
          ),
        },
        {
          title: "Third-party components & open source",
          body: (
            <>
              <p>
                Depending on the functionality required, there may be third-party
                components such as payment gateways or SSL certificates involved in
                building a website. Although Evertiz Solutions does its best in
                recognising the suitability of any such component, unforeseen
                limitations of third-party components are beyond our control.
              </p>
              <Bullets
                items={[
                  "Third-party purchase costs (SSL, payment gateways, Google Ads, plug-in licenses) are not included in our quotes unless explicitly mentioned.",
                  "Evertiz Solutions takes no responsibility for open source products such as WordPress, open source carts or Joomla. It is the client's responsibility to update all components and third-party software, and to take regular back-ups.",
                  "Changes to a third-party provider's rules and policies may ultimately affect the services we provide or the terms herein.",
                  "Where unforeseen circumstances delay development, including third-party integrations, the client agrees not to penalise us for a genuine delay when every effort to keep the schedule is taken.",
                ]}
              />
            </>
          ),
        },
        {
          title: "Domain, hosting access & testing servers",
          body: (
            <Bullets
              items={[
                "Domain registration and renewal charges are not included as part of any project unless mentioned otherwise; a separate quote will be submitted and approved.",
                "Hosting charges are not included unless mentioned otherwise. Where clients organise their own hosting, we should be consulted before finalising the hosting and database type so it meets the requirements of the technology used. Full access with hosting support is required for testing and deployment.",
                "Evertiz Solutions generally builds and tests on its own servers or hosted domains, and cannot give access to test servers to clients or third parties. The application can be transferred to a nominated third-party server upon full payment of all invoices and dues.",
              ]}
            />
          ),
        },
        {
          title: "Intellectual property & usage licensing",
          body: (
            <>
              <p>
                Evertiz Solutions software codes (not including open source
                software) are copyright of Evertiz Solutions. The codes can be
                handed over at an additional cost once all previous invoices are
                settled, on the condition that they are used only for use or
                modification for further development for the specified client or
                subsequent owners of that legal entity. Under no circumstance will
                the codes be allowed to be used for re-selling or duplication.
              </p>
              <p>
                Upon full payment of any outstanding invoices, Evertiz Solutions
                grants an unconditional license to the customer to reproduce,
                publish, communicate, use, exploit, vary or otherwise deal with (1)
                the graphics, (2) texts and (3) images used in the published
                website. This does not include intellectual property relating to
                the production of the website, including digital strategies,
                programming codes, database structures, scripts, forms or
                functionalities.
              </p>
            </>
          ),
        },
        {
          title: "Communications & marketing provisions",
          body: (
            <Bullets
              items={[
                "All communications are generally done via email. It is the client's responsibility to keep us updated with relevant email addresses.",
                "The client provides Evertiz Solutions the right to display the client name and/or logo, in perpetuity, on any platform in order to showcase work done, for marketing and sales purposes.",
                "The client would keep the link of Evertiz Solutions in the website footer.",
              ]}
            />
          ),
        },
        {
          title: "Bug support window & financial clearance",
          body: (
            <Bullets
              items={[
                "Any bugs (programming errors) reported during or within one month after the handover do not attract additional charges.",
                "Any handover will only be performed upon complete payment of the project.",
                "For clarity on a specific requirement clause or custom feature evaluation, reach out to your assigned project manager before contract authentication.",
              ]}
            />
          ),
        },
      ]}
    />
  );
}
