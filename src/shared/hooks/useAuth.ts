import { useContext } from 'react';
import { AuthContext, type Context } from '@/app/providers/AuthProvider';

export const useAuth = (): Context => {
  return useContext(AuthContext);
};
