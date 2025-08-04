'use client';

import { useEffect } from 'react';
import { getUserManager } from '../../lib/oidc-config';

export default function SilentCallbackPage() {
  useEffect(() => {
    const handleSilentCallback = async () => {
      try {
        const userManager = getUserManager();
        await userManager.signinSilentCallback();
      } catch (error) {
        console.error('Silent callback error:', error);
      }
    };

    handleSilentCallback();
  }, []);

  return <div>Processing...</div>;
}
