import type { createKyDongPhi } from '../../models/kyDongPhi.model';
import type { ValidationErrors } from './typeError';

export const kyThanhToanCreateValidate = (
  kyThanhToan: createKyDongPhi
): ValidationErrors<{ state: false; [key: string]: any }> => {
  const errors: ValidationErrors<{ [key: string]: any; state: false }> = { state: false };
  if (kyThanhToan?.ma_cu_dan != undefined) {
    if (kyThanhToan.ma_cu_dan != '') {
      errors.ma_cu_dan = 'Vui lòng chọn mã cư dân';
      errors.state = true;
    }
  }
  return errors;
};
