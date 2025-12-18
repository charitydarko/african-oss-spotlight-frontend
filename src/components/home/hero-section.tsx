import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 sm:pt-28">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background" />

        {/* Animated gradient orbs */}
        <div
          className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: '4s' }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary/15 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: '6s', animationDelay: '1s' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: '5s', animationDelay: '2s' }}
        />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        {/* Radial gradient overlay for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,background_100%)]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm text-sm font-medium animate-fade-in">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Celebrating African Innovation
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight animate-fade-in-up">
            Discover Amazing{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient">
                African
              </span>
              <span className="absolute inset-0 blur-2xl bg-gradient-to-r from-primary/50 via-secondary/50 to-accent/50" />
            </span>
            <br />
            Open Source Creators
          </h1>

          {/* Supporting copy */}
          <p
            className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          >
            Showcasing the brilliant minds building innovative open-source projects across Africa.
            Discover creators, explore projects, and join a thriving community.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            <Button
              asChild
              size="lg"
              className="text-base px-8 h-12 group shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
            >
              <Link href="/creators">
                Browse Creators
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-base px-8 h-12 border-2 hover:bg-primary/5"
            >
              <Link href="/nominate">Nominate a Creator</Link>
            </Button>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-8 pt-16 max-w-3xl mx-auto animate-fade-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="space-y-2 group cursor-default">
              <p className="text-4xl sm:text-5xl font-bold bg-gradient-to-br from-primary to-primary/60 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                50+
              </p>
              <p className="text-sm sm:text-base text-muted-foreground">Creators</p>
            </div>
            <div className="space-y-2 group cursor-default">
              <p className="text-4xl sm:text-5xl font-bold bg-gradient-to-br from-secondary to-secondary/60 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                200+
              </p>
              <p className="text-sm sm:text-base text-muted-foreground">Projects</p>
            </div>
            <div className="space-y-2 group cursor-default">
              <p className="text-4xl sm:text-5xl font-bold bg-gradient-to-br from-accent to-accent/60 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                15+
              </p>
              <p className="text-sm sm:text-base text-muted-foreground">Countries</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 rounded-full bg-muted-foreground/50" />
        </div>
      </div>
    </section>
  );
}
