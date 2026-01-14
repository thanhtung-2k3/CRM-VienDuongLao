const maCuDan = {
  id: 0,
  value: '',
  order: '',
};

const malichsuthanhtoan = {
  id: 0,
  value: '',
  order: '',
};
const init = {
  id: 0,
  ma_ky_dong_phi: '',
  ma_cu_dan: [maCuDan],
  ten_cu_dan: '',
  so_tien_can_dong: 0,
  so_tien_da_dong: 0,
  thang: '',
  nam: 0,
  trang_thai: 'Chưa thanh toán' as 'Đã thanh toán' | 'Chưa thanh toán',
  tao_ngay: '',
  ma_lich_su_thanh_toan: [] as typeof malichsuthanhtoan[],
};

export const kyDongPhiModel = {
  init,
};

export type responseKyDongPhi = typeof init;
