import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Calendar, Sparkles, ExternalLink, Map, Search, X, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Temple } from './templeData';
import { MapView } from './MapView';
import { useTranslatedTemples } from './useTranslatedContent';
import { useLanguage } from './LanguageContext';

interface TemplesDashboardProps {
  onTempleSelect: (temple: Temple) => void;
}

export function TemplesDashboard({ onTempleSelect }: TemplesDashboardProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedStyle, setSelectedStyle] = useState<string>('all');
  const [selectedCentury, setSelectedCentury] = useState<string>('all');
  const [selectedDeity, setSelectedDeity] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const { t } = useLanguage();
  const templeData = useTranslatedTemples();

  // Extract unique values for filters
  const uniqueCenturies = useMemo(() => {
    const centuries = new Set(templeData.map(t => t.era));
    return Array.from(centuries).sort();
  }, [templeData]);

  const uniqueDeities = useMemo(() => {
    const deities = new Set<string>();
    templeData.forEach(t => {
      t.dedicatedTo.split(/[,&]/).forEach(deity => {
        const cleaned = deity.trim().replace(/\(.*?\)/g, '').trim();
        if (cleaned) deities.add(cleaned);
      });
    });
    return Array.from(deities).sort();
  }, [templeData]);

  const uniqueStyles = useMemo(() => {
    const styles = new Set(templeData.map(t => t.style));
    return Array.from(styles).sort();
  }, [templeData]);

  // Advanced search and filter
  const filteredTemples = useMemo(() => {
    return templeData.filter((temple) => {
      // Region filter
      const regionMatch = selectedRegion === 'all' || temple.region === selectedRegion;
      
      // Style filter
      const styleMatch = selectedStyle === 'all' || temple.style === selectedStyle;
      
      // Century filter
      const centuryMatch = selectedCentury === 'all' || temple.era === selectedCentury;
      
      // Deity filter
      const deityMatch = selectedDeity === 'all' || temple.dedicatedTo.toLowerCase().includes(selectedDeity.toLowerCase());
      
      // Search query filter (searches multiple fields)
      const searchMatch = searchQuery === '' || 
        temple.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        temple.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        temple.dedicatedTo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        temple.architecture.toLowerCase().includes(searchQuery.toLowerCase()) ||
        temple.builtBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
        temple.era.toLowerCase().includes(searchQuery.toLowerCase()) ||
        temple.style.toLowerCase().includes(searchQuery.toLowerCase()) ||
        temple.funFact.toLowerCase().includes(searchQuery.toLowerCase());

      return regionMatch && styleMatch && centuryMatch && deityMatch && searchMatch;
    });
  }, [templeData, selectedRegion, selectedStyle, selectedCentury, selectedDeity, searchQuery]);

  // Clear all filters
  const clearFilters = () => {
    setSelectedRegion('all');
    setSelectedStyle('all');
    setSelectedCentury('all');
    setSelectedDeity('all');
    setSearchQuery('');
  };

  const hasActiveFilters = selectedRegion !== 'all' || selectedStyle !== 'all' || 
                          selectedCentury !== 'all' || selectedDeity !== 'all' || searchQuery !== '';

  return (
    <section id="temples" className="py-20 bg-gradient-to-b from-background to-[#fff5eb]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-accent text-white">{t('temples.badge')}</Badge>
          <h2 className="text-4xl mb-4">{t('temples.title')}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('temples.description')}
          </p>
        </motion.div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search temples by name, deity, century, architecture, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-12 py-6 text-base rounded-full border-2 border-border focus:border-accent transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 mb-4 items-center justify-between">
            <div className="flex flex-wrap gap-3">
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="North">North India</SelectItem>
                  <SelectItem value="South">South India</SelectItem>
                  <SelectItem value="East">East India</SelectItem>
                  <SelectItem value="West">West India</SelectItem>
                  <SelectItem value="Central">Central India</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedStyle} onValueChange={setSelectedStyle}>
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Architecture" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Styles</SelectItem>
                  {uniqueStyles.map(style => (
                    <SelectItem key={style} value={style}>{style}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedCentury} onValueChange={setSelectedCentury}>
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Century" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Centuries</SelectItem>
                  {uniqueCenturies.map(century => (
                    <SelectItem key={century} value={century}>{century}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedDeity} onValueChange={setSelectedDeity}>
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Deity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Deities</SelectItem>
                  {uniqueDeities.map(deity => (
                    <SelectItem key={deity} value={deity}>{deity}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {hasActiveFilters && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearFilters}
                  className="gap-2"
                >
                  <X className="w-4 h-4" />
                  Clear Filters
                </Button>
              )}
            </div>

            <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'grid' | 'map')}>
              <TabsList>
                <TabsTrigger value="grid">Grid View</TabsTrigger>
                <TabsTrigger value="map">
                  <Map className="w-4 h-4 mr-2" />
                  Map View
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            <Filter className="w-4 h-4 inline mr-2" />
            Showing <span className="font-semibold text-foreground">{filteredTemples.length}</span> of <span className="font-semibold text-foreground">{templeData.length}</span> temples
          </div>
        </div>

        {/* Temple Grid and Map View */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            filteredTemples.length > 0 ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredTemples.map((temple, index) => (
                <motion.div
                  key={temple.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card 
                    className="overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer h-full"
                    onClick={() => onTempleSelect(temple)}
                  >
                    <CardHeader className="p-0">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={temple.image}
                          alt={temple.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-[color:var(--temple-gold)] text-white">{temple.era}</Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4">
                      <h3 className="mb-2 group-hover:text-accent transition-colors">
                        {temple.name}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <MapPin className="w-4 h-4" />
                        <span>{temple.location}</span>
                      </div>
                      <div className="flex items-start gap-2 bg-secondary p-3 rounded-lg">
                        <Sparkles className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <p className="text-sm">{temple.funFact}</p>
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button 
                        className="w-full bg-primary hover:bg-primary/90 text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          onTempleSelect(temple);
                        }}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        {t('temples.diveIn')}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="no-results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <div className="max-w-md mx-auto">
                  <Sparkles className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
                  <h3 className="text-2xl mb-2">No Temples Found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search or filters to discover more temples.
                  </p>
                  <Button onClick={clearFilters} variant="outline">
                    <X className="w-4 h-4 mr-2" />
                    Clear All Filters
                  </Button>
                </div>
              </motion.div>
            )
          ) : (
            <motion.div
              key="map"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <MapView temples={filteredTemples} onTempleSelect={onTempleSelect} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
