import { useState } from 'react';
import { Alert, AlertDescription } from './ui/alert';
import { Button } from './ui/button';
import { Mail, X, CheckCircle2, Loader2 } from 'lucide-react';
import { useAuth } from './AuthContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

export function VerificationBanner() {
  const { user, verifyEmail, resendVerification } = useAuth();
  const [isVisible, setIsVisible] = useState(true);
  const [isResending, setIsResending] = useState(false);

  if (!user || user.isVerified || !isVisible) {
    return null;
  }

  const handleResend = async () => {
    setIsResending(true);
    try {
      await resendVerification();
      toast.success('Verification link sent to your email');
    } catch (error) {
      toast.error('Failed to resend link');
    } finally {
      setIsResending(false);
    }
  };

  const handleVerify = () => {
    // Simulate clicking verification link
    verifyEmail();
    toast.success('Email verified successfully!', {
      description: 'You now have access to all premium features',
      icon: <CheckCircle2 className="w-5 h-5 text-green-500" />,
    });
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="border-b border-border bg-[#ff8533]/10"
      >
        <div className="container mx-auto px-4">
          <Alert className="border-0 bg-transparent py-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1">
                <Mail className="w-5 h-5 text-[#ff8533]" />
                <AlertDescription className="text-sm m-0">
                  Please verify your email to access all premium features.{' '}
                  <span className="hidden sm:inline">Check your inbox for the verification link.</span>
                </AlertDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleResend}
                  disabled={isResending}
                  className="text-[#ff8533] hover:text-[#e67429] hover:bg-[#ff8533]/10"
                >
                  {isResending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                      <span className="hidden sm:inline">Sending...</span>
                    </>
                  ) : (
                    'Resend'
                  )}
                </Button>
                <Button
                  size="sm"
                  onClick={handleVerify}
                  className="bg-[#ff8533] hover:bg-[#e67429]"
                >
                  <span className="hidden sm:inline">Verify Now</span>
                  <span className="sm:hidden">Verify</span>
                </Button>
                <button
                  onClick={() => setIsVisible(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors p-1"
                  aria-label="Dismiss notification"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Alert>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
