import { http } from '../configs/http';
import type { responseCuDan, updateCuDan } from '../models/cudan.model';

export const cuDanApi = {
  search: async (size: number = 10, page: number = 1, search:string = '') => {
    const result = await http.request<responseCuDan[]>({
      url: `/api/residents?size=${size}&page=${page}&search=${search}`,
      method: 'GET',
      
    });
    return result;
  },
  getId: async ({ id }: { id: string | number }) => {
    const result = await http.request<responseCuDan>({
      url: `/api/residents/${id}`,
      method: 'GET',
    });
    return result;
  },
  create: async ({ data , type = 'json'}: { data: FormData | {[key:string]: any}, type?: 'json' | 'file' }) => {
    console.log(data)
    const result = await http.request<responseCuDan>({
      url: '/api/residents',
      method: 'POST',
      body : data,
      type
    });
    return result;
  },
  update: async ({ id, body , type = "json"}: { id: string | number; body: updateCuDan | FormData, type ?: "file" | "json" }) => {
    const result = await http.request<responseCuDan>({
      url: `/api/residents/${id}`,
      method: 'POST',
      body,
      type
    });
    return result;
  },
  delete: async (id: string) => {
    const result = await http.request<void>({
      url: `/api/residents/${id}`,
      method: 'DELETE',
    });
    return result;
  },
};
