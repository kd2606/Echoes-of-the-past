import { useState } from 'react';
import { Lock, Crown, Mail, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { useAuth } from './AuthContext';
import { SignupModal } from './SignupModal';
import { GmailInboxSimulation } from './GmailInboxSimulation';
import { motion } from 'motion/react';

interface PremiumGateProps {
  children: React.ReactNode;
  requireVerification?: boolean;
  requirePremium?: boolean;
  message?: string;
  className?: string;
}

export function PremiumGate({ 
  children, 
  requireVerification = false, 
  requirePremium = false,
  message,
  className = ''
}: PremiumGateProps) {
  const { user, isAuthenticated } = useAuth();
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [showGmailSimulation, setShowGmailSimulation] = useState(false);

  // Check if content should be locked
  const isLocked = !isAuthenticated || 
                   (requireVerification && !user?.isVerified) ||
                   (requirePremium && !user?.isVerified); // For demo, premium = verified

  if (!isLocked) {
    return <>{children}</>;
  }

  // Determine lock reason
  const getLockReason = () => {
    if (!isAuthenticated) {
      return {
        icon: <Lock className="w-12 h-12 text-[#ff8533]" />,
        title: 'Sign Up to Unlock',
        description: message || 'Create a free account to access this feature and explore temple heritage',
        action: (
          <Button 
            onClick={() => setIsSignupOpen(true)}
            className="bg-[#ff8533] hover:bg-[#e67429]"
          >
            Sign Up Free
          </Button>
        ),
      };
    }

    if (requireVerification && !user?.isVerified) {
      return {
        icon: <Mail className="w-12 h-12 text-[#ff8533]" />,
        title: 'Verify Your Email',
        description: message || 'Please verify your email address to unlock this feature',
        action: (
          <Button 
            onClick={() => setShowGmailSimulation(true)}
            className="bg-[#ff8533] hover:bg-[#e67429]"
          >
            <Mail className="w-4 h-4 mr-2" />
            Verify Email
          </Button>
        ),
      };
    }

    if (requirePremium) {
      return {
        icon: <Crown className="w-12 h-12 text-[#d4af37]" />,
        title: 'Premium Feature',
        description: message || 'Upgrade to premium to access exclusive content and features',
        action: (
          <Button 
            className="bg-[#d4af37] hover:bg-[#c9821f] text-white"
          >
            <Crown className="w-4 h-4 mr-2" />
            Upgrade to Premium
          </Button>
        ),
      };
    }

    return null;
  };

  const lockReason = getLockReason();

  return (
    <div className={`relative ${className}`}>
      {/* Blurred Content */}
      <div className="blur-sm pointer-events-none select-none opacity-40">
        {children}
      </div>

      {/* Lock Overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="absolute inset-0 flex items-center justify-center bg-background/95 backdrop-blur-sm"
      >
        <Card className="max-w-md mx-4 border-2 border-[#ff8533]/20">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-[#ff8533]/10 to-[#d4af37]/10 rounded-full flex items-center justify-center">
              {lockReason?.icon}
            </div>
            <div>
              <h3 className="text-2xl mb-2">{lockReason?.title}</h3>
              <p className="text-muted-foreground">{lockReason?.description}</p>
            </div>
            {lockReason?.action}
            
            {!isAuthenticated && (
              <p className="text-sm text-muted-foreground">
                It's free! Join thousands exploring India's temple heritage
              </p>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Modals */}
      <SignupModal isOpen={isSignupOpen} onClose={() => setIsSignupOpen(false)} />
      {user && (
        <GmailInboxSimulation 
          isOpen={showGmailSimulation} 
          onClose={() => setShowGmailSimulation(false)}
          userEmail={user.email}
        />
      )}
    </div>
  );
}
