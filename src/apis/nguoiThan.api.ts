import { http } from '../configs/http';
import type { createNguoiThan, responseNguoiThan, updateNguoiThan } from '../models/nguoithan.model';

export const nguoiThanApi = {
  getId: async (id: string | number) => {
    const result = await http.request<responseNguoiThan>({
      url: `/api/resident-relatives/${id}`,
      method: 'GET',
    });
    return result;
  },
  getIdCard: async ({ idCard }: { idCard: string }) => {
    const result = await http.request<responseNguoiThan>({
      url: `/api/resident-relative/check-cccd/${idCard}`,
      method: 'GET',
    });
    return result;
  },
  search: async (size: number = 10, page: number = 1, search = '') => {
    const result = await http.request<responseNguoiThan[]>({
      url: `/api/resident-relatives?size=${size}&page=${page}&search=${search}`,
      method: 'GET',
    });
    return result;
  },
  create: async ({data}:{data:createNguoiThan}) => {
    const result = await http.request<createNguoiThan>({
      url: '/api/resident-relatives',
      method: 'POST',
      body:data,
    });
    return result;
  },
  update: async ({ id, body }: { id: string | number; body: updateNguoiThan }) => {
    const result = await http.request<createNguoiThan>({
      url:`/api/resident-relatives/${id}`,
      method: 'PATCH',
      body
    });
    return result;
  },
  delete: async ({id}: { id: string | number;}) => {
    const result = await http.request<createNguoiThan>({
      url: `/api/resident-relatives/${id}`,
      method: 'DELETE',
    });
    return result;
  },
};
