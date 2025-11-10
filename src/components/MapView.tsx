import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ExternalLink, X, Plus, Minus, Award } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Temple } from './templeData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import vintageGlobe from 'figma:asset/aa3c72880403748809b433b594bfaf092c6d7cbc.png';
import vintageMahabharataMap from 'figma:asset/8f02cb3b44dd7fe777c5728977b0aaa7bd219521.png';

interface MapViewProps {
  temples: Temple[];
  onTempleSelect: (temple: Temple) => void;
}

interface TemplePin {
  temple: Temple;
  x: number; // percentage
  y: number; // percentage
}

type ZoomLevel = 'default' | 'zoomed';

export function MapView({ temples, onTempleSelect }: MapViewProps) {
  const [selectedPin, setSelectedPin] = useState<Temple | null>(null);
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>('default');
  const [hoveredPin, setHoveredPin] = useState<Temple | null>(null);

  // Map temple locations to coordinates (accurate positions on vintage India map)
  const templePins: TemplePin[] = temples.map((temple) => {
    let x = 50;
    let y = 50;

    // Position temples based on their actual geographical locations in India
    switch (temple.id) {
      case 1: // Konark Sun Temple - Odisha (East coast)
        x = 72;
        y = 52;
        break;
      case 2: // Khajuraho - Madhya Pradesh (Central India)
        x = 60;
        y = 42;
        break;
      case 3: // Meenakshi Temple - Madurai, Tamil Nadu (Deep South)
        x = 62;
        y = 80;
        break;
      case 4: // Brihadeeshwara Temple - Thanjavur, Tamil Nadu (South-East)
        x = 64;
        y = 78;
        break;
      case 5: // Ellora Caves - Maharashtra (West-Central)
        x = 52;
        y = 52;
        break;
      case 6: // Golden Temple - Amritsar, Punjab (North-West)
        x = 52;
        y = 20;
        break;
      case 7: // Somnath Temple - Gujarat (West coast)
        x = 43;
        y = 48;
        break;
      case 8: // Virupaksha Temple - Hampi, Karnataka (South-Central)
        x = 54;
        y = 70;
        break;
      case 9: // Ajanta Caves - Maharashtra (West-Central)
        x = 54;
        y = 50;
        break;
      case 10: // Taj Mahal - Agra, Uttar Pradesh (North-Central)
        x = 62;
        y = 35;
        break;
      case 11: // Lingaraja Temple - Bhubaneswar, Odisha (East coast)
        x = 70;
        y = 51;
        break;
      case 12: // Padmanabhaswamy - Thiruvananthapuram, Kerala (Far South)
        x = 56;
        y = 84;
        break;
      default:
        break;
    }

    return { temple, x, y };
  });

  const handleZoomIn = () => {
    setZoomLevel('zoomed');
  };

  const handleZoomOut = () => {
    setZoomLevel('default');
  };

  const displayedTemple = selectedPin || hoveredPin;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full"
    >
      <Card className="overflow-hidden shadow-2xl border-4 border-[#8b7355] bg-[#f5e6d3]" style={{ boxShadow: '0 10px 40px rgba(101, 67, 33, 0.3)' }}>
        <CardContent className="p-0">
          {/* Vintage Map Container */}
          <div className="relative w-full bg-[#e8d4b8] min-h-[600px] lg:min-h-[750px] overflow-hidden">
            {/* Vintage Map Background with Zoom Animation */}
            <motion.div
              className="absolute inset-0 origin-center"
              animate={{
                scale: zoomLevel === 'zoomed' ? 1.5 : 1,
                x: zoomLevel === 'zoomed' ? '-10%' : '0%',
                y: zoomLevel === 'zoomed' ? '-15%' : '0%',
              }}
              transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
            >
              {/* Primary Vintage Map - Mahabharata Style */}
              <div className="absolute inset-0">
                <img
                  src={vintageMahabharataMap}
                  alt="Vintage India Map"
                  className="w-full h-full object-cover"
                  style={{ 
                    filter: 'sepia(0.15) contrast(1.05) brightness(1.05)',
                    mixBlendMode: 'multiply'
                  }}
                />
                {/* Aged paper texture overlay */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'repeat',
                  }}
                />
                {/* Vintage vignette effect */}
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'radial-gradient(ellipse at center, transparent 40%, rgba(101, 67, 33, 0.15) 100%)'
                  }}
                />
              </div>

              {/* Temple Pins */}
              {templePins.map(({ temple, x, y }) => (
                <motion.div
                  key={temple.id}
                  className="absolute cursor-pointer z-20"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -100%)',
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: temple.id * 0.05 }}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setSelectedPin(selectedPin?.id === temple.id ? null : temple)}
                  onMouseEnter={() => setHoveredPin(temple)}
                  onMouseLeave={() => setHoveredPin(null)}
                >
                  {/* Pin with vintage styling */}
                  <div className="relative">
                    {/* Shadow/glow for visibility */}
                    <div className="absolute inset-0 blur-sm">
                      <MapPin
                        className={`w-10 h-10 ${
                          selectedPin?.id === temple.id
                            ? 'text-[#d4af37] fill-[#d4af37]'
                            : 'text-[#d2691e] fill-[#d2691e]'
                        } opacity-70`}
                      />
                    </div>

                    <motion.div
                      animate={
                        selectedPin?.id === temple.id
                          ? { scale: [1, 1.15, 1], y: [0, -8, 0] }
                          : {}
                      }
                      transition={{ repeat: selectedPin?.id === temple.id ? Infinity : 0, duration: 1.8 }}
                      className="relative"
                    >
                      <MapPin
                        className={`w-10 h-10 transition-all duration-300 ${
                          selectedPin?.id === temple.id
                            ? 'text-[#d4af37] fill-[#d4af37]'
                            : hoveredPin?.id === temple.id
                            ? 'text-[#ff8533] fill-[#ff8533]'
                            : 'text-[#d2691e] fill-[#d2691e]'
                        }`}
                        style={{
                          filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.5)) drop-shadow(0 0 3px rgba(210,105,30,0.8))'
                        }}
                      />
                    </motion.div>
                    
                    {/* Vintage-styled numbered badge */}
                    <div className="absolute -top-1 -right-1 bg-[#f5e6d3] rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold border-2 border-[#8b4513] shadow-lg z-10">
                      <span className="text-[#5c3317]">{temple.id}</span>
                    </div>

                    {/* Ripple effect for active pin */}
                    {selectedPin?.id === temple.id && (
                      <>
                        <motion.div
                          className="absolute top-0 left-0 w-10 h-10 rounded-full border-3 border-[#d4af37]"
                          initial={{ scale: 1, opacity: 0.8 }}
                          animate={{ scale: 2.5, opacity: 0 }}
                          transition={{ repeat: Infinity, duration: 1.8 }}
                        />
                        <motion.div
                          className="absolute top-0 left-0 w-10 h-10 rounded-full bg-[#d4af37]"
                          initial={{ scale: 1, opacity: 0.4 }}
                          animate={{ scale: 2, opacity: 0 }}
                          transition={{ repeat: Infinity, duration: 1.8, delay: 0.4 }}
                        />
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Location Highlights Overlay - Bottom Left */}
            <AnimatePresence>
              {displayedTemple && (
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                  className="absolute bottom-6 left-6 z-30 max-w-sm"
                >
                  <div 
                    className="bg-gradient-to-br from-[#2c2416]/95 to-[#1a1410]/95 backdrop-blur-md rounded-lg p-6 border-2 border-[#8b7355]/50 shadow-2xl"
                    style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}
                  >
                    <h3 className="text-[#f5e6d3] mb-3 tracking-wide" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                      Location Highlights
                    </h3>
                    
                    <div className="space-y-3">
                      <p className="text-[#e8d4b8] text-lg">
                        {displayedTemple.location}
                      </p>
                      
                      {displayedTemple.unescoBadge && (
                        <div className="flex items-center gap-2 text-[#d4af37]">
                          <Award className="w-5 h-5" />
                          <span className="text-sm tracking-wide">UNESCO World Heritage Site</span>
                        </div>
                      )}

                      <div className="pt-2 border-t border-[#8b7355]/30">
                        <p className="text-[#c9b89a] text-sm mb-2">{displayedTemple.era}</p>
                        <p className="text-[#a89778] text-xs line-clamp-2">{displayedTemple.description}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Vintage-styled Zoom Controls - Bottom Right */}
            <div className="absolute bottom-6 right-6 z-30">
              <div className="bg-[#f5e6d3]/95 backdrop-blur-sm rounded-lg shadow-xl overflow-hidden border-2 border-[#8b7355]">
                <button
                  onClick={handleZoomIn}
                  disabled={zoomLevel === 'zoomed'}
                  className="w-12 h-12 flex items-center justify-center hover:bg-[#e8d4b8] transition-colors border-b-2 border-[#8b7355] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus className="w-5 h-5 text-[#5c3317]" />
                </button>
                <button
                  onClick={handleZoomOut}
                  disabled={zoomLevel === 'default'}
                  className="w-12 h-12 flex items-center justify-center hover:bg-[#e8d4b8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Minus className="w-5 h-5 text-[#5c3317]" />
                </button>
              </div>
            </div>

            {/* Map Title Overlay - Top Center */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30">
              <div className="bg-[#2c2416]/90 backdrop-blur-sm rounded-lg px-6 py-3 border-2 border-[#8b7355]/70 shadow-xl">
                <h2 className="text-[#f5e6d3] text-center tracking-widest" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.4)' }}>
                  Ancient Temples of India
                </h2>
                <p className="text-[#c9b89a] text-sm text-center mt-1">Sacred Heritage Map</p>
              </div>
            </div>

            {/* Popup Card for Selected Temple */}
            <AnimatePresence>
              {selectedPin && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 20 }}
                  className="absolute z-50"
                  style={{
                    left: `${templePins.find((p) => p.temple.id === selectedPin.id)!.x}%`,
                    top: `${templePins.find((p) => p.temple.id === selectedPin.id)!.y}%`,
                    transform: zoomLevel === 'zoomed' 
                      ? 'translate(-50%, calc(-100% - 60px)) scale(0.85)' 
                      : 'translate(-50%, calc(-100% - 60px))',
                    filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))'
                  }}
                >
                  <Card className="w-[340px] shadow-2xl border-4 border-[#8b7355] overflow-hidden bg-[#f5e6d3]">
                    <CardContent className="p-0">
                      <div className="relative">
                        {/* Temple Image */}
                        <div className="relative h-48 overflow-hidden">
                          <ImageWithFallback
                            src={selectedPin.image}
                            alt={selectedPin.name}
                            className="w-full h-full object-cover"
                            style={{ filter: 'sepia(0.1) contrast(1.05)' }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/60 to-transparent" />
                          
                          {selectedPin.unescoBadge && (
                            <Badge className="absolute top-3 left-3 bg-[#d4af37] text-[#2c2416] border-2 border-[#2c2416]">
                              <Award className="w-3 h-3 mr-1" />
                              UNESCO
                            </Badge>
                          )}
                        </div>

                        {/* Close button */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-3 right-3 z-10 bg-[#f5e6d3] hover:bg-[#e8d4b8] rounded-full h-9 w-9 shadow-lg border-2 border-[#8b7355]"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPin(null);
                          }}
                        >
                          <X className="h-5 w-5 text-[#5c3317]" />
                        </Button>

                        {/* Temple Info */}
                        <div className="p-4 bg-[#f5e6d3]">
                          <h3 className="mb-2 text-[#2c2416]">{selectedPin.name}</h3>
                          <p className="text-sm text-[#5c3317] mb-3 flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-[#d2691e]" />
                            {selectedPin.location}
                          </p>
                          <p className="text-sm text-[#6b4423] mb-4 line-clamp-2">
                            {selectedPin.description}
                          </p>

                          {/* Dive In Button */}
                          <Button
                            onClick={() => {
                              onTempleSelect(selectedPin);
                              setSelectedPin(null);
                            }}
                            className="w-full bg-gradient-to-r from-[#d2691e] to-[#8b4513] hover:from-[#ff8533] hover:to-[#d2691e] text-[#f5e6d3] shadow-lg border-2 border-[#5c3317]/30"
                          >
                            Dive In
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Vintage pointer arrow */}
                      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-full">
                        <div className="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[16px] border-t-[#8b7355]" />
                        <div className="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[14px] border-t-[#f5e6d3] absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[3px]" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Vintage-styled Legend & Attribution */}
          <div className="p-6 bg-gradient-to-r from-[#2c2416] to-[#3a2c1e] border-t-4 border-[#8b7355]">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm mb-4">
              <div className="flex items-center gap-2 bg-[#1a1410]/50 px-4 py-2 rounded-full border-2 border-[#8b7355]/40">
                <MapPin className="w-4 h-4 text-[#d2691e] fill-[#d2691e]" />
                <span className="text-[#e8d4b8] text-xs">Temple Pin</span>
              </div>
              <div className="flex items-center gap-2 bg-[#1a1410]/50 px-4 py-2 rounded-full border-2 border-[#8b7355]/40">
                <MapPin className="w-4 h-4 text-[#d4af37] fill-[#d4af37]" />
                <span className="text-[#e8d4b8] text-xs">Selected</span>
              </div>
              <div className="flex items-center gap-2 bg-[#1a1410]/50 px-4 py-2 rounded-full border-2 border-[#8b7355]/40">
                <div className="w-5 h-5 rounded-full bg-[#f5e6d3] border-2 border-[#8b4513] flex items-center justify-center text-xs font-bold shadow-lg">
                  <span className="text-[#5c3317]">#</span>
                </div>
                <span className="text-[#e8d4b8] text-xs">Temple ID</span>
              </div>
            </div>
            <div className="text-center space-y-1">
              <p className="text-xs text-[#c9b89a]">
                Click any pin to explore temple details • {temples.length} Sacred Heritage Sites
              </p>
              <p className="text-xs text-[#8b7355] flex items-center justify-center gap-2 flex-wrap">
                <span>Vintage Map Explorer</span>
                <span>•</span>
                <span>Interactive Journey Through India's Spiritual Legacy</span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
