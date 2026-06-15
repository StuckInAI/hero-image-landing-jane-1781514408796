import { Download, Settings, Rocket } from 'lucide-react';

const steps = [
  {
    icon: Download,
    step: '01',
    title: 'Install & Connect',
    description:
      'Deploy our lightweight agent on your network. Auto-discovery finds all devices within minutes.',
  },
  {
    icon: Settings,
    step: '02',
    title: 'Configure & Customize',
    description:
      'Set thresholds, create custom dashboards, and configure alert policies tailored to your needs.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Monitor & Optimize',
    description:
      'Start receiving real-time insights. Use analytics to optimize performance and prevent issues.',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Get Up and Running in Minutes
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Our streamlined setup process gets you from zero to full network visibility in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={step.title} className="relative text-center">
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-14 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/30 to-primary/5" />
              )}
              <div className="relative inline-flex items-center justify-center w-28 h-28 bg-gradient-to-br from-cyan-50 to-primary/10 rounded-3xl mb-6">
                <step.icon className="w-10 h-10 text-primary" />
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white text-sm font-bold rounded-full flex items-center justify-center">
                  {step.step}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 max-w-xs mx-auto">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
