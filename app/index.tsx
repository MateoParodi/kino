import { Redirect } from 'expo-router';

import { useAuth } from '@/hooks/useAuth';
import { useEffect } from 'react';

export default function Index() {
  const { session, loading } = useAuth();

  useEffect(() => {
    console.log('[Index] session', session);
  }, [session]);

  if (loading) {
    return null;
  }

  if (session) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/(auth)/start" />;
}

