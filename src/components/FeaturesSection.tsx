import { Activity, Bell, BarChart3, Shield, Zap, Eye } from 'lucide-react';

const features = [
  {
    icon: Activity,
    title: 'Real-Time Monitoring',
    description:
      'Track network performance metrics in real-time with sub-second data refresh rates across all connected devices.',
  },
  {
    icon: Bell,
    title: 'Smart Alerts',
    description:
      'Intelligent alerting system that learns your network patterns and notifies you only when genuine issues arise.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description:
      'Comprehensive dashboards and reports that help you understand trends and plan capacity effectively.',
  },
  {
    icon: Shield,
    title: 'Security Monitoring',
    description:
      'Detect unauthorized access, unusual traffic patterns, and potential security threats in real-time.',
  },
  {
    icon: Zap,
    title: 'Automated Response',
    description:
      'Set up automated remediation workflows that respond to common issues without human intervention.',
  },
  {
    icon: Eye,
    title: 'Full Visibility',
    description:
      'Gain complete visibility across your entire network topology, from edge devices to core infrastructure.',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Features</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Everything You Need for Complete Network Control
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Our platform provides a comprehensive suite of tools designed to keep your network running smoothly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-cyan-50 group-hover:bg-primary/10 rounded-xl flex items-center justify-center mb-6 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
