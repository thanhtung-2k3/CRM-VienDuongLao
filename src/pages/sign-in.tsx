import { CONFIG } from '../config-global';

import { SignInView } from '../sections/auth';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <title>{`Đăng nhập - ${CONFIG.appName}`}</title>
      <SignInView />
    </>
  );
}
 