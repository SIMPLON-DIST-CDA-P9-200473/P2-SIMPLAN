import { useQuery } from '@tanstack/react-query';
import { api } from './client';

export function useCourts() {
  return useQuery({
    queryKey: ['courts'],
    queryFn: () => api.get('/courts').then((response) => response.data),
  });
}
