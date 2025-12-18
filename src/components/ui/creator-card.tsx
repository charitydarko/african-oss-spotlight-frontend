'use client';

import Link from 'next/link';
import { Creator } from '@/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Github } from 'lucide-react';

interface CreatorCardProps {
  creator: Creator;
}

export function CreatorCard({ creator }: CreatorCardProps) {
  const initials = creator.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <Link href={`/creators/${creator.handle}`}>
      <Card className="group h-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:border-primary/50 cursor-pointer">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <Avatar className="h-20 w-20 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all">
              <AvatarImage src={creator.avatar} alt={creator.name} />
              <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                {initials}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-2 w-full">
              <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                {creator.name}
              </h3>

              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <span className="text-xl">
                  {creator.country === 'Nigeria'
                    ? '🇳🇬'
                    : creator.country === 'Kenya'
                      ? '🇰🇪'
                      : creator.country === 'South Africa'
                        ? '🇿🇦'
                        : creator.country === 'Ghana'
                          ? '🇬🇭'
                          : creator.country === 'Egypt'
                            ? '🇪🇬'
                            : '🌍'}
                </span>
                <span>{creator.country}</span>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
                {creator.bio}
              </p>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 pb-6">
          <div className="flex flex-wrap gap-1.5 justify-center">
            {creator.techStack.slice(0, 3).map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs px-2 py-0.5">
                {tech}
              </Badge>
            ))}
            {creator.techStack.length > 3 && (
              <Badge variant="outline" className="text-xs px-2 py-0.5">
                +{creator.techStack.length - 3}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Github className="h-3.5 w-3.5" />
            <span>@{creator.handle}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
