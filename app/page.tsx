import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <main className="font-[Inter,system-ui,sans-serif] text-gray-900">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[var(--primary-dark)] text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Winners Without Losers.
            </h2>
            <p className="text-lg text-gray-200 mb-8">
              PH9 is a transparent, technology-driven participation platform
              where every engagement creates lasting value. One identity. One
              lifetime record. Structured opportunities.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="bg-[var(--gold)] hover:bg-[var(--gold-dark)] text-[var(--primary-dark)] px-6 py-3 rounded-xl font-semibold"
              >
                Download on App Store
              </a>
              <a
                href="#"
                className="border border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--primary-dark)] px-6 py-3 rounded-xl font-semibold"
              >
                Get it on Play Store
              </a>
            </div>
          </div>

          <div className="bg-[var(--primary-light)] rounded-2xl h-80 flex items-center justify-center text-gray-200">
            <span className="text-sm">
              <video
                controls
                preload="metadata"
                width="100%"
                // poster="/videos/poster.jpg" // optional
              >
                <source src={"https://youtu.be/UJDpNBHVTJM"} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </span>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12">
            Why PH9 Exists
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "One Identity for Life",
                text: "Each subscriber receives a permanent, unique PH9 ID that carries participation history and future benefits.",
              },
              {
                title: "Fair & Transparent",
                text: "Automated draws, auditable systems, and strict rules ensure equal opportunity for everyone.",
              },
              {
                title: "Long-Term Value",
                text: "Participation is never wasted. Your PH9 ID unlocks loyalty, access, and ecosystem benefits over time.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white p-8 rounded-2xl shadow-sm"
              >
                <h4 className="font-semibold text-lg mb-3">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-6">About PH9</h3>
          <div>
            <p>
              PH9 is a digital platform built to create engaging, transparent,
              and well-structured participation experiences for Nigerians
              everywhere.
            </p>

            <p className="mt-5">
              We designed PH9 to be simple, intuitive, and mobile-first, making
              it easy for users to participate from anywhere in the world.
              Through a secure ticket-based system, PH9 enables access to
              curated participation events that are thoughtfully organized and
              responsibly managed.
            </p>

            <p className="mt-5">
              Our platform emphasizes fairness, accountability, and user trust.
              Every process on PH9 is system-driven, verifiable, and designed to
              ensure a smooth and reliable experience for all participants.
            </p>

            <p className="mt-5">
              PH9 operates through affiliated entities: POWERHOUSE9JA LTD
              (Nigeria) serves as the primary operating company, overseeing
              platform operations and program management.
            </p>

            <p className="mt-5">
              POWERHOUSE9JA LLC (USA) supports international distribution and
              acts as the platform publisher for global app marketplaces.
            </p>

            <p className="mt-5">
              At PH9, our mission is to connect Nigerians across borders through
              meaningful digital participation powered by technology,
              transparency, and community.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[var(--primary)] text-white text-center">
        <h3 className="text-3xl font-bold mb-6">Start Participating Today</h3>
        <p className="text-lg text-gray-200 mb-8">
          One identity. Transparent rules. Long-term value.
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="#"
            className="bg-[var(--gold)] hover:bg-[var(--gold-dark)] text-[var(--primary-dark)] px-8 py-4 rounded-xl font-semibold"
          >
            App Store
          </a>
          <a
            href="#"
            className="border border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--primary-dark)] px-8 py-4 rounded-xl font-semibold"
          >
            Play Store
          </a>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}

function FAQ({ question, answer }: { question: string; answer: string }) {
  return (
    <div>
      <h4 className="font-semibold">{question}</h4>
      <p className="text-sm text-gray-600">{answer}</p>
    </div>
  );
}
