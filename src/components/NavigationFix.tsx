// Replacement handlers for Navigation.tsx
// Copy these into your Navigation component to fix Gmail validation

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate email format
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(loginData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    
    // Validate password length
    if (loginData.password.length < 8) {
      toast.error('Password must be at least 8 characters');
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
      console.error('Login error:', error);
      toast.error('Login failed', {
        description: error?.message || 'Please try again',
      });
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      toast.success('Redirecting to Google...', {
        description: 'You will be redirected back after signing in',
      });
    } catch (error: any) {
      console.error('Google login error:', error);
      if (error?.message?.includes('provider is not enabled')) {
        toast.error('Google Sign-In Not Configured', {
          description: 'Please use email/password login or contact support',
          duration: 5000,
        });
      } else {
        toast.error('Google sign-in failed', {
          description: 'Please try email/password login instead',
        });
      }
      setIsLoginOpen(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
  };
