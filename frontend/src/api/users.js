import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from './client';

export function useMe() {
  return useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      try {
        const res = await api.get('/users/me');
        return res.data;
      } catch (error) {
        if (error.response?.status === 401) return null;
        throw error;
      }
    },
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.post('/users/login', data).then((res) => res.data),
    onSuccess: (user) => queryClient.setQueryData(['me'], user),
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api.post('/users/logout'),
    onSuccess: () => queryClient.setQueryData(['me'], null),
  });
}
