import { CheckCircle } from 'lucide-react';

const benefits = [
  'Reduce downtime by up to 90% with proactive monitoring',
  'Cut operational costs with automated issue detection',
  'Scale effortlessly from 10 to 10,000+ devices',
  'Comply with industry standards and regulations',
  'Empower your team with actionable insights',
  'Integrate seamlessly with your existing tools',
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 md:py-28 bg-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Benefits</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
              Why Leading Teams Choose Our Platform
            </h2>
            <p className="mt-4 text-gray-600 text-lg">
              Organizations of all sizes trust our network monitoring solution to keep their
              infrastructure healthy and their teams productive.
            </p>

            <ul className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Network Health</h3>
                <span className="bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full">Excellent</span>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Uptime', value: 99.97, color: 'bg-primary' },
                  { label: 'Bandwidth', value: 72, color: 'bg-accent' },
                  { label: 'Latency', value: 15, color: 'bg-green-500' },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">{metric.label}</span>
                      <span className="font-medium text-gray-900">{metric.value}%</span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${metric.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${metric.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">847</div>
                  <div className="text-xs text-gray-500">Devices</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">12</div>
                  <div className="text-xs text-gray-500">Alerts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">3ms</div>
                  <div className="text-xs text-gray-500">Latency</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
