import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Filter, Search, Eye, Sparkles } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { hiddenGems, statesList, HiddenGem } from './hiddenGemsData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from './LanguageContext';

interface HiddenGemsDashboardProps {
  onLocationSelect: (location: HiddenGem) => void;
}

export function HiddenGemsDashboard({ onLocationSelect }: HiddenGemsDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState<string>('all');
  const { t } = useLanguage();

  const filteredLocations = hiddenGems.filter((location) => {
    const matchesSearch = location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.headingStory.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = selectedState === 'all' || location.state === selectedState;
    return matchesSearch && matchesState;
  });

  return (
    <section id="hidden-gems" className="py-20 bg-gradient-to-b from-background via-[#1e3a5f]/5 to-background">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-gradient-to-r from-accent to-[hsl(var(--temple-gold))] text-white px-6 py-2">
            <Sparkles className="w-4 h-4 mr-2" />
            {t('secrets.badge')}
          </Badge>
          <h1 className="text-5xl md:text-6xl mb-6">
            {t('secrets.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            {t('secrets.description')}
          </p>
          
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent"></div>
              <span>{hiddenGems.length} {t('secrets.locations')}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[hsl(var(--temple-gold))]"></div>
              <span>{statesList.length} {t('secrets.states')}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[hsl(var(--temple-deep-blue))]"></div>
              <span>5,000+ {t('secrets.history')}</span>
            </div>
          </div>
        </motion.div>

        {/* Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <Card className="border-2 border-accent/20 shadow-xl">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder={t('secrets.search')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12 border-2 border-border focus:border-accent transition-colors"
                  />
                </div>

                {/* State Filter */}
                <div className="md:w-64">
                  <Select value={selectedState} onValueChange={setSelectedState}>
                    <SelectTrigger className="h-12 border-2 border-border">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder={t('secrets.filter')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t('temples.allStates')}</SelectItem>
                      {statesList.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Active Filters */}
              {(searchTerm || selectedState !== 'all') && (
                <div className="mt-4 flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-muted-foreground">{t('temples.activeFilters')}</span>
                  {searchTerm && (
                    <Badge variant="secondary" className="gap-2">
                      {t('temples.search.label')} "{searchTerm}"
                      <button onClick={() => setSearchTerm('')} className="hover:text-destructive">×</button>
                    </Badge>
                  )}
                  {selectedState !== 'all' && (
                    <Badge variant="secondary" className="gap-2">
                      {t('temples.state.label')} {selectedState}
                      <button onClick={() => setSelectedState('all')} className="hover:text-destructive">×</button>
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedState('all');
                    }}
                    className="h-7 text-xs"
                  >
                    {t('temples.clearAll')}
                  </Button>
                </div>
              )}

              {/* Results Count */}
              <div className="mt-4 text-sm text-muted-foreground text-center">
                {t('secrets.showing')} {filteredLocations.length} {t('secrets.of')} {hiddenGems.length} {t('secrets.locationsCount')}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Locations Grid */}
        {filteredLocations.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredLocations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.05 }}
              >
                <Card 
                  className="overflow-hidden hover:shadow-2xl transition-all duration-500 group cursor-pointer border-2 hover:border-accent h-full flex flex-col"
                  onClick={() => onLocationSelect(location)}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={location.image}
                      alt={location.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    
                    {/* State Badge */}
                    <Badge className="absolute top-4 left-4 bg-[hsl(var(--temple-deep-blue))] text-white border-2 border-white/30">
                      <MapPin className="w-3 h-3 mr-1" />
                      {location.state}
                    </Badge>

                    {/* Tag */}
                    <Badge className="absolute top-4 right-4 bg-[hsl(var(--temple-gold))] text-foreground border-2 border-white/30">
                      {location.tag}
                    </Badge>

                    {/* Title Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-white mb-2 group-hover:text-[hsl(var(--temple-gold))] transition-colors">
                        {location.name}
                      </h3>
                      <p className="text-white/90 text-sm flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {location.location}
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="mb-4">
                      <h4 className="mb-2 text-lg text-foreground">{location.headingStory}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {location.description}
                      </p>
                    </div>

                    {/* Info Pills */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {location.architecture && (
                        <Badge variant="outline" className="text-xs">
                          {location.architecture}
                        </Badge>
                      )}
                      {location.civilization && (
                        <Badge variant="outline" className="text-xs">
                          {location.civilization}
                        </Badge>
                      )}
                      {location.culture && (
                        <Badge variant="outline" className="text-xs">
                          {location.culture}
                        </Badge>
                      )}
                    </div>

                    {/* Dive In Button */}
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        onLocationSelect(location);
                      }}
                      className="w-full mt-auto bg-gradient-to-r from-accent to-[hsl(var(--temple-gold))] hover:opacity-90 text-white shadow-lg group"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      {t('secrets.diveIn')}
                      <Sparkles className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="mb-2">No locations found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search or filters
            </p>
            <Button
              onClick={() => {
                setSearchTerm('');
                setSelectedState('all');
              }}
              variant="outline"
            >
              Clear all filters
            </Button>
          </motion.div>
        )}

        {/* Fun Fact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <Card className="overflow-hidden border-2 border-[hsl(var(--temple-gold))]/30 bg-gradient-to-br from-[hsl(var(--temple-deep-blue))]/10 to-accent/10">
            <CardContent className="p-8 md:p-12 text-center">
              <Sparkles className="w-16 h-16 mx-auto mb-6 text-[hsl(var(--temple-gold))]" />
              <h2 className="mb-4">Did You Know?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                India is home to some of the world's most extraordinary hidden treasures, from a 50,000-year-old meteorite crater lake to floating churches, underground palaces with secret escape routes, and rock-cut temples carved from single pieces of stone!
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
