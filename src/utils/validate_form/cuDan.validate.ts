import type { createCuDan } from '../../models/cudan.model';
import type { ValidationErrors } from './typeError';

export const cuDanCreateValidate = (
  cuDan: createCuDan
): ValidationErrors<{ state: false; [key: string]: any }> => {
  const errors: ValidationErrors<{ [key: string]: any; state: false }> = { state: false };
  if (!cuDan.ho_va_ten || cuDan.ho_va_ten.trim() === '') {
    errors.ho_va_ten = 'Tên không được rỗng';
    errors.state = true;
  } else if (cuDan.ho_va_ten.length < 3) {
    errors.name = 'Cần ít nhất 3 ký tự';
    errors.state = true;
  }

  if(cuDan.cccd.length < 9 || cuDan.cccd.length > 12 || cuDan.cccd.length == 10 || cuDan.cccd.length == 11 ){
    errors.cccd = 'CMND/CCCD không đúng định dạng';
    errors.state = true;
  }

  
  return errors;
};
