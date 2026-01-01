const maKyDongPhi = {
  id: 0,
  value: '',
  order: '',
};

const maCuDan = {
  id: 0,
  value: '',
  order: '',
};

const init = {
  id: 1,
  ten_cu_dan: '',
  ma_lich_su_thanh_toan: '',
  ma_ky_dong_phi: [maKyDongPhi],
  so_tien_da_dong: 0,
  phuong_thuc: '',
  ngay_dong_phi: '',
  ghi_chu: null,
  tao_ngay: '',
  ma_cu_dan: [maCuDan],
};

export const lichSuTHnahToanModel = {
  init,
};

export type responseLichSuThanhToan = typeof init;
