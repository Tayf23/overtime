'use client';

import { useEffect } from 'react';
import { getUserManager } from '../../lib/oidc-config';
import { PageSection, Spinner } from '@patternfly/react-core';

export default function CallbackPage() {
  useEffect(() => {
    const handleCallback = async () => {
      try {
        const userManager = getUserManager();
        await userManager.signinRedirectCallback();
        // Redirect to the intended page or home
        window.location.href = '/';
      } catch (error) {
        console.error('Callback error:', error);
        // Handle error - redirect to login or show error message
        window.location.href = '/';
      }
    };

    handleCallback();
  }, []);

  return (
    <PageSection isFilled={true}>
      <Spinner size="xl" />
    </PageSection>
  );
}
