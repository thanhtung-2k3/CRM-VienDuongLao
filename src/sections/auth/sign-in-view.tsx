import { useEffect, useState, useCallback, useMemo, use } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { useDispatch, useSelector } from 'react-redux';
import { Iconify } from '../../components/iconify';
import { toastMessage } from '../../components/customs/toast/toast';
import { authApi } from '../../apis/auth.api';
import { authModel } from '../../models/auth.model';
import type { loginAuth } from '../../models/auth.model';
import { auth } from '../../hook/redux/reducers/auth';
import { useRouter } from '../../routes/hooks';
import type { RootState } from '../../hook/redux/store';
import { Checkbox, FormControl, FormControlLabel, FormGroup } from '@mui/material';
import { toast } from 'react-toastify';
import { hashPass, secureHash } from '../../utils/hash-pass';

export function SignInView() {
  const router = useRouter();
  const stateLogin = useSelector((state: RootState) => state.Oauth);
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<loginAuth>(authModel.login);

  const handleSignIn = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    authApi
      .login(formData)
      .then((res) => {
        if (res.success) {
          localStorage.setItem('accessToken', res.data.token);
          authApi.Oauth().then((response) => {
            if (response.success) {
              if(response.data.status === "Disabled"){
                toastMessage({ type: 'error', message: 'Tài khoản của bạn đã bị vô hiệu hóa.' });
                dispatch(auth({ user: authModel.me, token: '' }));
                localStorage.removeItem("accessToken")
                router.replace('/blocked');
                return;
              }
              toast(res.message, { type: 'success', autoClose: 3000 });
              router.replace('/');
              dispatch(auth({ user: response.data, token: res.data.token }));
            } else {
              toast(res.message, { type: 'error' });
            }
          });
        } else {
          toastMessage({ type: 'error', message: res.message });
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  useEffect(() => {
    if (stateLogin.user && stateLogin.token != '') {
      router.replace('/');
    }
  }, [stateLogin]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);



  const toggleShowPassword = useCallback(() => setShowPassword((s) => !s), []);

  const endAdornment = useMemo(() => (
    <InputAdornment position="end">
      <IconButton onClick={toggleShowPassword} edge="end">
        <Iconify icon={showPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
      </IconButton>
    </InputAdornment>
  ), [showPassword, toggleShowPassword]);

  const renderForm = (
    <form onSubmit={handleSignIn}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-end',
          flexDirection: 'column',
        }}
      >
          <TextField
          fullWidth
          name="email"
          label="Email"
          value={formData.email}
          onChange={handleChange}
          sx={{ mb: 3 }}
          type="email"
          slotProps={{
            inputLabel: { shrink: true },
          }}
        />

          <TextField
          fullWidth
          name="password"
          label="Mật khẩu"
          defaultValue="demo1234"
          type={showPassword ? 'text' : 'password'}
          value={formData.password}
          onChange={handleChange}
          slotProps={{
            inputLabel: { shrink: true },
            input: { endAdornment },
          }}
          sx={{ mb: 3 }}
        />
        <FormControl fullWidth sx={{ mb: 1.5 }}>
          <FormGroup aria-label="position" row>
                <FormControlLabel
              control={
                <Checkbox
                  onChange={handleChange}
                />
              }
              label="Remember me"
            />
          </FormGroup>
        </FormControl>

        <Button fullWidth size="large" type="submit" color="inherit" variant="contained">
          Sign in
        </Button>
      </Box>
    </form>
  );

  return (
    <>
      <Box
        sx={{
          gap: 1.5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          mb: 5,
        }}
      >
        <Typography variant="h5">Đăng nhập</Typography>
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
          }}
        >
          Sign in with
          <Link variant="subtitle2" sx={{ ml: 0.5 }}>
            Admin account
          </Link>
        </Typography>
      </Box>
      {renderForm}
    </>
  );
}
