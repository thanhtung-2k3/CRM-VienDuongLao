export type responseOAuth = {
  user_id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
  is_active: boolean;
  role: 'User' | 'Admin';
};
export type responseLogin = {
  token: string;
  expires_in_seconds: number;
};
export type responseCreateAccount = {
  user_id: number;
};

const login = {
  username: '',
  password: '',
  remember: false,
};

const create = {
  username: '',
  password: '',
  email: '',
  firstName: '',
  lastName: '',
  role: 'Admin' as 'Admin' | 'User',
};

const me = {
  user_id: 0,
  username: '',
  email: '',
  first_name: '',
  last_name: '',
  is_staff: false,
  is_active: false,
  role: 'User' as 'User' | 'Admin',
};

export const authModel = {
  login,
  create,
  me,
};

export type loginAuth = typeof login;
export type createAccount = typeof create;
