import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Mail, ArrowLeft, CheckCircle2, Star, Inbox, Send, File, Trash2 } from 'lucide-react';
import { useAuth } from './AuthContext';
import { motion } from 'motion/react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

interface GmailInboxSimulationProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail: string;
}

export function GmailInboxSimulation({ isOpen, onClose, userEmail }: GmailInboxSimulationProps) {
  const { verifyEmail } = useAuth();
  const [step, setStep] = useState<'inbox' | 'verified'>('inbox');
  const [showConfetti, setShowConfetti] = useState(false);

  const handleVerifyClick = () => {
    setShowConfetti(true);
    setTimeout(() => {
      verifyEmail();
      setStep('verified');
    }, 500);
  };

  const handleComplete = () => {
    setStep('inbox');
    setShowConfetti(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[80vh] p-0 overflow-hidden">
        <VisuallyHidden>
          <DialogTitle>Gmail Email Verification Simulation</DialogTitle>
          <DialogDescription>
            Simulated Gmail inbox showing the verification email from Echoes of the Past
          </DialogDescription>
        </VisuallyHidden>
        {step === 'inbox' ? (
          <div className="flex h-full">
            {/* Gmail Sidebar */}
            <div className="w-64 bg-muted/30 border-r p-4 space-y-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#EA4335]" />
                </div>
                <span className="font-semibold">Gmail</span>
              </div>
              
              <Button variant="secondary" className="w-full justify-start gap-2 bg-[#c2e7ff] hover:bg-[#a8d8f5] text-[#001d35]">
                <Inbox className="w-4 h-4" />
                Inbox
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Star className="w-4 h-4" />
                Starred
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Send className="w-4 h-4" />
                Sent
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-2">
                <File className="w-4 h-4" />
                Drafts
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Trash2 className="w-4 h-4" />
                Trash
              </Button>
            </div>

            {/* Gmail Main Content */}
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="border-b p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Primary</h3>
                  <div className="text-sm text-muted-foreground">{userEmail}</div>
                </div>
              </div>

              {/* Email List */}
              <div className="flex-1 overflow-auto">
                {/* Verification Email - Featured */}
                <div className="border-b bg-white hover:shadow-md transition-shadow cursor-pointer">
                  <div className="p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#ff8533] to-[#d4af37] rounded-full flex items-center justify-center flex-shrink-0">
                          <Mail className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">Echoes of the Past</span>
                            <span className="text-xs text-muted-foreground">noreply@echoesofthepast.com</span>
                          </div>
                          <div className="text-sm mt-1">Verify your email address</div>
                          <div className="text-sm text-muted-foreground mt-1 line-clamp-1">
                            Welcome! Please verify your email to unlock all features...
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">Just now</span>
                    </div>
                    
                    {/* Email Preview Content */}
                    <div className="ml-13 pl-4 border-l-2 border-[#ff8533] bg-muted/30 rounded-lg p-4 space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#ff8533] to-[#d4af37] rounded-lg flex items-center justify-center">
                          <Mail className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold">Welcome to Echoes of the Past!</h4>
                          <p className="text-sm text-muted-foreground">Verify your email to get started</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <p>Hello!</p>
                        <p>Thank you for creating an account with Echoes of the Past. We're excited to have you explore India's rich temple heritage with us.</p>
                        <p>To complete your registration and unlock all features, please verify your email address by clicking the button below:</p>
                      </div>

                      <Button 
                        onClick={handleVerifyClick}
                        className="w-full bg-gradient-to-r from-[#ff8533] to-[#d4af37] hover:from-[#e67429] hover:to-[#c9821f] text-white"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Verify Email Address
                      </Button>

                      <div className="text-xs text-muted-foreground space-y-1">
                        <p>This link will expire in 24 hours.</p>
                        <p>If you didn't create this account, you can safely ignore this email.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Other sample emails */}
                <div className="border-b p-4 opacity-60 hover:bg-muted/20 cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 text-white">
                        G
                      </div>
                      <div>
                        <div className="font-semibold">Google Community</div>
                        <div className="text-sm text-muted-foreground">Security alert - New sign-in</div>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">2 hours ago</span>
                  </div>
                </div>

                <div className="border-b p-4 opacity-60 hover:bg-muted/20 cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 text-white">
                        N
                      </div>
                      <div>
                        <div className="font-semibold">Newsletter</div>
                        <div className="text-sm text-muted-foreground">Weekly digest of temple news</div>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">Yesterday</span>
                  </div>
                </div>
              </div>

              {/* Footer hint */}
              <div className="border-t p-4 bg-muted/20">
                <p className="text-sm text-center text-muted-foreground">
                  👆 Click the "Verify Email Address" button above to complete verification
                </p>
              </div>
            </div>
          </div>
        ) : (
          // Verification Success Screen
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-[#ff8533]/10 to-[#d4af37]/10 relative overflow-hidden">
            {showConfetti && (
              <>
                {[...Array(50)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: -20, x: Math.random() * window.innerWidth, opacity: 1 }}
                    animate={{ 
                      y: window.innerHeight, 
                      x: Math.random() * window.innerWidth,
                      rotate: Math.random() * 360,
                      opacity: 0 
                    }}
                    transition={{ duration: 2 + Math.random() * 2, ease: 'linear' }}
                    className="absolute w-3 h-3 rounded-full"
                    style={{ 
                      backgroundColor: ['#ff8533', '#d4af37', '#1e3a5f', '#ff8533'][Math.floor(Math.random() * 4)]
                    }}
                  />
                ))}
              </>
            )}
            
            <div className="text-center space-y-6 z-10 p-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.6 }}
                className="mx-auto w-24 h-24 bg-gradient-to-br from-[#ff8533] to-[#d4af37] rounded-full flex items-center justify-center"
              >
                <CheckCircle2 className="w-12 h-12 text-white" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-3xl mb-2">Email Verified!</h2>
                <p className="text-muted-foreground">
                  Your account has been successfully verified.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-white rounded-lg p-6 space-y-3 max-w-md"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Access to all temple content unlocked</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-sm">3D explorer and quizzes enabled</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Personalized recommendations active</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <Button
                  onClick={handleComplete}
                  className="bg-gradient-to-r from-[#ff8533] to-[#d4af37] hover:from-[#e67429] hover:to-[#c9821f] text-white"
                  size="lg"
                >
                  Continue to Dashboard
                </Button>
              </motion.div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
