import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Calendar, User, Heart, Share2, Sparkles, Award, Globe, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { HiddenGem } from './hiddenGemsData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HiddenGemDetailProps {
  location: HiddenGem;
  onBack: () => void;
}

export function HiddenGemDetail({ location, onBack }: HiddenGemDetailProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-[hsl(var(--temple-deep-blue))]/5 to-background">
      {/* Back Button */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="hover:bg-accent/10 hover:text-accent"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Hidden Gems
          </Button>
        </div>
      </div>

      {/* Hero Image Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[60vh] md:h-[70vh] overflow-hidden"
      >
        <ImageWithFallback
          src={location.image}
          alt={location.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Badge className="mb-4 bg-[hsl(var(--temple-gold))] text-foreground px-4 py-2">
                {location.tag}
              </Badge>
              <h1 className="text-4xl md:text-6xl mb-4 text-white">
                {location.name}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 flex items-center gap-3">
                <MapPin className="w-6 h-6" />
                {location.location}
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Info Cards Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid md:grid-cols-2 gap-4"
            >
              {location.era && (
                <Card className="border-2 border-accent/20">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-accent mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Era</p>
                        <p className="font-semibold">{location.era}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {location.category && (
                <Card className="border-2 border-[hsl(var(--temple-gold))]/20">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-[hsl(var(--temple-gold))] mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Category</p>
                        <p className="font-semibold">{location.category}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {location.builtIn && (
                <Card className="border-2 border-accent/20">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-accent mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Built In</p>
                        <p className="font-semibold">{location.builtIn}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {location.builtBy && (
                <Card className="border-2 border-accent/20">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <User className="w-5 h-5 text-accent mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Built By</p>
                        <p className="font-semibold">{location.builtBy}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {location.dedicatedTo && (
                <Card className="border-2 border-[hsl(var(--temple-gold))]/20">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <Heart className="w-5 h-5 text-[hsl(var(--temple-gold))] mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Dedicated To</p>
                        <p className="font-semibold">{location.dedicatedTo}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {location.civilization && (
                <Card className="border-2 border-[hsl(var(--temple-deep-blue))]/20">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <Globe className="w-5 h-5 text-[hsl(var(--temple-deep-blue))] mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Civilization</p>
                        <p className="font-semibold">{location.civilization}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {location.bestTime && (
                <Card className="border-2 border-accent/20">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-accent mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Best Time to Visit</p>
                        <p className="font-semibold">{location.bestTime}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {location.visitorInfo && (
                <Card className="border-2 border-[hsl(var(--temple-deep-blue))]/20">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[hsl(var(--temple-deep-blue))] mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Visitor Info</p>
                        <p className="font-semibold">{location.visitorInfo}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {location.nearbyAttractions && (
                <Card className="border-2 border-[hsl(var(--temple-gold))]/20">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[hsl(var(--temple-gold))] mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Nearby Attractions</p>
                        <p className="font-semibold">{location.nearbyAttractions}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>

            {/* Architecture Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="border-2 border-[hsl(var(--temple-deep-blue))]/30 bg-gradient-to-br from-[hsl(var(--temple-deep-blue))]/10 to-transparent">
                <CardContent className="p-8">
                  <h3 className="mb-4 flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-[hsl(var(--temple-deep-blue))]" />
                    Architecture
                  </h3>
                  <p className="text-xl">{location.architecture}</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* The Story Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="border-2 border-accent/30">
                <CardContent className="p-8">
                  <h2 className="mb-6">{location.headingStory}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                    {location.description}
                  </p>

                  {/* Historical Significance */}
                  {location.historicalSignificance && (
                    <div className="mb-8 p-6 bg-[hsl(var(--temple-deep-blue))]/10 rounded-lg border-2 border-[hsl(var(--temple-deep-blue))]/20">
                      <h4 className="mb-3 text-[hsl(var(--temple-deep-blue))]">Historical Significance</h4>
                      <p className="text-foreground leading-relaxed">
                        {location.historicalSignificance}
                      </p>
                    </div>
                  )}

                  {/* Did You Know Section */}
                  <div className="bg-gradient-to-r from-[hsl(var(--temple-gold))]/10 to-accent/10 rounded-lg p-6 border-2 border-[hsl(var(--temple-gold))]/30">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-[hsl(var(--temple-gold))]/20 flex items-center justify-center">
                          <Sparkles className="w-6 h-6 text-[hsl(var(--temple-gold))]" />
                        </div>
                      </div>
                      <div>
                        <h4 className="mb-2 text-[hsl(var(--temple-gold))]">Did You Know?</h4>
                        <p className="text-foreground leading-relaxed">
                          {location.didYouKnow}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="border-2 border-accent/30">
                  <CardContent className="p-6 space-y-3">
                    <Button className="w-full bg-gradient-to-r from-accent to-[hsl(var(--temple-gold))] hover:opacity-90 text-white shadow-lg">
                      <Heart className="w-4 h-4 mr-2" />
                      Add to Wishlist
                    </Button>
                    <Button variant="outline" className="w-full border-2">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share This Gem
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Quick Facts */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="border-2 border-[hsl(var(--temple-deep-blue))]/30">
                  <CardContent className="p-6">
                    <h4 className="mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-[hsl(var(--temple-deep-blue))]" />
                      Location Details
                    </h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="text-muted-foreground">State</span>
                        <span className="font-semibold">{location.state}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="text-muted-foreground">Location</span>
                        <span className="font-semibold text-right">{location.location}</span>
                      </div>
                      {location.status && (
                        <div className="flex justify-between py-2 border-b border-border">
                          <span className="text-muted-foreground">Status</span>
                          <span className="font-semibold">{location.status}</span>
                        </div>
                      )}
                      {location.features && (
                        <div className="flex justify-between py-2">
                          <span className="text-muted-foreground">Features</span>
                          <span className="font-semibold text-right">{location.features}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Visit Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Card className="border-2 border-[hsl(var(--temple-gold))]/30 bg-gradient-to-br from-[hsl(var(--temple-gold))]/5 to-transparent">
                  <CardContent className="p-6">
                    <h4 className="mb-4 text-[hsl(var(--temple-gold))]">Plan Your Visit</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      This hidden gem is waiting to be discovered. Plan your trip and experience the wonder of India's heritage treasures.
                    </p>
                    <Button
                      variant="outline"
                      className="w-full border-2 border-[hsl(var(--temple-gold))] text-[hsl(var(--temple-gold))] hover:bg-[hsl(var(--temple-gold))] hover:text-white"
                      onClick={() => {
                        const query = encodeURIComponent(`${location.name} ${location.location}`);
                        window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
                      }}
                    >
                      Get Directions
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
