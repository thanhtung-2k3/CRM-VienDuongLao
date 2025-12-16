
import { http } from '../configs/http';
import type { createNguoiThan, responseNguoiThan } from '../models/nguoithan.model';

export const nguoiThanApi = {
  getId: async (id:string | number) => {
    const result = await http.request<responseNguoiThan>({
      url: `/api/resident-relatives/${id}`,
      method: 'GET',
    });
    return result; 
  },
  getIdCard: async ({idCard}:{idCard:string}) => {
    const result = await http.request<responseNguoiThan>({
      url: `/api/resident-relative/check-cccd/${idCard}`,
      method: 'GET',
    });
    return result; 
  },
    getAll: async (size:number = 10, page:number =1)  => {
    const result = await http.request<responseNguoiThan[]>({
      url: `/api/resident-relatives?size=${size}&page=${page}`,
      method: 'GET',
    });
    return result; 
  },
  create: async () => {
    const result = await http.request<createNguoiThan>({
      url: '/resident-relative',
      method: 'POST',
    });
    return result;
  },
 
};
