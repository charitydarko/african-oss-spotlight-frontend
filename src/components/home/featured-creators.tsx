import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CreatorCard } from '@/components/ui/creator-card';
import { getFeaturedCreators } from '@/lib/mock-data';
import { ArrowRight } from 'lucide-react';

export function FeaturedCreators() {
  const creators = getFeaturedCreators(6);

  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold">Featured Creators</h2>
            <p className="text-lg text-muted-foreground">
              Meet some of the amazing developers building the future
            </p>
          </div>
          <Button asChild variant="outline" className="hidden sm:flex">
            <Link href="/creators">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {creators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>

        <div className="flex justify-center mt-8 sm:hidden">
          <Button asChild variant="outline">
            <Link href="/creators">
              View All Creators
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
