import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Compass, Video } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useLanguage } from './LanguageContext';

const temples = [
  { name: 'Konark Sun Temple', tagline: 'Where the sun god dances in stone' },
  { name: 'Khajuraho Temples', tagline: 'Art carved in devotion and celebration' },
  { name: 'Meenakshi Temple', tagline: 'A rainbow of spirituality' },
  { name: 'Brihadeeshwara Temple', tagline: 'The eternal guardian of Tamil heritage' },
];

export function Hero() {
  const [currentTemple, setCurrentTemple] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTemple((prev) => (prev + 1) % temples.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-secondary via-background to-secondary/50">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-4">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-sm text-accent">{t('hero.subtitle')}</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
                {t('hero.title')}
              </h1>
              
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentTemple}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-lg text-muted-foreground"
                >
                  {temples[currentTemple].tagline}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap gap-4"
            >
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                <Compass className="w-5 h-5 mr-2" />
                {t('hero.explore')}
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                <Sparkles className="w-5 h-5 mr-2" />
                Fun Facts
              </Button>
              <Button size="lg" variant="outline" className="border-[color:var(--temple-gold)] text-muted-foreground hover:bg-[color:var(--temple-gold)] hover:text-white">
                <Video className="w-5 h-5 mr-2" />
                {t('hero.watch')}
              </Button>
            </motion.div>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex gap-2 max-w-md"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search temples, myths, stories..."
                  className="pl-10 bg-card"
                />
              </div>
              <Button className="bg-primary hover:bg-primary/90 text-white">Search</Button>
            </motion.div>

            {/* Newsletter Signup */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white/80 backdrop-blur p-6 rounded-xl border border-border max-w-md"
            >
              <h3 className="mb-2">Stay Updated</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get weekly temple trivia and exclusive 3D tours!
              </p>
              <div className="flex gap-2">
                <Input placeholder="Enter your email" className="bg-white" />
                <Button className="bg-[#d4af37] hover:bg-[#c9821f] text-white">Subscribe</Button>
              </div>
            </motion.div>
          </div>

          {/* Right Content - 3D Visual Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTemple}
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -90 }}
                transition={{ duration: 0.8 }}
                className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent via-[color:var(--temple-gold)] to-primary opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-foreground p-8">
                    <div className="text-8xl mb-4">🛕</div>
                    <h3 className="text-2xl mb-2">{temples[currentTemple].name}</h3>
                    <div className="flex gap-1 justify-center mt-4">
                      {temples.map((_, idx) => (
                        <div
                          key={idx}
                          className={`w-2 h-2 rounded-full transition-all ${
                            idx === currentTemple ? 'bg-white w-6' : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-card rounded-full p-4 shadow-lg"
            >
              <span className="text-2xl">🎨</span>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-card rounded-full p-4 shadow-lg"
            >
              <span className="text-2xl">📜</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
