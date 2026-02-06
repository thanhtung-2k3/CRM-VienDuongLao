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
  last_login: string;
  ma_cu_dan: typeof maCuDan
};

export type updateTaiKhoan = {
  password?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: 'User' | 'Admin';
  status?: 'Active' | 'Disable';
  ma_cu_dan?: string;
};

export type createTaiKhoan = typeof create;

const init = {
  id: 0,
  email: '',
  first_name: '',
  last_name: '',
  role: 'User' as 'User' | 'Admin',
  status: 'Active' as 'Active' | 'Disable',
  last_login: '',
  ma_cu_dan : maCuDan
};

const create = {
  password: '',
  email: '',
  first_name: '',
  last_name: '',
  role: 'User' as 'User' | 'Admin',
  ma_cu_dan: 0 as number | string,
};

export const taiKhoanModel = {
  create,
  init,
  updatePassword,
};
