'use client';

import dynamic from 'next/dynamic';
import {
  Title,
  EmptyState,
  EmptyStateVariant,
  Spinner,
  PageSection,
  Content,
  ContentVariants,
} from '@patternfly/react-core';
import { CubesIcon } from '@patternfly/react-icons';
import { useAuth } from '../contexts/AuthContext';
import { useEffect, useState } from 'react';

function HomeContent() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      login();
    }
  }, [isLoading, isAuthenticated, login]);

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <EmptyState variant={EmptyStateVariant.lg}>
        <CubesIcon />
        <Title headingLevel="h4" size="lg" ouiaId="loading-title">
          Loading...
        </Title>
      </EmptyState>
    );
  }

  if (isLoading) {
    return (
      <EmptyState variant={EmptyStateVariant.lg}>
        <CubesIcon />
        <Title headingLevel="h4" size="lg" ouiaId="auth-loading-title">
          Loading...
        </Title>
      </EmptyState>
    );
  }

  if (!isAuthenticated) {
    return (
      <EmptyState variant={EmptyStateVariant.lg}>
        <Spinner size="xl" />
        <Title headingLevel="h4" size="lg" ouiaId="redirect-title">
          Redirecting to login...
        </Title>
      </EmptyState>
    );
  }

  return (
    <PageSection isFilled={true}>
      <Content component={ContentVariants.h1}>
        Welcome to Portal App
      </Content>
      <Content>
        A modern React 18 frontend built with Next.js, PatternFly 6, and OIDC authentication.
      </Content>
    </PageSection>
  );
}

// Use dynamic import to prevent SSR hydration issues
const DynamicHome = dynamic(() => Promise.resolve(HomeContent), {
  ssr: false,
  loading: () => (
    <EmptyState variant={EmptyStateVariant.lg}>
      <CubesIcon />
      <Title headingLevel="h4" size="lg" ouiaId="dynamic-loading-title">
        Loading...
      </Title>
    </EmptyState>
  ),
});

export default function Home() {
  return <DynamicHome />;
}
