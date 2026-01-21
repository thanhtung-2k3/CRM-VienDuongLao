import { http } from '../configs/http';
import {
  type responseKyDongPhiThongKe,
  type responseKyDongPhi,
  createKyDongPhi,
  createAllKyDongPhi,
} from '../models/kyDongPhi.model';

export const KyDongPhiApi = {
  getFilter: async (
    name: string,
    month: number | string | 'all' = 'all',
    year: number | string | 'all' = 'all'
  ) => {
    const result = await http.request<responseKyDongPhi[]>({
      url: `/api/payment-cycles?name=${name}"&month=${month == 'all' ? '' : month}&year=${year == 'all' ? '' : year}`,
      method: 'GET',
    });
    return result;
  },
  getByIdResident: async (id: string) => {
    const result = await http.request<responseKyDongPhi[]>({
      url: `/api/residents/${id}/payment-cycles`,
      method: 'GET',
    });
    return result;
  },
  getStatistics: async (
    month: number | string | 'all' = 'all',
    year: number | string | 'all' = 'all'
  ) => {
    const result = await http.request<responseKyDongPhiThongKe>({
      url: `/api/payment-cycles/statistics?month=${month == 'all' ? '' : month}&year=${year == 'all' ? '' : year}`,
      method: 'GET',
    });
    return result;
  },
  createAll: async (body: createAllKyDongPhi) => {
    const result = await http.request<responseKyDongPhi[]>({
      url: `/api/payment-cycles/generate-all`,
      method: 'POST',
      body,
    });
    return result;
  },
  create: async (body: createKyDongPhi) => {
    const result = await http.request<responseKyDongPhi>({
      url: `/api/payment-cycles`,
      method: 'POST',
      body,
    });
    return result;
  },
  delete: async (id: number | string) => {
    const result = await http.request<void>({
      url: `/api/payment-cycles/${id}`,
      method: 'DELETE',
    });
    return result;
  },
};
