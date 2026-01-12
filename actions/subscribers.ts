import api from "@/libs/axios";
import {
  GenericResponse,
  Pagination,
  PaginationParams,
} from "@/types/response";
import { ISubscriber } from "@/types/types";

export async function fetchGames(params: PaginationParams) {
  try {
    const response = await api.get<GenericResponse<Pagination<ISubscriber>>>(
      "/v1/subscribers",
      { params }
    );
    return response.data.data;
  } catch (error: any) {
    console.error("Error fetching games data:", error);
    throw new Error(error.response?.data?.message || "Failed to fetch games");
  }
}
