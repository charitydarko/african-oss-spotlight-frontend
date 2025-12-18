import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ProjectCard } from '@/components/ui/project-card';
import { getFeaturedProjects } from '@/lib/mock-data';
import { ArrowRight } from 'lucide-react';

export function FeaturedProjects() {
  const projects = getFeaturedProjects(6);

  return (
    <section className="py-16 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold">Featured Projects</h2>
            <p className="text-lg text-muted-foreground">
              Explore innovative open-source projects from across Africa
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
