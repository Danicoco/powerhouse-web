import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import React from "react";

const Page = () => {
  return (
    <div>
      <Navbar />

      <div className="px-6 md:px-20 mt-12 mb-20 max-w-5xl mx-auto text-gray-800">
        <section className="mb-10">
          <h1 className="text-2xl font-bold mb-6">
            Frequently Asked Questions (FAQ)
          </h1>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">1.</span> What is PH9?
            </h2>
            <p className="leading-7">
              PH9 (PowerHouse9ja) is a technology-driven participation platform
              designed to reward engagement through transparent, rule-based
              processes. Every valid participation is recorded and tied to a
              unique lifetime identity.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">2.</span> Is PH9 a lottery, gambling,
              or betting platform?
            </h2>
            <p className="leading-7">
              No. PH9 is not gambling, betting, or a lottery. It does not
              involve cash wagering, odds, or financial speculation.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">3.</span> Does PH9 offer cash rewards
              or financial returns?
            </h2>
            <p className="leading-7">
              No. PH9 does not offer cash rewards, monetary payouts, or
              investment returns. All prizes are non-cash and predefined.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">4.</span> Who can participate on PH9?
            </h2>
            <p className="leading-7">
              Participation is open to individuals aged 18 years and above who
              meet the platform’s eligibility requirements and agree to the
              participation rules.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">5.</span> How does participation work?
            </h2>
            <p className="leading-7">
              Each participation cycle has a fixed number of slots, a clearly
              stated non-cash prize, and defined timelines. Once participation
              closes, a system-controlled draw determines the outcome.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">6.</span> How are winners selected?
            </h2>
            <p className="leading-7">
              Winners are selected through an automated, system-controlled
              process. There is no manual interference, and all activities are
              logged for transparency and audit purposes.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">7.</span> What happens if I am not
              selected as a winner?
            </h2>
            <p className="leading-7">
              Not being selected is not considered a loss. Your participation
              remains valid, and your PH9 unique identity continues to carry
              value for future opportunities within the PH9 ecosystem.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">8.</span> What is the PH9 Unique
              Lifetime Subscriber Identity?
            </h2>
            <p className="leading-7">
              It is a permanent, non-transferable digital identity issued once
              per person. It securely records participation history and
              determines lifetime eligibility across all PH9 platforms.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">9.</span> Can a PH9 identity be shared
              or transferred?
            </h2>
            <p className="leading-7">
              No. Each PH9 identity is strictly personal and cannot be
              transferred, duplicated, or shared.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">10.</span> Can one person win more
              than one grand prize?
            </h2>
            <p className="leading-7">
              No. PH9 enforces a strict lifetime rule: one grand housing prize
              per unique subscriber. This rule applies across all current and
              future PH9 platforms.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">11.</span> What happens after someone
              wins a grand prize?
            </h2>
            <p className="leading-7">
              After winning a grand prize, the subscriber remains part of the
              PH9 ecosystem but becomes permanently ineligible for additional
              grand housing prizes.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">12.</span> Is participation unlimited?
            </h2>
            <p className="leading-7">
              No. Each participation cycle has predefined limits, timelines, and
              capacity. PH9 does not encourage excessive or uncontrolled
              participation.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">13.</span> How does PH9 ensure
              fairness and transparency?
            </h2>
            <p className="leading-7">
              PH9 uses one-person-one-identity enforcement, automated draw
              systems, permanent participation records, and auditable processes
              to ensure equal treatment for all participants.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">14.</span> Is my personal data safe on
              PH9?
            </h2>
            <p className="leading-7">
              PH9 is built on secure, scalable infrastructure designed to
              protect identity data, maintain data integrity, and support
              long-term platform growth.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="font-semibold mb-2">
              <span className="font-bold">15.</span> Will my PH9 identity have
              value in the future?
            </h2>
            <p className="leading-7">
              Yes. As PH9 expands into new platforms and initiatives, your
              unique PH9 identity may unlock future access, eligibility-based
              opportunities, and ecosystem benefits.
            </p>
          </section>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Page;
