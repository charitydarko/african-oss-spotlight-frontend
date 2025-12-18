import { notFound } from 'next/navigation';
import { getCreatorByHandle, getProjectsByCreatorId } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ProjectCard } from '@/components/ui/project-card';
import { Github, Twitter, Linkedin, Globe, MapPin, CheckCircle } from 'lucide-react';
import Link from 'next/link';

interface CreatorProfilePageProps {
  params: Promise<{
    handle: string;
  }>;
}

export default async function CreatorProfilePage({ params }: CreatorProfilePageProps) {
  const { handle } = await params;
  const creator = getCreatorByHandle(handle);

  if (!creator) {
    notFound();
  }

  const projects = getProjectsByCreatorId(creator.id);
  const featuredProject = creator.featuredProjectId
    ? projects.find((p) => p.id === creator.featuredProjectId)
    : projects[0];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Profile Header */}
      <div className="max-w-4xl mx-auto mb-12">
        <Card>
          <CardContent className="pt-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Avatar */}
              <Avatar className="h-32 w-32 ring-4 ring-primary/20">
                <AvatarImage src={creator.avatar} alt={creator.name} />
                <AvatarFallback className="bg-primary text-primary-foreground text-3xl">
                  {creator.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </AvatarFallback>
              </Avatar>

              {/* Info */}
              <div className="flex-1 space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-3xl font-bold">{creator.name}</h1>
                    {creator.verified && (
                      <CheckCircle className="h-6 w-6 text-primary fill-primary" />
                    )}
                  </div>
                  <p className="text-muted-foreground">@{creator.handle}</p>
                </div>

                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>
                    {creator.country}, {creator.region}
                  </span>
                </div>

                <p className="text-lg">{creator.bio}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {creator.techStack.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Social Links */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button asChild variant="outline" size="sm">
                    <Link
                      href={creator.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      GitHub
                    </Link>
                  </Button>
                  {creator.socialLinks.twitter && (
                    <Button asChild variant="outline" size="sm">
                      <Link
                        href={creator.socialLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Twitter className="h-4 w-4 mr-2" />
                        Twitter
                      </Link>
                    </Button>
                  )}
                  {creator.socialLinks.linkedin && (
                    <Button asChild variant="outline" size="sm">
                      <Link
                        href={creator.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="h-4 w-4 mr-2" />
                        LinkedIn
                      </Link>
                    </Button>
                  )}
                  {creator.socialLinks.website && (
                    <Button asChild variant="outline" size="sm">
                      <Link
                        href={creator.socialLinks.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Globe className="h-4 w-4 mr-2" />
                        Website
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator className="my-12" />

      {/* Featured Project */}
      {featuredProject && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured Project</h2>
          <div className="max-w-2xl">
            <ProjectCard project={featuredProject} />
          </div>
        </div>
      )}

      {/* All Projects */}
      <div>
        <h2 className="text-2xl font-bold mb-6">All Projects ({projects.length})</h2>
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No projects yet</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
