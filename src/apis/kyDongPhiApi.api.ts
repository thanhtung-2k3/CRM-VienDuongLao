import { http } from "../configs/http";
import { type responseKyDongPhi } from "../models/kyDongPhi.model";

export const KyDongPhiApi = {
       getAll: async (size: number = 10, page: number = 1, search = '') => {
        const result = await http.request<responseKyDongPhi[]>({
          url: `/api/payment-cycles`,
          method: 'GET',
        });
        return result;
      },
}