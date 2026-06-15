import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function CTASection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section id="cta" className="py-20 md:py-28 bg-gradient-to-br from-secondary via-primary-dark to-primary">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Ready to Take Control of Your Network?
        </h2>
        <p className="mt-4 text-lg text-cyan-100">
          Start your free 14-day trial today. No credit card required.
        </p>

        {submitted ? (
          <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="text-2xl mb-2">🎉</div>
            <h3 className="text-xl font-semibold text-white">You're all set!</h3>
            <p className="text-cyan-100 mt-2">
              Check your inbox for next steps to get started.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-cyan-200 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary-dark px-8 py-3.5 rounded-xl font-semibold hover:bg-cyan-50 transition-colors"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        )}

        <p className="mt-6 text-sm text-cyan-200">
          Free 14-day trial · No credit card · Cancel anytime
        </p>
      </div>
    </section>
  );
}
