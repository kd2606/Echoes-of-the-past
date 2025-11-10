/**
 * Supabase Authentication Configuration
 * 
 * This file contains the production domain configuration for all authentication-related
 * email redirects, including verification emails, password reset links, and OAuth callbacks.
 * 
 * IMPORTANT: All authentication email links will redirect to this domain.
 */

/**
 * Production domain for Echoes of the Past platform
 * All email verification and password reset links will redirect here
 */
export const PRODUCTION_DOMAIN = 'https://echoesofthepast.figma.site';

/**
 * Get the redirect URL for authentication flows
 * Always returns the production domain to ensure emails contain the correct link
 * 
 * @param path - Optional path to append to the domain (e.g., '/reset-password')
 * @returns Full URL for redirect
 */
export const getAuthRedirectURL = (path: string = ''): string => {
  return `${PRODUCTION_DOMAIN}${path}`;
};

/**
 * Supabase Auth Configuration Options
 * These options ensure all email links point to the production domain
 */
export const getAuthOptions = () => ({
  emailRedirectTo: PRODUCTION_DOMAIN,
});

/**
 * OAuth Configuration Options
 * For Google Sign-In and other OAuth providers
 */
export const getOAuthOptions = () => ({
  redirectTo: PRODUCTION_DOMAIN,
});

/**
 * Password Reset Configuration
 */
export const getPasswordResetOptions = () => ({
  redirectTo: getAuthRedirectURL('/reset-password'),
});

/**
 * Email Resend Configuration
 */
export const getResendOptions = () => ({
  emailRedirectTo: PRODUCTION_DOMAIN,
});
