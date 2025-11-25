"use client";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { persistQueryClient } from '@tanstack/react-query-persist-client';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { useState, useEffect } from 'react';

export default function ReactQueryProvider({ children }) {
  const [queryClient] = useState(() =>  new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: Infinity,
        },
      },
 }));

    useEffect(() => {
    // This runs only on client side after hydration
    persistQueryClient({
      queryClient,
      persister: createSyncStoragePersister({
        storage: window.localStorage,
      }),
    });
  }, [queryClient]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

