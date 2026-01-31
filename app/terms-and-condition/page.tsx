import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import React from "react";

const TermsAndCondition = () => {
  return (
    <>
      <Navbar />

      <div className="px-6 md:px-20 mt-12 mb-20 max-w-5xl mx-auto text-gray-800">
        <h1 className="text-3xl font-bold mb-2">
          PH9 Platform – Terms and Conditions
        </h1>

        <p className="text-sm text-gray-500 mb-6">Effective Date: 30/01/2026</p>

        <p className="mb-6 leading-7">
          These Terms and Conditions ("Terms") constitute a legally binding
          agreement governing your access to and use of the PH9 digital
          platform, including the PH9 mobile application distributed via the
          Apple App Store and Google Play Store, and all related websites,
          landing pages, and services (collectively, the "Platform").
        </p>

        <p className="mb-6 leading-7">
          For mobile application distribution purposes, the Platform is
          published by <strong>POWERHOUSE9JA LLC</strong>, a company registered
          in the United States ("Publisher," "we," "us," or "our").
        </p>

        <p className="mb-8 leading-7">
          By accessing, registering for, purchasing participation tickets on, or
          otherwise using the Platform, you acknowledge that you have read,
          understood, and agree to be bound by these Terms and the PH9 Privacy
          Policy. If you do not agree, you must not use the Platform.
        </p>

        {/* SECTION 1 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">1.</span> Platform Role, Structure, and
            Regulatory Positioning
          </h2>
          <p>
            PH9 is a digital participation and engagement platform designed
            primarily for individuals of Nigerian origin including those
            residing internationally.
          </p>
          <ul className="list-disc pl-6 space-y-2 leading-7 mt-5">
            <li>
              POWERHOUSE9JA LLC acts solely as the App Store and Play Store
              publisher and technical platform facilitator.
            </li>
            <li>
              Certain participation frameworks, engagement mechanics, draw
              processes, verification procedures, and reward administration
              activities may be operated by affiliated entities or partners
              located outside the United States.
            </li>
            <li>
              The Publisher does <span className="font-bold">not</span> operate
              gambling, betting, lottery, or wagering services within the United
              States.
            </li>
            <li>
              PH9 is not a financial institution and does not provide banking
              services, stored-value accounts, investment products, or financial
              advice.
            </li>
          </ul>
        </section>

        {/* SECTION 2 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">2.</span> Nature of Participation
          </h2>
          <p>Participation on the Platform:</p>

          <ul className="list-disc pl-6 space-y-2 leading-7 mt-5">
            <li>Is voluntary and digital in nature;</li>
            <li>Is ticket-based and access-driven;</li>
            <li>
              Does <span className="font-bold">not</span> involve wagering,
              betting, staking, or risk of financial loss;
            </li>
            <li>
              Does <span className="font-bold">not</span> provide cash prizes,
              monetary payouts, or financial returns.
            </li>
          </ul>

          <p className="mt-6">
            Digital participation tickets grant access to Platform participation
            experiences only. Tickets do not represent money, stored value,
            securities, or financial instruments and have no intrinsic or
            redeemable monetary value.
          </p>
        </section>

        {/* SECTION 3 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">3.</span> Eligibility and Jurisdictional
            Restrictions
          </h2>
          <p>To access or use the Platform, you must:</p>

          <ul className="list-disc pl-6 space-y-2 leading-7">
            <li>Be at least eighteen (18) years old.</li>
            <li>Possess the legal capacity to enter binding agreements.</li>
            <li>
              Use the Platform in compliance with all applicable laws and
              regulations.
            </li>
          </ul>

          <p className="mt-6">
            Participation may be restricted or unavailable in jurisdictions
            where prohibited by law. Employees, contractors, agents, or
            affiliates involved in Platform administration, verification, or
            reward fulfillment may be restricted or prohibited from
            participation.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">4.</span> Account Registration and
            Security
          </h2>
          <p>
            Certain features of the Platform require account registration. You
            agree to:
          </p>

          <ul className="list-disc pl-6 space-y-2 leading-7">
            <li>Provide accurate, current, and complete information;</li>
            <li>
              Maintain and promptly update your account information as
              necessary;
            </li>
            <li>
              Safeguard your login credentials and prevent unauthorized access;
            </li>
            <li>
              Accept full responsibility for all activities conducted through
              your account.
            </li>
          </ul>

          <p className="mt-6">
            PH9 reserves the right to suspend or terminate accounts containing
            false, misleading, incomplete, or outdated information.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">5.</span> Tickets, Payments, and Access
            Rights
          </h2>

          <ul className="list-disc pl-6 space-y-2 leading-7 mt-4">
            <li>
              Participation tickets may be obtained exclusively through
              authorized digital payment channels integrated into the Platform,
              including in-app purchases where applicable.
            </li>
            <li>
              Each ticket grants one (1) entry into a specific participation
              event or experience.
            </li>
            <li>
              Tickets are non-transferable, non-refundable, non-exchangeable,
              and have no cash value.
            </li>
            <li>
              Unauthorized resale, assignment, or transfer of tickets is
              strictly prohibited.
            </li>
          </ul>

          <p className="mt-6">
            PH9 reserves the right to cancel, revoke, or invalidate tickets
            obtained through fraud, abuse, system manipulation, or violation of
            these Terms.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">6.</span> Selection Processes and
            Rewards
          </h2>

          <ul className="list-disc pl-6 space-y-2 leading-7">
            <li>
              Participant selection is conducted using controlled, system-based
              mechanisms intended to promote fairness and platform integrity.
            </li>
            <li>
              Any rewards offered are non-cash, pre-declared, and non-redeemable
              for money.
            </li>
            <li>
              PH9 reserves the right to substitute rewards with alternatives of
              comparable nature or value.
            </li>
            <li>
              All selections are final, subject to eligibility verification and
              compliance with these Terms.
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">7.</span> Verification and Compliance
            Checks
          </h2>

          <p>Selected participants may be required to:</p>

          <ul className="list-disc pl-6 space-y-2 leading-7">
            <li>Confirm identity;</li>
            <li>Submit verification documentation;</li>
            <li>Complete validation procedures within specified timeframes.</li>
          </ul>

          <p className="mt-6">
            Failure to complete verification, provide accurate documentation, or
            comply with Platform requirements may result in disqualification or
            forfeiture of participation rewards.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">8.</span> Acceptable Use and Prohibited
            Conduct
          </h2>

          <p>
            You may use the Platform solely for lawful purposes and in strict
            accordance with these Terms. You agree not to:
          </p>

          <ul className="list-disc pl-6 space-y-2 leading-7 mt-4">
            <li>
              Violate any applicable local, national, or international law or
              regulation;
            </li>
            <li>
              Attempt to manipulate, exploit, or interfere with participation
              mechanics, selection systems, verification processes, or reward
              administration;
            </li>
            <li>Provide false, misleading, or fraudulent information;</li>
            <li>
              Impersonate PH9, the Publisher, affiliated operators, staff, or
              other users;
            </li>
            <li>
              Engage in abusive, deceptive, harassing, or harmful conduct;
            </li>
            <li>
              Use bots, scripts, scraping tools, or automated systems to access
              or interact with the Platform;
            </li>
            <li>
              Introduce malware, malicious code, or attempt unauthorized access
              to Platform infrastructure;
            </li>
            <li>
              Interfere with the availability, performance, or security of the
              Platform;
            </li>
            <li>
              Use the Platform for unauthorized commercial solicitation or
              advertising;
            </li>
            <li>
              Engage in conduct that exposes PH9 or its affiliates to legal,
              regulatory, or reputational risk.
            </li>
          </ul>

          <p className="mt-6">
            Violations may result in immediate suspension, forfeiture of
            participation rights, or permanent termination without notice.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">9.</span> Intellectual Property Rights
          </h2>

          <p>
            All Platform content, software, trademarks, logos, designs, and
            materials are owned by or licensed to PH9 and are protected by
            applicable intellectual property laws. You are granted a limited,
            revocable, non-exclusive, non-transferable license to use the
            Platform for personal, non-commercial purposes only.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">10.</span> Data Protection and Privacy
          </h2>

          <p>
            Personal data is collected, processed, and protected in accordance
            with the PH9 Privacy Policy, which forms an integral part of these
            Terms. Data may be used for account management, verification, fraud
            prevention, platform security, and legal compliance. The Publisher
            does not sell or rent personal data.
          </p>

          <p className="mt-6">
            For full details on how PH9 collects, uses, stores, and protects
            personal data, please review our Privacy Policy at:{" "}
            <a href="/privacy-policy">https://powerhouse9ja.com/privacy-policy</a>
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">11.</span> Refunds, Wallet Funds, and
            Platform Purchases
          </h2>

          <p className="font-semibold mt-4">Ticket Purchases</p>
          <p>
            All digital participation tickets purchased through the Platform are
            final, non-transferable, and non-refundable, except where refunds
            are expressly required or permitted by the applicable app
            marketplace or by law.
          </p>

          <p className="font-semibold mt-6">App Store and Play Store Refunds</p>
          <p>
            For purchases of participation tickets made through the Apple App
            Store or Google Play Store, all refund requests must be submitted
            directly to the respective platform and are governed solely by their
            refund policies. PH9 does not independently process or issue refunds
            for ticket purchases made through app marketplaces.
          </p>

          <p className="font-semibold mt-6">Wallet Funding and Withdrawals</p>
          <ul className="list-disc pl-6 space-y-2 leading-7 mt-2">
            <li>
              Wallet funds may be added through authorized third-party payment
              processors, including Paystack, where available.
            </li>
            <li>
              Wallet balances represent user-owned funds that have not been
              converted into participation tickets.
            </li>
            <li>
              Eligible wallet balances may be withdrawn in accordance with
              Platform rules and applicable payment processor requirements.
            </li>
            <li>
              Wallet withdrawals are not refunds and do not apply to ticket
              purchases already completed.
            </li>
            <li>
              Once wallet funds are used to obtain a participation ticket, such
              funds are irrevocably converted into participation access and are
              no longer withdrawable.
            </li>
          </ul>

          <p className="font-semibold mt-6">
            No Stored Value or Cash Equivalence
          </p>
          <p>
            Participation tickets do not represent money, stored value, cash
            equivalents, or financial instruments. PH9 does not operate as a
            financial institution or money services business.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">12.</span> Third-Party Services
          </h2>

          <p>
            The Platform may integrate or link to third-party services. PH9 does
            not control and is not responsible for third-party content,
            policies, or practices. Use of third-party services is at your own
            risk.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">13.</span> Disclaimer of Warranties
          </h2>

          <p>
            The Platform is provided on an "as is" and "as available" basis. To
            the fullest extent permitted by law, PH9 disclaims all warranties,
            express or implied, including accuracy, availability, and fitness
            for a particular purpose.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">14.</span> Limitation of Liability
          </h2>

          <p>
            To the maximum extent permitted by applicable law, POWERHOUSE9JA
            LLC, its affiliates, officers, employees, agents, and partners shall
            not be liable for any indirect, incidental, consequential, special,
            exemplary, or punitive damages, including but not limited to damages
            for loss of profits, loss of data, business interruption, loss of
            goodwill, or other intangible losses, arising out of or related to
            your access to or use of the Platform.
          </p>

          <p className="mt-6">
            Without limiting the foregoing, PH9 shall not be liable for damages
            resulting from:
          </p>

          <ul className="list-disc pl-6 space-y-2 leading-7 mt-2">
            <li>Technical interruptions or system failures</li>
            <li>Platform downtime or unavailability</li>
            <li>
              Errors or omissions arising from inaccurate or incomplete
              user-provided information
            </li>
            <li>
              Failures, delays, or disruptions caused by third-party services,
              payment processors, app marketplaces, or network providers
            </li>
          </ul>

          <p className="mt-6">
            In all cases, PH9’s total aggregate liability for any claim arising
            out of or relating to the Platform shall not exceed the total amount
            paid by you (if any) to PH9 in the twelve (12) months preceding the
            event giving rise to the claim.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">15.</span> Suspension and Termination
          </h2>

          <p>
            PH9 reserves the right to suspend or terminate access to the
            Platform at any time for legal, security, compliance, or operational
            reasons.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">16.</span> Governing Law and
            Jurisdiction
          </h2>

          <p>
            These Terms shall be governed by and construed in accordance with
            the laws of the State of [Applicable U.S. State], without regard to
            conflict-of-law principles.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">17.</span> Amendments
          </h2>

          <p>
            PH9 may amend these Terms at any time. Continued use of the Platform
            constitutes acceptance of revised Terms.
          </p>
        </section>

        {/* CONTACT */}
        <section className="mt-14 border-t pt-6">
          <h2 className="text-xl font-semibold mb-3">
            <span className="font-bold">18.</span> Contact Information
          </h2>

          <p className="leading-7">
            <strong>POWERHOUSE9JA LLC</strong>
            <br />
            Email: support@powerhouse9ja.com
            <br />
            United States
          </p>

          <div className="mt-8">
            <p className="font-semibold">UKWAH CHRISTIANA LUCIA</p>
            <p className="text-sm text-gray-600">Legal / Compliance Officer</p>
          </div>
        </section>

      </div>
        <Footer />
    </>
  );
};

export default TermsAndCondition;
