import { http } from "../configs/http";
import { type responseLichSuThanhToan } from "../models/lichSuThanhToan.model";


export const LichSuThanhToanApi = {
       getId: async (id: string | number) => {
        const result = await http.request<responseLichSuThanhToan>({
          url: `/api/payment-cycles/${id}`,
          method: 'GET',
        });
        return result;
      },
}