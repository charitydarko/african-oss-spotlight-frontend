'use client';

import { useState } from 'react';
import { CreatorCard } from '@/components/ui/creator-card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { mockCreators, africanCountries } from '@/lib/mock-data';
import { Creator, AfricanRegion } from '@/types';
import { Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CreatorsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegions, setSelectedRegions] = useState<AfricanRegion[]>([]);
  const [selectedTech, setSelectedTech] = useState<string[]>([]);

  // Get unique regions and tech stacks
  const regions: AfricanRegion[] = Array.from(new Set(mockCreators.map((c) => c.region)));
  const allTechStacks = Array.from(new Set(mockCreators.flatMap((c) => c.techStack)));

  // Filter creators
  const filteredCreators = mockCreators.filter((creator) => {
    const matchesSearch =
      creator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.bio.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRegion = selectedRegions.length === 0 || selectedRegions.includes(creator.region);

    const matchesTech =
      selectedTech.length === 0 || selectedTech.some((tech) => creator.techStack.includes(tech));

    return matchesSearch && matchesRegion && matchesTech;
  });

  const toggleRegion = (region: AfricanRegion) => {
    setSelectedRegions((prev) =>
      prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region],
    );
  };

  const toggleTech = (tech: string) => {
    setSelectedTech((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech],
    );
  };

  const clearFilters = () => {
    setSelectedRegions([]);
    setSelectedTech([]);
    setSearchQuery('');
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Discover African Creators</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse through our community of talented open-source creators from across Africa
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-6">
        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name, handle, or bio..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>

        {/* Filters */}
        <div className="space-y-4">
          {/* Region Filter */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Filter by Region</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {regions.map((region) => (
                <Badge
                  key={region}
                  variant={selectedRegions.includes(region) ? 'default' : 'outline'}
                  className="cursor-pointer hover:bg-primary/90 transition-colors"
                  onClick={() => toggleRegion(region)}
                >
                  {region}
                </Badge>
              ))}
            </div>
          </div>

          {/* Tech Stack Filter */}
          <div>
            <h3 className="font-semibold text-sm mb-3">Filter by Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {allTechStacks.slice(0, 12).map((tech) => (
                <Badge
                  key={tech}
                  variant={selectedTech.includes(tech) ? 'default' : 'outline'}
                  className="cursor-pointer hover:bg-primary/90 transition-colors"
                  onClick={() => toggleTech(tech)}
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          {(selectedRegions.length > 0 || selectedTech.length > 0 || searchQuery) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              Clear all filters
            </Button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filteredCreators.length}</span>{' '}
          creator{filteredCreators.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Creators Grid */}
      {filteredCreators.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCreators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground mb-4">
            No creators found matching your criteria
          </p>
          <Button onClick={clearFilters} variant="outline">
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
