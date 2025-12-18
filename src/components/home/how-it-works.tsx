import { UserPlus, CheckCircle, Sparkles } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      number: '01',
      title: 'Nominate a Creator',
      description:
        'Know an amazing African open-source creator? Submit their GitHub profile through our simple nomination form.',
    },
    {
      icon: CheckCircle,
      number: '02',
      title: 'Community Review',
      description:
        'Our community reviews nominations to ensure quality and authenticity. We verify GitHub activity and project impact.',
    },
    {
      icon: Sparkles,
      number: '03',
      title: 'Public Spotlight',
      description:
        'Approved creators get featured on the platform, gaining visibility and recognition for their amazing work.',
    },
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold">How It Works</h2>
          <p className="text-lg text-muted-foreground">
            Three simple steps to get African creators the recognition they deserve
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center space-y-4 p-8"
              >
                {/* Connector line (hidden on mobile, shown on desktop between cards) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}

                <div className="relative">
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center relative z-10">
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">
                    {step.number}
                  </div>
                </div>

                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
