import api from "@/libs/axios";
import { GenericResponse } from "@/types/response";
import { IAdmin } from "@/types/types";

export async function createAdmin(credentials: {
  email: string;
  name: string;
  password: string;
}) {
  try {
    const response = await api.post<GenericResponse<IAdmin>> ("/v1/admins", credentials);
    return response.data.data;
  } catch (error: any) {
    console.error("Error creating admin:", error);
    throw new Error(
      error.response?.data?.message || "Failed to create admin"
    );
  }
}
