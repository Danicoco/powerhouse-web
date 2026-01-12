export default function HomePage() {
  return (
    <main className="font-[Inter,system-ui,sans-serif] text-gray-900">
      {/* Navigation */}
      <header className="bg-[var(--primary)] text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">PH9</h1>
          <nav className="space-x-6 text-sm">
            <a href="#about" className="hover:text-[var(--gold)]">About Us</a>
            <a href="#faq" className="hover:text-[var(--gold)]">FAQ</a>
            <a href="#contact" className="hover:text-[var(--gold)]">Contact Us</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[var(--primary-dark)] text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Winners Without Losers.
            </h2>
            <p className="text-lg text-gray-200 mb-8">
              PH9 is a transparent, technology-driven participation platform where every engagement creates lasting value.
              One identity. One lifetime record. Structured opportunities.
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
            <span className="text-sm">App Preview Placeholder</span>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12">Why PH9 Exists</h3>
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
              <div key={item.title} className="bg-white p-8 rounded-2xl shadow-sm">
                <h4 className="font-semibold text-lg mb-3">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-6">About PH9</h3>
          <p className="text-lg text-gray-600">
            PH9 (PowerHouse9ja) is built to redefine participation. We combine technology, fairness,
            and long-term thinking to create a trusted ecosystem where engagement always matters.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h3>
          <div className="space-y-6">
            <FAQ
              question="Is PH9 gambling?"
              answer="No. PH9 does not involve betting, cash rewards, or financial returns."
            />
            <FAQ
              question="Can I win more than one house?"
              answer="No. PH9 enforces a strict one-house-per-person lifetime rule."
            />
            <FAQ
              question="What happens if I’m not selected?"
              answer="Your participation is retained, and your PH9 ID continues to unlock future benefits."
            />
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
      <footer id="contact" className="bg-[var(--primary-dark)] text-gray-300 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm">
          <p>© 2026 PH9 – PowerHouse9ja. All rights reserved.</p>
        </div>
      </footer>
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
