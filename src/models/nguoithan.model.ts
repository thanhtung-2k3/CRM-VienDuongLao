export const moiQuanHe = [
  { value: 'con', label: 'Con' },
  { value: 'chau', label: 'Cháu' },
  { value: 'vo_chong', label: 'Vợ/Chồng' },
  { value: 'anh_chi_em', label: 'Anh/Chị/Em' },
  { value: 'khac', label: 'Khác' },
];

type maCuDan = {
  id: number;
  value: string;
  order: string;
};

export type responseNguoiThan = {
  id: string;
  ma_nguoi_than: string;
  ho_va_ten: string;
  so_dien_thoai: string;
  moi_quan_he: 'con' | 'chau' | 'vo_chong' | 'anh_chi_em' | 'khac';
  cccd: string;
  dia_chi_thuong_chu: string;
  email: string;
  ghi_chu: string;
  ma_cu_dan: maCuDan[]
};

export const init = {
  id:'',
  ma_nguoi_than: '',
  ho_va_ten: '',
  so_dien_thoai: '',
  moi_quan_he: 'khac' as 'con' | 'chau' | 'vo_chong' | 'anh_chi_em' | 'khac',
  cccd: '',
  dia_chi_thuong_chu: '',
  email: '',
  ghi_chu: '',
  ma_cu_dan: []
};

const create = {
  ho_va_ten: '',
  moi_quan_he: 'con' as 'con' | 'chau' | 'vo_chong' | 'anh_chi_em' | 'khac',
  so_dien_thoai: '',
  cccd: '',
  dia_chi_thuong_chu: '',
  email: '',
  ghi_chu: '',
};

const update = {};

export const nguoiThanModel = {
  init,
  create,
  update,
};

export type createNguoiThan = typeof create;
export type updateNguoiThan = typeof update;
