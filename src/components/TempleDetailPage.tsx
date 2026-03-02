import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Crown, Heart, Building2, MapPin, Box, Headphones, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Temple } from './templeData';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from './LanguageContext';
import { useTranslatedTemple } from './useTranslatedContent';

interface TempleDetailPageProps {
  temple: Temple;
  onBack: () => void;
}

export function TempleDetailPage({ temple, onBack }: TempleDetailPageProps) {
  const [currentFeatureIndex, setCurrentFeatureIndex] = useState(0);
  const { t } = useLanguage();
  const translatedTemple = useTranslatedTemple(temple.id) || temple;

  const nextFeature = () => {
    setCurrentFeatureIndex((prev) =>
      prev === translatedTemple.mustSeeFeatures.length - 1 ? 0 : prev + 1
    );
  };

  const prevFeature = () => {
    setCurrentFeatureIndex((prev) =>
      prev === 0 ? translatedTemple.mustSeeFeatures.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar with Breadcrumb */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={onBack}
              className="hover:bg-secondary"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('detail.backToTemples')}
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="hover:text-foreground cursor-pointer" onClick={onBack}>
                {t('nav.temples')}
              </span>
              <span>/</span>
              <span className="text-foreground">{translatedTemple.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[60vh] min-h-[500px] overflow-hidden"
      >
        <div className="absolute inset-0">
          <ImageWithFallback
            src={translatedTemple.image}
            alt={translatedTemple.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Badge className="mb-4 bg-[hsl(var(--temple-gold))] text-white">{translatedTemple.era}</Badge>
            <h1 className="text-white mb-2 text-5xl md:text-6xl">{translatedTemple.name}</h1>
            <div className="flex items-center gap-2 text-white/90">
              <MapPin className="w-5 h-5" />
              <p className="text-xl">{translatedTemple.locationCity}</p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* At a Glance Section */}
      <div className="container mx-auto px-4 -mt-16 relative z-10 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <Card className="bg-card shadow-xl border-2 hover:border-accent transition-colors">
            <CardContent className="p-6 text-center">
              <Calendar className="w-8 h-8 mx-auto mb-3 text-accent" />
              <p className="text-sm text-muted-foreground mb-1">{t('detail.builtIn')}</p>
              <p className="font-medium">{translatedTemple.builtIn}</p>
            </CardContent>
          </Card>

          <Card className="bg-card shadow-xl border-2 hover:border-accent transition-colors">
            <CardContent className="p-6 text-center">
              <Crown className="w-8 h-8 mx-auto mb-3 text-accent" />
              <p className="text-sm text-muted-foreground mb-1">{t('detail.builtBy')}</p>
              <p className="font-medium">{translatedTemple.builtBy}</p>
            </CardContent>
          </Card>

          <Card className="bg-card shadow-xl border-2 hover:border-accent transition-colors">
            <CardContent className="p-6 text-center">
              <Heart className="w-8 h-8 mx-auto mb-3 text-accent" />
              <p className="text-sm text-muted-foreground mb-1">{t('detail.dedicatedTo')}</p>
              <p className="font-medium">{translatedTemple.dedicatedTo}</p>
            </CardContent>
          </Card>

          <Card className="bg-card shadow-xl border-2 hover:border-accent transition-colors">
            <CardContent className="p-6 text-center">
              <Building2 className="w-8 h-8 mx-auto mb-3 text-accent" />
              <p className="text-sm text-muted-foreground mb-1">{t('detail.architecture')}</p>
              <p className="font-medium">{translatedTemple.architecture}</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Description Section */}
      <div className="container mx-auto px-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Left Column - Story */}
          <div>
            <div className="mb-6">
              <Badge className="mb-4 bg-[hsl(var(--temple-deep-blue))] text-white">{t('detail.story')}</Badge>
              <h2 className="mb-4">{t('detail.legacyOf')} {translatedTemple.name}</h2>
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {translatedTemple.description}
            </p>
            <div className="mt-6 p-4 bg-secondary rounded-lg border-l-4 border-accent">
              <p className="text-sm">
                <strong>{t('detail.didYouKnow')}</strong> {translatedTemple.funFact}
              </p>
            </div>
          </div>

          {/* Right Column - Map/Visual */}
          <div className="relative">
            <Card className="overflow-hidden h-full shadow-lg">
              <CardContent className="p-0 h-full min-h-[400px]">
                <div className="relative h-full">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1619392553201-3d9ab3169271?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYSUyMG1hcHxlbnwxfHx8fDE3NjA3NjQ3MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="India Map"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--temple-deep-blue))]/90 to-transparent flex items-end p-6">
                    <div className="text-white">
                      <h3 className="text-white mb-2">Location Highlights</h3>
                      <p className="text-white/90">
                        {temple.locationCity} | {temple.region}ern India
                      </p>
                      <div className="mt-4 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">UNESCO World Heritage Site</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>

      {/* Must-See Features Section */}
      <div className="bg-gradient-to-b from-background to-secondary py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-[hsl(var(--temple-gold))] text-white">{t('detail.highlights')}</Badge>
            <h2 className="text-4xl mb-4">{t('detail.keyMarvels')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('detail.featuresDesc')}
            </p>
          </motion.div>

          {/* Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative max-w-4xl mx-auto"
          >
            {/* Feature Card */}
            <Card className="overflow-hidden shadow-2xl">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-[300px] md:h-[400px] overflow-hidden">
                    <ImageWithFallback
                      src={translatedTemple.mustSeeFeatures[currentFeatureIndex].image}
                      alt={translatedTemple.mustSeeFeatures[currentFeatureIndex].title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-sm">
                        {currentFeatureIndex + 1} / {translatedTemple.mustSeeFeatures.length}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col justify-center bg-card">
                    <Badge className="mb-4 w-fit bg-accent text-white">
                      {t('detail.feature')} {currentFeatureIndex + 1}
                    </Badge>
                    <h3 className="mb-4">
                      {translatedTemple.mustSeeFeatures[currentFeatureIndex].title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {translatedTemple.mustSeeFeatures[currentFeatureIndex].description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              onClick={prevFeature}
              className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-card shadow-lg hover:bg-accent hover:text-white transition-colors"
              aria-label="Previous feature"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={nextFeature}
              className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-card shadow-lg hover:bg-accent hover:text-white transition-colors"
              aria-label="Next feature"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {translatedTemple.mustSeeFeatures.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentFeatureIndex(index)}
                  className={`h-2 rounded-full transition-all ${index === currentFeatureIndex
                      ? 'w-8 bg-accent'
                      : 'w-2 bg-muted hover:bg-muted-foreground'
                    }`}
                  aria-label={`Go to feature ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Card className="bg-gradient-to-br from-[hsl(var(--temple-deep-blue))]/10 to-accent/10 border-2 border-accent/20 overflow-hidden shadow-2xl">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-foreground mb-4">{t('detail.readyTo')} {translatedTemple.name}?</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                {t('detail.immerseDesc')}
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <Button
                  size="lg"
                  className="bg-[hsl(var(--temple-deep-blue))] text-primary-foreground hover:bg-[hsl(var(--temple-deep-blue))]/90 h-14"
                >
                  <Headphones className="w-5 h-5 mr-2" />
                  {t('detail.beginVR')}
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-[hsl(var(--temple-deep-blue))] text-[hsl(var(--temple-deep-blue))] hover:bg-[hsl(var(--temple-deep-blue))] hover:text-primary-foreground h-14"
                >
                  <Box className="w-5 h-5 mr-2" />
                  {t('detail.explore3D')}
                </Button>
              </div>

              <p className="text-sm text-muted-foreground mt-6">
                {t('detail.premiumAccess')}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
