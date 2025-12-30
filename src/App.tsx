import './global.css';

import { useEffect } from 'react';

import { usePathname, useRouter } from './routes/hooks';

import { ThemeProvider } from './theme/theme-provider';
import { Provider, useDispatch, useSelector } from 'react-redux';
import type { RootState } from './hook/redux/store';
import { store } from './hook/redux/store';
import { auth } from './hook/redux/reducers/auth';
import { authApi } from './apis/auth.api';
import { useLocation } from 'react-router-dom';
import { authModel } from './models/auth.model';

// ----------------------------------------------------------------------

type AppProps = {
  children: React.ReactNode;
};

export default function App({ children }: AppProps) {
  const router = useRouter();
  const dispatch = useDispatch();
  const stateLogin = useSelector((state: RootState) => state.Oauth);
  const location = useLocation();
  const currentPathname = location.pathname + location.search;
  useScrollToTop();
  useEffect(() => {
    if (!currentPathname.includes('/reset-password')) {
      authApi.Oauth().then((res) => {
        if (res.success) {
          if (res.data.status === 'Disabled') {
            dispatch(auth({ user: authModel.me, token: '' }));
            localStorage.removeItem('accessToken');
            router.replace('/blocked');
            return;
          }
          dispatch(auth({ user: res.data, token: localStorage.getItem('accessToken') || '' }));
          router.replace(currentPathname);
        } else {
          router.replace('sign-in');
        }
      });
    } else {
      router.replace(currentPathname);
    }
  }, []);

  useEffect(() => {
    if (!currentPathname.includes('/reset-password')) {
      if (stateLogin.user.user_id == 0 || stateLogin.token == '') {
        // router.replace('sign-in');
      } else {
        router.replace(currentPathname.includes('sign-in') ? '/' : currentPathname);
      }
    } else {
      router.replace(currentPathname);
    }
  }, [stateLogin.user]);
  return (
    <ThemeProvider>
      <Provider store={store}>{children}</Provider>
    </ThemeProvider>
  );
}

// ----------------------------------------------------------------------

function useScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
