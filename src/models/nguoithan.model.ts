export const moiQuanHe = [
  { value: 'Con', label: 'Con' },
  { value: 'Cháu', label: 'Cháu' },
  { value: 'Vợ/Chồng', label: 'Vợ/Chồng' },
  { value: 'Anh/Chị/Em', label: 'Anh/Chị/Em' },
  { value: 'Khác', label: 'Khác' },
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
  moi_quan_he: 'Con' | 'Cháu' | 'Vợ chồng' | 'Anh chị em' | 'Khác';
  cccd: string;
  dia_chi: string;
  dia_chi_thuong_tru: string;
  email: string;
  ghi_chu: string;
  ma_cu_dan: maCuDan[];
};

export const init = {
  id: '',
  ma_nguoi_than: '',
  ho_va_ten: '',
  so_dien_thoai: '',
  moi_quan_he:  'Con' as 'Con' | 'Cháu' | 'Vợ chồng' | 'Anh chị em' | 'Khác',
  cccd: '',
  dia_chi: '',
  email: '',
  ghi_chu: '',
  ma_cu_dan: [] as maCuDan[],
  dia_chi_thuong_tru: ''
};

const create = {
  ho_va_ten: '',
  moi_quan_he: 'Con' as 'Con' | 'Cháu' | 'Vợ chồng' | 'Anh chị em' | 'Khác',
  so_dien_thoai: '',
  cccd: '',
  dia_chi: '',
  email: '',
  ghi_chu: '',
  dia_chi_thuong_tru: '',
  ma_cu_dan: '',
};

const update = {};

export const nguoiThanModel = {
  init,
  create,
  update,
};

export type createNguoiThan = typeof create;
export type updateNguoiThan = typeof update;
