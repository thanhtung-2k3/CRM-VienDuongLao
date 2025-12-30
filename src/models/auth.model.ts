import { cuDanModel } from './cudan.model';

type maCuDan = {
  id: number;
  value: string;
  order: string;
};

export type responseOAuth = {
  id: number;
  user_id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
  is_active: boolean;
  ma_cu_dan: maCuDan[] | [];
  role: 'User' | 'Admin';
  status: 'Active' | 'Disabled';
};
export type responseLogin = {
  token: string;
  expires_in_seconds: number;
};
export type responseCreateAccount = {
  user_id: number;
};

const login = {
  email: '',
  password: '',
  remember: false,
};

const create = {
  password: '',
  email: '',
  firstName: '',
  lastName: '',
  role: 'Admin' as 'Admin' | 'User',
};

const me = {
  user_id: 0,
  email: '',
  first_name: '',
  last_name: '',
  is_staff: false,
  is_active: false,
  role: 'User' as 'User' | 'Admin',
  id: 0,
  status: "Active" as "Active" | "Disabled",
  ma_cu_dan: [
    {
      id: 0,
      value: '',
      order: '',
    },
  ],
};

export const authModel = {
  login,
  create,
  me,
};

export type loginAuth = typeof login;
export type createAccount = typeof create;
