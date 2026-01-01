import { type Dayjs } from 'dayjs';
import type { responseBaoCao } from './baocao.model';

const maNguoiThan = {
  id: 0,
  order: '',
  value: '',
};

const taiKhoan = {
  id: 0,
  order: '',
  value: '',
};

export const gioiTinh = [
  {
    id: 'Nam',
    name: 'Nam',
  },
  {
    id: 'Nữ',
    name: 'Nữ',
  },
  {
    id: 'Khác',
    name: 'Khác',
  },
];

export const tinhTranO = [
  {
    id: 'Đang ở',
    name: 'Đang ở',
  },
  {
    id: 'Đã xuất viện',
    name: 'Đã xuất viện',
  },
  {
    id: 'Không rõ',
    name: 'Không rõ',
  },
  {
    id: 'Đã rời khỏi',
    name: 'Đã rời khỏi',
  },
];

export type responseCuDan = {
  id: string;
  ma_cu_dan: string;
  ho_va_ten: string;
  ngay_sinh: Date | Dayjs | string | null;
  anh_chan_dung: string;
  gioi_tinh: 'Nam' | 'Nữ' | 'Khác';
  cccd: string;
  dia_chi: string;
  tuoi: number;
  ngay_bat_dau: Date | Dayjs | string | null;
  tinh_trang_o: 'Đang ở' | 'Đã rời khỏi' | 'Đã xuất viện' | 'Không rõ';
  tinh_trang_suc_khoe: string;
  phi_dong: number;
  thang_dong_phi: number[] | string[];
  ma_nguoi_than: (typeof maNguoiThan)[] | [];
  bao_cao_hinh_anh: responseBaoCao[] | [];
  tai_khoan : (typeof taiKhoan)[] | [];
  tong_so_thang: string;
  tong_so_tien_da_dong: number;
};

const init = {
  id: '',
  ma_cu_dan: '',
  ho_va_ten: '',
  ngay_sinh: null as Date | Dayjs | string | null,
  anh_chan_dung: '',
  gioi_tinh: 'Nam' as 'Nam' | 'Nữ' | 'Khác',
  cccd: '',
  dia_chi: '',
  tuoi: 0,
  ngay_bat_dau: null as Date | Dayjs | string | null,
  tinh_trang_o: 'Đang ở' as 'Đang ở' | 'Đã rời khỏi' | 'Đã xuất viện' | 'Không rõ',
  tinh_trang_suc_khoe: '',
  phi_dong: 0,
  thang_dong_phi: [] as 0[] | string[],
  ma_nguoi_than: [],
  bao_cao_hinh_anh: [] as responseBaoCao[] | [],
  tong_so_thang: '',
  tong_so_tien_da_dong: 0,
  tai_khoan : [] as (typeof taiKhoan)[] | [],
};

const create = {
  ho_va_ten: '',
  ngay_sinh: null as Date | Dayjs | string | null,
  anh_chan_dung: null as File | null,
  cccd: '',
  gioi_tinh: 'Nam' as 'Nam' | 'Nữ' | 'Khác',
  tuoi: 0,
  dia_chi: '',
  ngay_bat_dau: new Date().toISOString().split('T')[0],
  tinh_trang_suc_khoe: '',
  phi_dong: 0,
  thang_dong_phi: [] as 0[] | string[],
  tinh_trang_o: 'Đang ở' as 'Đang ở' | 'Đã rời khỏi' | 'Đã xuất viện' | 'Không rõ',
  ma_nguoi_than: [],
};

const update = {
  ho_va_ten: '',
  ngay_sinh: null as Date | Dayjs | string | null,
  anh_chan_dung: null as File | null | string,
  cccd: '',
  gioi_tinh: 'Nam' as 'Nam' | 'Nữ' | 'Khác',

  tuoi: 0,
  dia_chi: '',
  ngay_bat_dau: null as Date | Dayjs | string | null,
  tinh_trang_suc_khoe: '',
  phi_dong: 0,
  thang_dong_phi: [] as 0[] | string[],
  tinh_trang_o: 'Đang ở' as 'Đang ở' | 'Đã rời khỏi' | 'Đã xuất viện' | 'Không rõ',
  ma_nguoi_than: [],
};

export const cuDanModel = {
  init,
  create,
  update,
};

export type createCuDan = typeof create;
export type updateCuDan = {
  ho_va_ten?: string;
  ngay_sinh?: Date | Dayjs | string | null;
  anh_chan_dung?: File | null | string;
  cccd?: string;
  gioi_tinh?: 'Nam' | 'Nữ' | 'Khác';
  tuoi?: number;
  dia_chi?: string;
  ngay_bat_dau?: Date | Dayjs | string | null;
  tinh_trang_suc_khoe?: string;
  phi_dong?: number;
  thang_dong_phi?: 0[] | string[];
  tinh_trang_o?: 'Đang ở' | 'Đã rời khỏi' | 'Đã xuất viện' | 'Không rõ';
  ma_nguoi_than?: string[] | [];
};
