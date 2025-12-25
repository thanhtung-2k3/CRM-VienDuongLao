type lichSuThanhToan = [
  {
    id: number;
    value: string;
  },
];

type maCuDan = [
  {
    id: number;
    value: string;
    order: string;
  },
];
export type responseThanhToan = {
  id: number;
  ma_lich_su_thanh_toan: lichSuThanhToan;
  ma_cu_dan: maCuDan;
  ten_cu_dan: string;
  so_tien: number;
  ky_dong_phi: string;
  ngay_dong_phi: string;
  trang_thai: 'Chưa thanh toán' | 'Đã thanh toán';
  ghi_chu: null;
  tao_ngay: string;
};

const init = {
  id: 0,
  ma_lich_su_thanh_toan: [
    {
      id: 0,
      value: '0',
    },
  ],
  ma_cu_dan: [
    {
      id: 0,
      value: '',
      order: '',
    },
  ],
  ten_cu_dan: '',
  so_tien: '',
  ky_dong_phi: '',
  ngay_dong_phi: '',
  trang_thai: '',
  ghi_chu: null,
  tao_ngay: '',
};

export const thanhToanModel = {
  init,
};
