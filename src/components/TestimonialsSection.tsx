import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'VP of Engineering, TechCorp',
    quote:
      'This platform transformed how we manage our network. We reduced downtime by 85% in the first quarter alone.',
    rating: 5,
  },
  {
    name: 'Michael Rodriguez',
    role: 'IT Director, HealthFirst',
    quote:
      'The intelligent alerting is a game-changer. No more alert fatigue — we only get notified about real issues now.',
    rating: 5,
  },
  {
    name: 'Emily Watson',
    role: 'Network Admin, EduGlobal',
    quote:
      'Setup was incredibly easy. We went from zero to full monitoring of 500+ devices in under an hour.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Loved by IT Teams Everywhere
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-8 shadow-lg shadow-gray-100/50 border border-gray-100"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">"{t.quote}"</p>
              <div>
                <div className="font-semibold text-gray-900">{t.name}</div>
                <div className="text-sm text-gray-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
