import type { CarProduct } from "../types/car";
import { apiClient } from "../utils/axios.client";
import { API_PATHS } from "../utils/apiPaths";

export const fetchHomeCars = async (): Promise<CarProduct[]> => {
    console.log(API_PATHS.HOME)
    const response = await apiClient.get<CarProduct[]>(API_PATHS.HOME);
  return response.data;
};
