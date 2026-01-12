const maCuDan = [
  {
    id: 0,
    value: '',
    order: '',
  },
];

export type responseThanhToan = {
  id: number;
  ma_lich_su_thanh_toan: string;
  ma_ky_dong_phi: string;
  ma_cu_dan: typeof maCuDan;
  ten_cu_dan: string;
  so_tien: number;
  ky_dong_phi: string;
  ngay_dong_phi: string;
  trang_thai: 'Chưa thanh toán' | 'Đã thanh toán';
  ghi_chu: string;
  tao_ngay: string;
  so_tien_can_dong: number;
  so_tien_da_dong: number;
  thang: string;
  nam: number;
};

const init = {
  id: 0,
  
  ma_lich_su_thanh_toan: '',
  ma_ky_dong_phi: '',
  ma_cu_dan: maCuDan,
  ten_cu_dan: '',
  so_tien: 0,
  ky_dong_phi: '',
  ngay_dong_phi: '',
  trang_thai: 'Chưa thanh toán' as 'Chưa thanh toán' | 'Đã thanh toán',
  ghi_chu: '',
  so_tien_can_dong: 0,
  so_tien_da_dong: 0,
  thang: '',
  nam: 0,
  tao_ngay: '',
};

export const thanhToanModel = {
  init,
};
