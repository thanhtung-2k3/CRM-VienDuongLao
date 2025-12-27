import { http } from "../configs/http";

import { type responseThanhToan } from "../models/thanhToan.model";

export const thanhToanApi = {
       getIdResident: async (id:string | number) => {
        const result = await http.request<responseThanhToan[]>({
          url: `/api/residents/${id}/payments`,
          method: 'GET',
        });
        return result;
      },
}