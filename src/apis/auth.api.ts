import { http } from "../configs/http";
import type { responseAuth } from "../models/auth.model";

export const authApi = {
     auth: async () => {
    const result = await http.request<responseAuth>({
      url: "/auth/Oauth",
      method: "GET",
    });
    return result;
  },
}