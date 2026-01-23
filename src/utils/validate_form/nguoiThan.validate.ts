import { type createNguoiThan } from '../../models/nguoithan.model';
import type { ValidationErrors } from './typeError';

export const nguoiThanCreate = (
  nguoiThan: createNguoiThan
): ValidationErrors<{ state: false; [key: string]: any }> => {
  const errors: ValidationErrors<{ [key: string]: any; state: false }> = { state: false };
  if (nguoiThan.ho_va_ten == '') {
    errors.ho_va_ten = 'Vui lòng nhập họ và tên';
    errors.state = true;
  }

  if (nguoiThan.cccd.length != 9 && nguoiThan.cccd.length != 12) {
    errors.ho_va_ten = 'Vui lòng nhập đủ ký tự CCCDvà CMNND';
    errors.state = true;
  }

  if (nguoiThan.dia_chi != '') {
    errors.ho_va_ten = 'Vui lòng nhập đủ ký tự CCCDvà CMNND';
    errors.state = true;
  }

  if (nguoiThan.so_dien_thoai.length != 10) {
    errors.ho_va_ten = 'Vui lòng nhập đầy đủ số ';
    errors.state = true;
  }

  return errors;
};
