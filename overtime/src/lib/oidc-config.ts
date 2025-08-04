import { UserManager, UserManagerSettings } from 'oidc-client-ts';

// OIDC Configuration
const oidcConfig: UserManagerSettings = {
  authority: process.env.NEXT_PUBLIC_OIDC_AUTHORITY || 'https://your-oidc-provider.com',
  client_id: process.env.NEXT_PUBLIC_OIDC_CLIENT_ID || 'your-client-id',
  redirect_uri: typeof window !== 'undefined' ? `${window.location.origin}/callback` : '',
  post_logout_redirect_uri: typeof window !== 'undefined' ? window.location.origin : '',
  response_type: 'code',
  scope: 'openid profile email',
  automaticSilentRenew: true,
  silent_redirect_uri: typeof window !== 'undefined' ? `${window.location.origin}/silent-callback` : '',
  filterProtocolClaims: true,
  loadUserInfo: true,
};

// Create UserManager instance
let userManager: UserManager | null = null;

export const getUserManager = (): UserManager => {
  if (!userManager) {
    userManager = new UserManager(oidcConfig);
  }
  return userManager;
};

export default oidcConfig;
