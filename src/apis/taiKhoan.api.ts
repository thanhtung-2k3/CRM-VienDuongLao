import { http } from '../configs/http';
import type { createTaiKhoan, responseTaiKhoan, updatePassword, updateTaiKhoan } from '../models/taiKhoan.model';

export const taiKhoanApi = {
  search: async (size: number = 10, page: number = 1, search:string = '') => {
    const result = await http.request<responseTaiKhoan[]>({
      url: `/api/accounts?size=${size}&page=${page}&search=${search}`,
      method: 'GET',
    });
    return result;
  },
   getId: async (id:string | number) => {
    const result = await http.request<responseTaiKhoan>({
      url: `/api/accounts/${id}`,
      method: 'GET',
    });
    return result;
  },
  create: async (body: createTaiKhoan) => {
    const result = await http.request<responseTaiKhoan>({
      url: `/api/accounts`,
      method: 'POST',
      body
    }); 
    return result;
  },
   updatePasswordUser: async (body: updatePassword, token: string) => {
    const result = await http.request<responseTaiKhoan>({
      url: `/api/mail/confirm-reset`,
      method: 'POST',
      body :{...body, token},
      tokenCustom : token

    });
    return result;
  },
   updatePassword: async (body: updatePassword, id : string | number) => {
    const result = await http.request<responseTaiKhoan>({
      url: `/api/accounts/${id}/change-password`,
      method: 'PATCH',
      body,
    });
    return result;
  },
   update: async (body: updateTaiKhoan, id : string | number) => {
    const result = await http.request<responseTaiKhoan>({
      url: `/api/accounts/${id}`,
      method: 'PATCH',
      body
    });
    return result;
  },
  delete: async (id:string|number) => {
    const result = await http.request<responseTaiKhoan>({
      url: `/api/accounts/${id}`,
      method: 'DELETE',
    });
    return result;
  },
  send : async (id: string | number) => {
    const result = await http.request<responseTaiKhoan>({
      url: `/api/mail/send-account`,
      method: 'POST',
      body:{user_id: id}
    });
    return result;
  }

}