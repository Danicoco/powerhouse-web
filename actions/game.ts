import api from "@/libs/axios";
import {
  GenericResponse,
  Pagination,
  PaginationParams,
} from "@/types/response";
import { IGame, IGameFrequency, IWinner } from "@/types/types";

export async function createGame(credentials: {
  name: string;
  description: string;
  rank: string;
}) {
  try {
    const response = await api.post<GenericResponse<IGame>>(
      "/v1/games",
      credentials
    );
    return response.data.data;
  } catch (error: any) {
    console.error("Error creating game:", error);
    throw new Error(error.response?.data?.message || "Failed to create game");
  }
}

export async function updateGame(
  id: string,
  credentials: {
    name: string;
    description: string;
    rank: string;
  }
) {
  try {
    const response = await api.patch<GenericResponse<IGame>>(
      `/v1/games/${id}`,
      credentials
    );
    return response.data.data;
  } catch (error: any) {
    console.error("Error updating game:", error);
    throw new Error(error.response?.data?.message || "Failed to update game");
  }
}

export async function fetchGames(params: PaginationParams) {
  try {
    const response = await api.get<GenericResponse<Pagination<IGame>>>(
      "/v1/games",
      { params }
    );
    return response.data.data;
  } catch (error: any) {
    console.error("Error fetching games data:", error);
    throw new Error(error.response?.data?.message || "Failed to fetch games");
  }
}

export async function fetchGame(id: string) {
  try {
    const response = await api.get<GenericResponse<IGame>>(`/v1/games/${id}`);
    return response.data.data;
  } catch (error: any) {
    console.error("Error fetching game:", error);
    throw new Error(error.response?.data?.message || "Failed to fetch game");
  }
}

export async function deleteGame(id: string) {
  try {
    const response = await api.delete<GenericResponse<IGame>>(
      `/v1/games/${id}`
    );
    return response.data.data;
  } catch (error: any) {
    console.error("Error deleting game:", error);
    throw new Error(error.response?.data?.message || "Failed to delete game");
  }
}

export async function createGameFrequency(credentials: {
  game: string;
  frequency: string;
  type: string;
  price: number;
  reward: number;
  isActive: boolean;
  rtp: number;
  noOfWinners: number;
}) {
  try {
    const response = await api.post<GenericResponse<IGameFrequency>>(
      "/v1/game-frequencies",
      credentials
    );
    return response.data.data;
  } catch (error: any) {
    console.error("Error creating game frequency:", error);
    throw new Error(
      error.response?.data?.message || "Failed to create game frequency"
    );
  }
}

export async function fetchGameFrequencies(game: string) {
  try {
    const response = await api.get<GenericResponse<Pagination<IGameFrequency>>>(
      `/v1/game-frequencies/game/${game}`
    );
    return response.data.data;
  } catch (error: any) {
    console.error("Error fetching game frequencies:", error);
    throw new Error(
      error.response?.data?.message || "Failed to fetch game frequencies"
    );
  }
}

export async function updateGameFrequency(
  id: string,
  credentials: {
    frequency: string;
    type: string;
    price: number;
    reward: number;
    isActive: boolean;
    rtp: number;
    noOfWinners: number;
  }
) {
  try {
    const response = await api.patch<GenericResponse<IGameFrequency>>(
      `/v1/game-frequencies/${id}`,
      credentials
    );
    return response.data.data;
  } catch (error: any) {
    console.error("Error updating game frequency:", error);
    throw new Error(
      error.response?.data?.message || "Failed to update game frequency"
    );
  }
}

export async function deleteGameFrequency(id: string) {
  try {
    const response = await api.delete<GenericResponse<IGameFrequency>>(
      `/v1/game-frequencies/${id}`
    );
    return response.data.data;
  } catch (error: any) {
    console.error("Error deleting game frequency:", error);
    throw new Error(
      error.response?.data?.message || "Failed to delete game frequency"
    );
  }
}

export async function fetchWinners(
  params: PaginationParams & { gameId?: string; gameFrequency?: string }
) {
  try {
    const response = await api.get<GenericResponse<Pagination<IWinner>>>(
      "/v1/game-cycles/winners",
      { params }
    );
    return response.data.data;
  } catch (error: any) {
    console.error("Error fetching winners:", error);
    throw new Error(error.response?.data?.message || "Failed to fetch winners");
  }
}
