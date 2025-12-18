import { createContext, useEffect, useState } from 'react';
import * as Setting from '@/casdoor-settings';

interface Props {
  children: JSX.Element;
}

export interface Context {
  user: Record<string, string>;
  onLogout: () => void;
}

export const AuthContext = createContext<Context>({} as Context);

function AuthProvider({ children }: Props): JSX.Element {
  const [user, setUser] = useState<Record<string, string>>({});

  useEffect(() => {
    if (Setting.isLoggedIn()) {
      Setting.getUserinfo().then((res) => {
        setUser({
          username: res.name,
          avatar: res.picture,
        });
      }).catch(() => {
        Setting.logout();
        Setting.CasdoorSDK.signin_redirect();
      });
    } else {
      Setting.CasdoorSDK.signin_redirect();
    }
  }, []);

  const handleLogout = (): void => {
    Setting.logout();
  };

  const value = {
    user,
    onLogout: handleLogout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
