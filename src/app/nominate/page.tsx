'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { CheckCircle, Sparkles } from 'lucide-react';

export default function NominatePage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    creatorName: '',
    githubHandle: '',
    linkedin: '',
    twitter: '',
    tiktok: '',
    instagram: '',
    reason: '',
    nominatorName: '',
    nominatorEmail: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to an API
    console.log('Nomination submitted:', formData);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12">
        <div className="max-w-2xl mx-auto">
          <Card className="border-primary/50">
            <CardContent className="pt-12 pb-12 text-center space-y-6">
              <div className="flex justify-center">
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle className="h-12 w-12 text-primary" />
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl font-bold">Thank You!</h2>
                <p className="text-lg text-muted-foreground">
                  Your nomination has been received successfully.
                </p>
              </div>

              <div className="bg-muted/50 rounded-lg p-6 space-y-3 text-left">
                <h3 className="font-semibold">What happens next?</h3>
                <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                  <li>Our community will review the nomination</li>
                  <li>We'll verify the creator's GitHub activity and projects</li>
                  <li>If approved, the creator will be featured on the platform</li>
                  <li>You'll receive an email notification about the status</li>
                </ol>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button onClick={() => setSubmitted(false)} variant="outline">
                  Submit Another Nomination
                </Button>
                <Button asChild>
                  <a href="/creators">Browse Creators</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            <span>Help us grow the community</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Nominate a Creator</h1>
          <p className="text-lg text-muted-foreground">
            Know an amazing African open-source creator? Help us showcase their work to the world.
          </p>
        </div>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>Creator Information</CardTitle>
            <CardDescription>Tell us about the creator you'd like to nominate</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Creator Details */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="creatorName">Creator's Full Name *</Label>
                  <Input
                    id="creatorName"
                    name="creatorName"
                    placeholder="e.g., John Doe"
                    value={formData.creatorName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="githubHandle">GitHub Username *</Label>
                  <Input
                    id="githubHandle"
                    name="githubHandle"
                    placeholder="e.g., johndoe"
                    value={formData.githubHandle}
                    onChange={handleChange}
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter the GitHub username without the @ symbol
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="linkedin">LinkedIn Profile</Label>
                  <Input
                    id="linkedin"
                    name="linkedin"
                    placeholder="e.g., johndoe or linkedin.com/in/johndoe"
                    value={formData.linkedin}
                    onChange={handleChange}
                  />
                  <p className="text-xs text-muted-foreground">
                    Optional: LinkedIn username or full URL
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="twitter">Twitter/X Handle</Label>
                  <Input
                    id="twitter"
                    name="twitter"
                    placeholder="e.g., johndoe"
                    value={formData.twitter}
                    onChange={handleChange}
                  />
                  <p className="text-xs text-muted-foreground">
                    Optional: Enter without the @ symbol
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tiktok">TikTok Handle</Label>
                  <Input
                    id="tiktok"
                    name="tiktok"
                    placeholder="e.g., @johndoe"
                    value={formData.tiktok}
                    onChange={handleChange}
                  />
                  <p className="text-xs text-muted-foreground">Optional: TikTok username</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instagram">Instagram Handle</Label>
                  <Input
                    id="instagram"
                    name="instagram"
                    placeholder="e.g., johndoe"
                    value={formData.instagram}
                    onChange={handleChange}
                  />
                  <p className="text-xs text-muted-foreground">
                    Optional: Enter without the @ symbol
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Why should we feature this creator? *</Label>
                  <textarea
                    id="reason"
                    name="reason"
                    placeholder="Tell us about their projects, contributions, and impact on the open-source community..."
                    value={formData.reason}
                    onChange={handleChange}
                    required
                    className="w-full min-h-[120px] px-3 py-2 rounded-md border border-input bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="font-semibold mb-4">Your Information</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="nominatorName">Your Name *</Label>
                    <Input
                      id="nominatorName"
                      name="nominatorName"
                      placeholder="Your full name"
                      value={formData.nominatorName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nominatorEmail">Your Email *</Label>
                    <Input
                      id="nominatorEmail"
                      name="nominatorEmail"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.nominatorEmail}
                      onChange={handleChange}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      We'll use this to notify you about the nomination status
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
                <p className="font-medium mb-2">Review Process:</p>
                <p>
                  All nominations are reviewed by our community to ensure quality and authenticity.
                  We verify GitHub activity, project impact, and community contributions before
                  featuring creators.
                </p>
              </div>

              <Button type="submit" size="lg" className="w-full">
                Submit Nomination
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
