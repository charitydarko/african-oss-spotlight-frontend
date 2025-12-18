import { Target, Users, Globe } from 'lucide-react';

export function MissionSection() {
  const missions = [
    {
      icon: Target,
      title: 'Our Mission',
      description:
        'To increase visibility and recognition of African open-source work globally, making it easier for the world to discover the incredible talent across the continent.',
    },
    {
      icon: Users,
      title: 'Community First',
      description:
        'Built by the community, for the community. We celebrate collaboration, knowledge sharing, and the spirit of open source that connects us all.',
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description:
        'Showcasing how African developers are contributing to global open-source projects and building solutions that impact millions worldwide.',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Why We Exist</h2>
          <p className="text-lg text-muted-foreground">
            African developers are building amazing things. We're here to make sure the world knows
            about it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {missions.map((mission) => {
            const Icon = mission.icon;
            return (
              <div
                key={mission.title}
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg bg-card border hover:border-primary/50 transition-all duration-300 hover:shadow-md"
              >
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{mission.title}</h3>
                <p className="text-muted-foreground">{mission.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
