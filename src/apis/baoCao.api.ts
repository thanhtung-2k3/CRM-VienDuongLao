import { http } from "../configs/http";
import type { createBaoCao, responseBaoCao } from "../models/baocao.model";

export const baoCaoApi = {
  getAll: async (size: number = 10, page: number = 1, search:string | number = '') => {
    const result = await http.request<responseBaoCao[]>({
      url: `/api/reports?size=${size}&page=${page}&search=${search}`,
      method: 'GET',
      
    });
    return result;
  },
  getByResidentId : async ({residentId}:{residentId:number| string})=>{
    const result = await http.request<responseBaoCao[]>({
      url: `/api/residents/${residentId}/reports`,
      method: 'GET'});
    return result;
  },
  getId : async ({id}:{id:number| string})=>{
    const result = await http.request<responseBaoCao[]>({
      url: `/api/reports/${id}`,
      method: 'GET',
      
    });
    return result;
  },
  create :async ({body, multi}: {body: FormData | createBaoCao, multi: "file" | "json"})=>{
    const result = await http.request<responseBaoCao[]>({
      url: `/api/reports`,
      method: 'POST',
      body,
      type: multi
      
    });
    return result;
  },
  delete : async ({id}:{id:number| string})=>{
    const result = await http.request<responseBaoCao[]>({
      url: `/api/reports/${id}`,
      method: 'DELETE',
      
    });
    return result;
  },

}