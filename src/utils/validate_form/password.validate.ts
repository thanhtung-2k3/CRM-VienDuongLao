import { type updatePassword } from "../../models/taiKhoan.model";
import { type ValidationErrors } from "./typeError";

export const ValidationPassword = (
  data: updatePassword
): ValidationErrors<{ state: false; [key: string]: any }> => {
  const errors: ValidationErrors<{ [key: string]: any; state: false }> = { state: false };
  const { new_password: pass, confirm_new_password: rePass } = data;
  if (!pass || pass.trim() === '') {
    errors.pass = 'Mật khẩu không được rỗng';
    errors.state = true;
  } else if (pass.length < 6) {
    errors.pass = 'Mật khẩu phải có ít nhất 6 ký tự';
    errors.state = true;
  }
  if (pass !== rePass) {
    errors.rePass = 'Mật khẩu không khớp';
    errors.state = true;
  }

  
  return errors;
};
