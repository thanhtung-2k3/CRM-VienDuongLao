import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import type { RootState } from '../../hook/redux/store';

// ----------------------------------------------------------------------

const deny = ['/sign-in','sign-in','/reset-password','reset-password', 'blocked','/blocked'];

export function useRouter() {
  const navigate = useNavigate();
  const stateLogin = useSelector((state: RootState) => state.Oauth);
  const checkPermission = (path: string) => { 
    if (!deny.includes(path)) {
      if (stateLogin.user.role == 'Admin') {
        if(!path.includes('admin')){
          return `/admin${path}`;
        }
        return path;
      }else{
        if(path.includes('admin')){
          return '/';
        }
        }
    }
    return path;
  };

  const router = useMemo(
    () => ({
      back: () => navigate(-1),
      forward: () => navigate(1),
      refresh: () => navigate(0),
      push: (href: string) => navigate(checkPermission(href)),
      replace: (href: string) => navigate(checkPermission(href), { replace: true }),
    }),
    [navigate, stateLogin.user]
  );

  return router;
}
