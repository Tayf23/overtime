import createClient from 'openapi-fetch';
import type { paths } from './types/td-types';

// Create the API client
export const apiClient = createClient<paths>({
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Helper function to set authentication token
export const setAuthToken = (token: string) => {
  apiClient.use({
    onRequest({ request }) {
      request.headers.set('Authorization', `Bearer ${token}`);
      return request;
    },
  });
};

// Helper function to clear authentication token
export const clearAuthToken = () => {
  // Reset the client to remove any auth middleware
  apiClient.use({
    onRequest({ request }) {
      request.headers.delete('Authorization');
      return request;
    },
  });
};
