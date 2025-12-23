import { http } from "../configs/http";
import { type responseBaoCao } from "../models/baocao.model";

export const baoCaoApi = {
  getAll: async (size: number = 10, page: number = 1, search:string = '') => {
    const result = await http.request<responseBaoCao[]>({
      url: `/api/reports`,
      method: 'GET',
      
    });
    return result;
  }

}