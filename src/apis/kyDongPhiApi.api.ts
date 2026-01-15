import { http } from '../configs/http';
import { type responseKyDongPhiThongKe, type responseKyDongPhi } from '../models/kyDongPhi.model';

export const KyDongPhiApi = {
  getAll: async (name: string, month: number | 'all' = 'all', year: number | 'all' = 'all') => {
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
  getStatistics: async () => {
    const result = await http.request<responseKyDongPhiThongKe>({
      url: `/api/payment-cycles/statistics`,
      method: 'GET',
    });
    return result;
  },
  createAllPaymentCycle: async ()=>{
      const result = await http.request<responseKyDongPhiThongKe>({
      url: `/api/payment-cycles/generate-all`,
      method: 'GET',
    });
    return result;
  }
};
