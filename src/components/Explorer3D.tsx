import { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize, RotateCw, ZoomIn, Volume2, Info, Award, Glasses, Lock, Crown } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Slider } from './ui/slider';
import { Progress } from './ui/progress';
import { useAuth } from './AuthContext';
import { PremiumGate } from './PremiumGate';
import { toast } from 'sonner';

const annotations = [
  { id: 1, title: 'Sun Chariot Wheel', description: 'Each spoke represents an hour of the day!', x: 30, y: 60 },
  { id: 2, title: 'Divine Sculptures', description: 'Depicting celestial beings and mythological tales', x: 70, y: 40 },
  { id: 3, title: 'Sacred Geometry', description: 'Mathematical precision meets spiritual symbolism', x: 50, y: 80 },
];

const quizQuestions = [
  { question: 'How many wheels does the Sun Temple chariot have?', answer: '24', options: ['12', '24', '36', '48'] },
  { question: 'Which deity is the temple dedicated to?', answer: 'Surya', options: ['Shiva', 'Vishnu', 'Surya', 'Brahma'] },
];

export function Explorer3D() {
  const { user } = useAuth();
  const [activeAnnotation, setActiveAnnotation] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState([100]);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const handleARVRClick = () => {
    if (!user) {
      toast.error('Please sign up or log in to access AR/VR features');
    } else if (!user.isVerified) {
      toast.error('Please verify your email to unlock AR/VR mode', {
        description: 'Check your inbox for the verification link',
      });
    } else {
      toast.success('Launching AR/VR Mode...');
    }
  };

  return (
    <section id="explorer" className="py-20 bg-gradient-to-b from-[#fff5eb] to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-primary text-white">Immersive Experience</Badge>
          <h2 className="text-4xl mb-4">3D Temple Explorer</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Rotate, zoom, and discover hidden stories in stunning 3D detail
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main 3D Viewer */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-gradient-to-br from-primary via-accent to-[color:var(--temple-gold)] flex items-center justify-center">
                  {/* 3D Model Placeholder */}
                  <motion.div
                    animate={{ rotateY: rotation }}
                    transition={{ duration: 0.5 }}
                    className="text-white text-center"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="text-9xl mb-4">🛕</div>
                    <h3 className="text-2xl">Konark Sun Temple</h3>
                    <p className="text-sm opacity-80 mt-2">Interactive 3D Model</p>
                  </motion.div>

                  {/* Info Bubbles */}
                  {annotations.map((annotation) => (
                    <motion.button
                      key={annotation.id}
                      className="absolute w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
                      style={{ left: `${annotation.x}%`, top: `${annotation.y}%` }}
                      onClick={() => setActiveAnnotation(activeAnnotation === annotation.id ? null : annotation.id)}
                      whileHover={{ scale: 1.1 }}
                      animate={activeAnnotation === annotation.id ? { scale: [1, 1.2, 1] } : {}}
                    >
                      <Info className="w-4 h-4 text-[#ff8533]" />
                    </motion.button>
                  ))}

                  {/* Active Annotation */}
                  {activeAnnotation && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute bottom-4 left-4 right-4 bg-white p-4 rounded-lg shadow-xl"
                    >
                      <h4 className="text-foreground mb-1">
                        {annotations.find((a) => a.id === activeAnnotation)?.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {annotations.find((a) => a.id === activeAnnotation)?.description}
                      </p>
                    </motion.div>
                  )}

                  {/* Audio Indicator */}
                  {isAudioEnabled && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute top-4 left-4 bg-card/90 px-3 py-2 rounded-full flex items-center gap-2"
                    >
                      <Volume2 className="w-4 h-4 text-accent" />
                      <span className="text-sm">Narration Playing</span>
                    </motion.div>
                  )}
                </div>

                {/* Controls */}
                <div className="p-4 bg-muted/50 space-y-4">
                  <div className="flex flex-wrap gap-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setRotation((r) => r + 90)}
                    >
                      <RotateCw className="w-4 h-4 mr-2" />
                      Rotate
                    </Button>
                    <Button size="sm" variant="outline">
                      <Maximize className="w-4 h-4 mr-2" />
                      Fullscreen
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setIsAudioEnabled(!isAudioEnabled)}
                      className={isAudioEnabled ? 'bg-accent text-white' : ''}
                    >
                      <Volume2 className="w-4 h-4 mr-2" />
                      Audio Guide
                    </Button>
                    <Button
                      size="sm"
                      className="bg-[#d4af37] hover:bg-[#c9821f] text-white relative"
                      onClick={handleARVRClick}
                    >
                      {!user || !user.isVerified ? (
                        <>
                          <Lock className="w-4 h-4 mr-2" />
                          AR/VR Mode
                        </>
                      ) : (
                        <>
                          <Glasses className="w-4 h-4 mr-2" />
                          AR/VR Mode
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <ZoomIn className="w-4 h-4 text-muted-foreground" />
                      <Slider
                        value={zoom}
                        onValueChange={setZoom}
                        min={50}
                        max={200}
                        step={10}
                        className="flex-1"
                      />
                      <span className="text-sm text-muted-foreground w-12">{zoom}%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Temple Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4">Temple Details</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Built</p>
                    <p>13th Century CE</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Architecture</p>
                    <p>Kalinga Style</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">UNESCO Status</p>
                    <Badge className="bg-[#d4af37] text-white">World Heritage Site</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quiz Section */}
            <Card className="bg-gradient-to-br from-accent/10 to-primary/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-accent" />
                  <h3>Test Your Knowledge</h3>
                </div>
                
                {!showQuiz ? (
                  <div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Complete the exploration quiz to earn badges and unlock achievements!
                    </p>
                    <Button
                      onClick={() => setShowQuiz(true)}
                      className="w-full bg-accent hover:bg-accent/90 text-white"
                    >
                      Start Quiz
                    </Button>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm mb-4">{quizQuestions[0].question}</p>
                    <div className="space-y-2 mb-4">
                      {quizQuestions[0].options.map((option) => (
                        <Button
                          key={option}
                          variant="outline"
                          size="sm"
                          className="w-full justify-start"
                          onClick={() => {
                            if (option === quizQuestions[0].answer) {
                              setQuizScore(quizScore + 1);
                            }
                          }}
                        >
                          {option}
                        </Button>
                      ))}
                    </div>
                    <Progress value={(quizScore / quizQuestions.length) * 100} className="h-2" />
                    <p className="text-sm text-center mt-2 text-muted-foreground">
                      Score: {quizScore}/{quizQuestions.length}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Exploration Tips */}
            <Card>
              <CardContent className="p-6">
                <h4 className="mb-3">💡 Exploration Tips</h4>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• Click info bubbles to learn hidden stories</li>
                  <li>• Enable audio for humorous narration</li>
                  <li>• Use VR mode for immersive experience</li>
                  <li>• Complete quizzes to unlock achievements</li>
                </ul>
              </CardContent>
            </Card>

            {/* Premium Deep Dive - Locked for unverified */}
            <PremiumGate 
              requireVerification={true}
              message="Verify your email to unlock expert commentary and deep dive features"
            >
              <Card className="border-2 border-[#d4af37]">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Crown className="w-5 h-5 text-[#d4af37]" />
                    <h4>Expert Deep Dive</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Access exclusive 45-minute guided tour with Dr. Sharma, featuring:
                  </p>
                  <ul className="text-sm space-y-2 text-muted-foreground">
                    <li>• Detailed architectural analysis</li>
                    <li>• Hidden symbolism decoded</li>
                    <li>• Historical controversies explored</li>
                    <li>• Restoration secrets revealed</li>
                  </ul>
                  <Button className="w-full mt-4 bg-[#d4af37] hover:bg-[#c9821f] text-white">
                    Watch Expert Tour
                  </Button>
                </CardContent>
              </Card>
            </PremiumGate>
          </div>
        </div>
      </div>
    </section>
  );
}
