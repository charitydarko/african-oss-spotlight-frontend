'use client';

import Link from 'next/link';
import { Project } from '@/types';
import { getCreatorById } from '@/lib/mock-data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ExternalLink, Star, GitFork } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const creator = getCreatorById(project.creatorId);

  return (
    <Card className="group h-full flex flex-col transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:border-primary/50">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-1">
            {project.name}
          </CardTitle>
          <Link
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-muted-foreground hover:text-primary transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3">{project.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs px-2 py-0.5">
              {tech}
            </Badge>
          ))}
          {project.techStack.length > 4 && (
            <Badge variant="outline" className="text-xs px-2 py-0.5">
              +{project.techStack.length - 4}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            <span>{project.stars.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <GitFork className="h-3.5 w-3.5" />
            <span>{project.forks.toLocaleString()}</span>
          </div>
          {project.language && (
            <>
              <span>•</span>
              <span>{project.language}</span>
            </>
          )}
        </div>
      </CardContent>

      {creator && (
        <CardFooter className="pt-4 border-t">
          <Link
            href={`/creators/${creator.handle}`}
            className="flex items-center gap-2 text-sm hover:text-primary transition-colors w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Avatar className="h-6 w-6">
              <AvatarImage src={creator.avatar} alt={creator.name} />
              <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                {creator.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </AvatarFallback>
            </Avatar>
            <span className="text-muted-foreground">
              by <span className="font-medium text-foreground">{creator.name}</span>
            </span>
          </Link>
        </CardFooter>
      )}
    </Card>
  );
}
