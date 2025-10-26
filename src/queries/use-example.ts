import { useQuery } from '@tanstack/react-query';

/**
 * Example React Query hook
 * Replace this with your actual API calls
 */
export function useExample(id: string) {
  return useQuery({
    queryKey: ['example', id],
    queryFn: async () => {
      // Replace with your actual API call
      const response = await fetch(`/api/example/${id}`);
      if (!response.ok) throw new Error('Failed to fetch example');
      return response.json();
    },
  });
}
