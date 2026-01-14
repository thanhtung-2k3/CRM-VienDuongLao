import { Dayjs } from "dayjs";

type maBaoCao = {
  id: number;
  value: string;
};

type maCuDan = {
  id: number;
  value: string;
};

export const statusBaoCao = ['Hằng ngày', 'Hằng tuần', 'Hằng tháng'];

export type responseBaoCao = {
  id: number;
  ten_cu_dan: string;
  ma_bao_cao: maBaoCao[];
  ngay_chup_bao_cao: Date | Dayjs | string | null;
  noi_dung: string;
  ma_cu_dan: maCuDan[];
  loai_bao_cao: 'Hằng ngày' | 'Hằng tuần' | 'Hằng tháng';
  tinh_trang_suc_khoe: string;
  anh_bao_cao: null | string[];
  email_gui: string;
  tinh_trang_gui: 'da_gui' | 'chua_gui';
};

const init = {
  id: 0,
  ten_cu_dan: '',
  ma_bao_cao: [
    {
      id: 0,
      value: '',
    },
  ],
  ngay_chup_bao_cao: '',
  noi_dung: '',
  ma_cu_dan: [
    {
      id: 0,
      value: '',
    },
  ],
  loai_bao_cao: 'Hằng ngày' as 'Hằng ngày' | 'Hằng tuần' | 'Hằng tháng',
  tinh_trang_suc_khoe: '',
  anh_bao_cao: null as null | string[],
  email_gui: '',
  tinh_trang_gui: 'chua_gui' as 'da_gui' | 'chua_gui',
};

const create = {
  ten_cu_dan: '',
  ngay_chup_bao_cao: null as Date | Dayjs | string | null,
  noi_dung: '',
  ma_cu_dan: '',
  loai_bao_cao: 'Hằng ngày' as 'Hằng ngày' | 'Hằng tuần' | 'Hằng tháng',
  tinh_trang_suc_khoe: '',
  anh_bao_cao: null as File[] | null ,
  email_gui: '',
  tinh_trang_gui: 'chua_gui' as 'da_gui' | 'chua_gui',
};

const update = {};

export const baoCaonModel = {
  init,
  create,
  update,
};

export type createBaoCao = typeof create;
export type updateBaoCao = typeof update;
