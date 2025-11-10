import { useState } from 'react';
import { Menu, X, User, LogIn, LogOut, CheckCircle2, Mail, Sun, Moon, Languages } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger } from './ui/dropdown-menu';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { useAuth } from './AuthContext';
import { useTheme } from './ThemeContext';
import { useLanguage } from './LanguageContext';
import { SignupModal } from './SignupModal';
import { ForgotPasswordModal } from './ForgotPasswordModal';
import { toast } from 'sonner';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { user, isAuthenticated, login, logout, loginWithGoogle } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t, languages: availableLanguages } = useLanguage();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!loginData.email || !loginData.password) {
      toast.error('Please fill in all fields');
      return;
    }
    
    setIsLoggingIn(true);
    
    try {
      const success = await login(loginData.email, loginData.password);
      if (success) {
        toast.success('Welcome back!');
        setIsLoginOpen(false);
        setLoginData({ email: '', password: '' });
      } else {
        toast.error('Invalid email or password', {
          description: 'Please check your credentials and try again',
        });
      }
    } catch (error: any) {
      // Display the specific error message from AuthContext
      const errorMessage = error?.message || 'Login failed. Please try again.';
      toast.error('Login Failed', {
        description: errorMessage,
        duration: 5000,
      });
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      // Note: OAuth will redirect to Google, so code below may not execute
      // Toast will be shown after successful redirect back from Google
    } catch (error: any) {
      console.error('Google login error:', error);
      
      if (error?.message?.includes('provider is not enabled')) {
        toast.error('Google Sign-In Setup Required', {
          description: 'Google OAuth is not yet configured. Please contact the administrator or use email/password login.',
          duration: 6000,
        });
      } else if (error?.message?.includes('popup')) {
        toast.error('Pop-up Blocked', {
          description: 'Please allow pop-ups for this site and try again.',
          duration: 4000,
        });
      } else {
        toast.error('Google sign-in failed', {
          description: 'Please try email/password login or try again later.',
          duration: 4000,
        });
      }
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  const getUserInitials = () => {
    if (!user) return 'U';
    return user.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const navLinks = [
    { label: 'Temples', href: '#temples' },
    { label: 'Hidden Gems', href: '#hidden-gems' },
    { label: 'Explorer', href: '#explorer' },
    { label: 'Trip Planner', href: '#trip-planner' },
    { label: 'Marketplace', href: '#marketplace' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
              <span className="text-white">🕉️</span>
            </div>
            <span className="font-medium text-foreground">Echoes of the Past</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#home" className="text-foreground hover:text-accent transition-colors">{t('nav.home')}</a>
            {navLinks.map((link) => (
              <a href={link.href} className="text-foreground hover:text-accent transition-colors" key={link.href}>{link.label}</a>
            ))}
            <a href="#about" className="text-foreground hover:text-accent transition-colors">{t('nav.about')}</a>
          </div>

          {/* Theme & Language & Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="hover:bg-accent/10"
              title={theme === 'dark' ? t('settings.lightMode') : t('settings.darkMode')}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-accent/10" title={t('settings.selectLanguage')}>
                  <Languages className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 max-h-96 overflow-y-auto">
                <DropdownMenuLabel>{t('settings.language')}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {Object.entries(availableLanguages).map(([code, name]) => (
                  <DropdownMenuItem
                    key={code}
                    onClick={() => setLanguage(code as any)}
                    className={language === code ? 'bg-accent/10' : ''}
                  >
                    {language === code && <CheckCircle2 className="w-4 h-4 mr-2 text-accent" />}
                    {language !== code && <div className="w-4 mr-2" />}
                    {name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-gradient-to-br from-accent to-primary text-white">
                        {getUserInitials()}
                      </AvatarFallback>
                    </Avatar>
                    <span>{user.name.split(' ')[0]}</span>
                    {user.isVerified && (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span>{user.name}</span>
                        {user.isVerified ? (
                          <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-200">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-orange-500/10 text-orange-600 border-orange-200">
                            <Mail className="w-3 h-3 mr-1" />
                            Unverified
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">{user.email}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="w-4 h-4 mr-2" />
                    My Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Saved Temples
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Learning Progress
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <LogIn className="w-4 h-4 mr-2" />
                      Login
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Welcome Back</DialogTitle>
                      <DialogDescription>
                        Sign in to your account to access personalized temple recommendations and saved content.
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleLogin} className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="login-email">Email</Label>
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="your@email.com"
                          value={loginData.email}
                          onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="login-password">Password</Label>
                          <Button
                            type="button"
                            variant="link"
                            size="sm"
                            className="h-auto p-0 text-accent"
                            onClick={() => {
                              setIsLoginOpen(false);
                              setIsForgotPasswordOpen(true);
                            }}
                          >
                            Forgot password?
                          </Button>
                        </div>
                        <Input
                          id="login-password"
                          type="password"
                          value={loginData.password}
                          onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                          required
                        />
                      </div>
                      
                      {/* Helpful hint for new users */}
                      <div className="bg-secondary/50 border border-border rounded-lg p-3 text-sm text-muted-foreground">
                        💡 Don't have an account yet?{' '}
                        <button
                          type="button"
                          className="text-accent hover:underline font-medium"
                          onClick={() => {
                            setIsLoginOpen(false);
                            setIsSignupOpen(true);
                          }}
                        >
                          Sign up here
                        </button>
                      </div>
                      
                      <Button
                        type="submit"
                        className="w-full bg-accent hover:bg-accent/90 text-white"
                        disabled={isLoggingIn}
                      >
                        {isLoggingIn ? 'Signing in...' : 'Sign In'}
                      </Button>
                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                        </div>
                      </div>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={handleGoogleLogin}
                        className="w-full"
                      >
                        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                          <path
                            fill="currentColor"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="currentColor"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                          <path
                            fill="currentColor"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                          />
                          <path
                            fill="currentColor"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                          />
                        </svg>
                        Sign in with Google
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
                <Button
                  size="sm"
                  className="bg-accent hover:bg-accent/90 text-white"
                  onClick={() => setIsSignupOpen(true)}
                >
                  <User className="w-4 h-4 mr-2" />
                  Sign Up
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a href="#home" className="text-foreground hover:text-accent transition-colors">{t('nav.home')}</a>
              {navLinks.map((link) => (
                <a href={link.href} className="text-foreground hover:text-accent transition-colors" key={link.href}>{link.label}</a>
              ))}
              <a href="#about" className="text-foreground hover:text-accent transition-colors">{t('nav.about')}</a>
              
              {/* Theme & Language Controls */}
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground flex-1">{t('settings.theme')}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleTheme}
                    className="gap-2"
                  >
                    {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    {theme === 'dark' ? t('settings.lightMode') : t('settings.darkMode')}
                  </Button>
                </div>
                
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-muted-foreground">{t('settings.language')}</span>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as any)}
                    className="w-full px-3 py-2 border-2 border-border rounded-md bg-background text-foreground"
                  >
                    {Object.entries(availableLanguages).map(([code, name]) => (
                      <option key={code} value={code}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                {isAuthenticated && user ? (
                  <>
                    <div className="flex items-center gap-2 px-2 py-1">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-gradient-to-br from-accent to-primary text-white">
                          {getUserInitials()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-1">
                          <span className="text-sm">{user.name}</span>
                          {user.isVerified && <CheckCircle2 className="w-3 h-3 text-green-500" />}
                        </div>
                        <span className="text-xs text-muted-foreground">{user.email}</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleLogout}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="ghost" size="sm" onClick={() => setIsLoginOpen(true)}>
                      Login
                    </Button>
                    <Button
                      size="sm"
                      className="bg-accent hover:bg-accent/90 text-white"
                      onClick={() => setIsSignupOpen(true)}
                    >
                      Sign Up
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Signup Modal */}
      <SignupModal isOpen={isSignupOpen} onClose={() => setIsSignupOpen(false)} />
      
      {/* Forgot Password Modal */}
      <ForgotPasswordModal isOpen={isForgotPasswordOpen} onClose={() => setIsForgotPasswordOpen(false)} />
    </nav>
  );
}