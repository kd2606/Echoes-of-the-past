import { motion } from 'motion/react';
import { Smartphone, Monitor, Glasses, Download, Play, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';

const features = [
  { icon: '🎯', title: '360° Virtual Tours', description: 'Explore every corner in immersive VR' },
  { icon: '🎧', title: 'Audio Narration', description: 'Learn with entertaining commentary' },
  { icon: '📱', title: 'Offline Mode', description: 'Download tours for offline access' },
  { icon: '🏆', title: 'Achievement System', description: 'Earn badges as you explore' },
  { icon: '🎨', title: 'AR Experiences', description: 'Bring temples to your living room' },
  { icon: '👥', title: 'Multiplayer Tours', description: 'Explore with friends virtually' },
];

const compatibility = [
  'Meta Quest 2 & 3',
  'PlayStation VR',
  'HTC Vive',
  'Valve Index',
  'Google Cardboard',
  'Samsung Gear VR'
];

export function VRAppSection() {
  return (
    <section id="vr" className="py-20 bg-gradient-to-b from-[#fff5eb] to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-primary text-white">Next-Gen Experience</Badge>
          <h2 className="text-4xl mb-4">VR & Mobile Apps</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Step into ancient India with cutting-edge virtual reality and mobile experiences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - App Preview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-[#1e3a5f] via-[#ff8533] to-[#d4af37] p-1">
              <div className="w-full h-full bg-background rounded-xl flex items-center justify-center">
                <div className="text-center p-8">
                  <Glasses className="w-24 h-24 mx-auto mb-6 text-[#ff8533]" />
                  <h3 className="text-2xl mb-2">Immersive VR Experience</h3>
                  <p className="text-muted-foreground">Walk through ancient temples like never before</p>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-[#d4af37]" fill="currentColor" />
                <div>
                  <p className="text-sm">4.8/5</p>
                  <p className="text-xs text-muted-foreground">User Rating</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <Download className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-sm">500K+</p>
                  <p className="text-xs text-muted-foreground">Downloads</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - App Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl mb-4">Download Our Apps</h3>
              <p className="text-muted-foreground mb-6">
                Available on iOS, Android, and all major VR platforms. Start your journey today!
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <Button size="lg" className="bg-black hover:bg-black/90">
                  <Smartphone className="w-5 h-5 mr-2" />
                  Download on iOS
                </Button>
                <Button size="lg" className="bg-[#3ddc84] hover:bg-[#2db86e] text-black">
                  <Smartphone className="w-5 h-5 mr-2" />
                  Get it on Android
                </Button>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button variant="outline" className="border-[#1e3a5f] text-[#1e3a5f]">
                  <Monitor className="w-5 h-5 mr-2" />
                  VR Desktop App
                </Button>
                <Button variant="outline" className="border-[#d4af37] text-[#8b7259]">
                  <Glasses className="w-5 h-5 mr-2" />
                  VR Headset App
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-3"
                >
                  <span className="text-2xl">{feature.icon}</span>
                  <div>
                    <p className="text-sm mb-1">{feature.title}</p>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* VR Demo Videos */}
        <div className="mb-16">
          <h3 className="text-center mb-8">Watch Demo Videos</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'VR Setup Guide', duration: '5:32' },
              { title: 'Konark Temple VR Tour', duration: '12:45' },
              { title: 'AR Mode Tutorial', duration: '3:18' }
            ].map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer">
                  <CardContent className="p-0">
                    <div className="relative aspect-video bg-gradient-to-br from-[#1e3a5f] to-[#ff8533] flex items-center justify-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-[#ff8533] ml-1" fill="currentColor" />
                      </div>
                      <div className="absolute bottom-3 right-3 bg-black/80 px-2 py-1 rounded text-xs text-white">
                        {video.duration}
                      </div>
                    </div>
                    <div className="p-4">
                      <h4>{video.title}</h4>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Compatibility & Premium */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* VR Compatibility */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-6">VR Headset Compatibility</h3>
              <div className="space-y-3">
                {compatibility.map((device, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#ff8533]" />
                    <span>{device}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Premium Features */}
          <Card className="bg-gradient-to-br from-[#ff8533]/10 to-[#1e3a5f]/10 border-2 border-[#d4af37]">
            <CardContent className="p-6">
              <Badge className="mb-4 bg-[#d4af37] text-white">Premium</Badge>
              <h3 className="mb-4">Unlock Premium Features</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <span>Walk through ancient rituals in VR</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <span>Exclusive behind-the-scenes content</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <span>Ad-free experience</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <span>Download all tours for offline</span>
                </li>
              </ul>
              <Button className="w-full bg-[#d4af37] hover:bg-[#c9821f] text-white">
                Upgrade to Premium - ₹499/month
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Star({ className, fill }: { className?: string; fill?: string }) {
  return (
    <svg
      className={className}
      fill={fill || 'none'}
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
      />
    </svg>
  );
}
