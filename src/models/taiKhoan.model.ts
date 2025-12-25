export const status = [
  { id: 'Active', name: 'Active' },
  { id: 'Disable', name: 'Disable' },
];

export const updatePassword = {
  new_password: '',
  confirm_new_password: '',
};

const maCuDan = [{
  id: 0,
  value: '',
  order: '',
}];

export type updatePassword = typeof updatePassword;

export type responseTaiKhoan = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: 'User' | 'Admin';
  status: 'Active' | 'Disable';
  lastLogin: string;
  username: string;
  ma_cu_dan: typeof maCuDan
};

export type updateTaiKhoan = {
  username?: string;
  password?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: 'User' | 'Admin';
  status?: 'Active' | 'Disable';
};

export type createTaiKhoan = typeof create;

const init = {
  id: 0,
  email: '',
  first_name: '',
  last_name: '',
  role: 'User' as 'User' | 'Admin',
  status: 'Active' as 'Active' | 'Disable',
  lastLogin: '',
  username: '',
  ma_cu_dan : maCuDan
};

const create = {
  username: '',
  password: '',
  email: '',
  first_name: '',
  last_name: '',
  role: 'User' as 'User' | 'Admin',
};

export const taiKhoanModel = {
  create,
  init,
  updatePassword,
};
