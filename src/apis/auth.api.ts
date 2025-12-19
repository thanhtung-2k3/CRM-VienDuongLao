import { http } from '../configs/http';
import type {
  createAccount,
  loginAuth,
  responseCreateAccount,
  responseLogin,
  responseOAuth,
} from '../models/auth.model';

export const authApi = {
  Oauth: async () =>
    await http.request<responseOAuth>({
      url: '/api/me',
      method: 'GET',
    }),
  login: async (body: loginAuth) =>
    await http.request<responseLogin>({
      url: '/api/auth/login',
      method: 'POST',
      body,
    }),
  create: async (body: createAccount) =>
    await http.request<responseCreateAccount>({
      url: '/api/account',
      method: 'POST',
      body,
    }),
};
