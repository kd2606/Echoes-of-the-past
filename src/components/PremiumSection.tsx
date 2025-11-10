import { motion } from 'motion/react';
import { Lock, FileText, Video, Users, Award, BookOpen, Crown, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Progress } from './ui/progress';
import { PremiumGate } from './PremiumGate';
import { useAuth } from './AuthContext';

const premiumContent = [
  { icon: FileText, title: 'Research Archives', description: 'Access 500+ scholarly papers & historical documents', locked: true },
  { icon: Video, title: 'Expert Interviews', description: 'Exclusive conversations with archaeologists & historians', locked: true },
  { icon: BookOpen, title: 'Digital Library', description: 'Download PDFs, ebooks, and research materials', locked: true },
  { icon: Users, title: 'Live Webinars', description: 'Monthly sessions with heritage experts', locked: true },
];

const learningPaths = [
  { id: 1, title: 'Temple Architecture 101', progress: 65, lessons: 12, completed: 8 },
  { id: 2, title: 'Indian Mythology & Symbols', progress: 40, lessons: 15, completed: 6 },
  { id: 3, title: 'Conservation Techniques', progress: 20, lessons: 10, completed: 2 },
];

export function PremiumSection() {
  const { user } = useAuth();
  
  return (
    <section id="premium" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-[var(--temple-gold)] text-white">
            <Crown className="w-4 h-4 mr-1" />
            Premium Access
          </Badge>
          <h2 className="text-4xl mb-4">Research & Learning Hub</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Dive deeper with exclusive academic resources and expert-led content
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Premium Content Grid */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {premiumContent.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="relative overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 bg-[var(--temple-saffron)]/10 rounded-lg flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-[var(--temple-saffron)]" />
                      </div>
                      {item.locked && (
                        <Lock className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <h3 className="mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                  {item.locked && (
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button className="bg-[var(--temple-gold)] hover:bg-[var(--temple-gold)]/90 text-white">
                        <Crown className="w-4 h-4 mr-2" />
                        Unlock with Premium
                      </Button>
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Pricing Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border-2 border-[var(--temple-gold)] bg-gradient-to-br from-[var(--temple-gold)]/5 to-[var(--temple-saffron)]/5 sticky top-20">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[var(--temple-saffron)] to-[var(--temple-gold)] rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl">Premium Membership</h3>
                <p className="text-muted-foreground">Unlock all features</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <p className="text-4xl mb-2">₹999<span className="text-lg text-muted-foreground">/month</span></p>
                  <p className="text-sm text-muted-foreground">or ₹9,999/year (save 17%)</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-[var(--temple-gold)] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Full access to research archives</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-[var(--temple-gold)] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Monthly expert webinars</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-[var(--temple-gold)] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Download all digital content</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-[var(--temple-gold)] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Ad-free experience</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-[var(--temple-gold)] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Premium VR content</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-[var(--temple-gold)] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Certificate of completion</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-3">
                <Button className="w-full bg-[var(--temple-gold)] hover:bg-[var(--temple-gold)]/90 text-white">
                  Upgrade Now
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  30-day money-back guarantee
                </p>
              </CardFooter>
            </Card>
          </motion.div>
        </div>

        {/* Learning Progress Tracker - Gated for non-users */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <PremiumGate 
            requireVerification={false}
            message="Sign up free to start your learning journey and track your progress"
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="mb-2">Your Learning Journey</h3>
                    <p className="text-sm text-muted-foreground">Track your progress across courses</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-[var(--temple-saffron)]" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {learningPaths.map((path) => (
                    <div key={path.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4>{path.title}</h4>
                        <span className="text-sm text-muted-foreground">
                          {path.completed}/{path.lessons} lessons
                        </span>
                      </div>
                      <Progress value={path.progress} className="h-2" />
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{path.progress}% complete</span>
                        <Button variant="link" size="sm" className="text-[var(--temple-saffron)] h-auto p-0">
                          Continue Learning →
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </PremiumGate>
        </motion.div>

        {/* Free vs Premium Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h3 className="text-center mb-8">Free vs Premium</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <h3>Free Access</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-sm">Basic temple tours</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-sm">Limited blog articles</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-sm">Community forums</span>
                </div>
                <div className="flex items-center gap-2 opacity-50">
                  <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                    <Lock className="w-3 h-3" />
                  </div>
                  <span className="text-sm">Premium VR content</span>
                </div>
                <div className="flex items-center gap-2 opacity-50">
                  <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                    <Lock className="w-3 h-3" />
                  </div>
                  <span className="text-sm">Research archives</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-[var(--temple-gold)] bg-gradient-to-br from-[var(--temple-gold)]/5 to-[var(--temple-saffron)]/5">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-[var(--temple-gold)]" />
                  <h3>Premium Access</h3>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[var(--temple-gold)] flex items-center justify-center">
                    <span className="text-xs text-white">✓</span>
                  </div>
                  <span className="text-sm">All temple tours + 3D models</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[var(--temple-gold)] flex items-center justify-center">
                    <span className="text-xs text-white">✓</span>
                  </div>
                  <span className="text-sm">Unlimited articles & videos</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[var(--temple-gold)] flex items-center justify-center">
                    <span className="text-xs text-white">✓</span>
                  </div>
                  <span className="text-sm">Priority community support</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[var(--temple-gold)] flex items-center justify-center">
                    <span className="text-xs text-white">✓</span>
                  </div>
                  <span className="text-sm">Exclusive VR experiences</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[var(--temple-gold)] flex items-center justify-center">
                    <span className="text-xs text-white">✓</span>
                  </div>
                  <span className="text-sm">Full research library access</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
