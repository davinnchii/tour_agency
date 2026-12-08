import api from '@/utils/api';

export const login = async (email: string, password: string) => {
  const res = await api.post('/api/auth/login', { email, password });
  return res.data;
};
