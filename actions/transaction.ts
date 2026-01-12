import api from "@/libs/axios";
import { PaginationParams } from "@/types/response";
import { GenericResponse, Pagination } from "@/types/response";
import { ITransaction, ITransactionOverview } from "@/types/types";

export async function fetchTransactions(
  params: PaginationParams & {
    phoneNumber?: string;
    type?: "credit" | "debit";
    startDate?: Date;
    endDate?: Date;
  }
) {
  const response = await api.get<GenericResponse<Pagination<ITransaction>>>(
    "/v1/transactions",
    { params }
  );
  return response.data.data;
}

export async function fetchTransactionOverview(params: {
  startDate?: Date;
  endDate?: Date;
  phoneNumber?: string;
}) {
  const response = await api.get<GenericResponse<ITransactionOverview>>(
    "/v1/transactions/overview",
    { params }
  );
  return response.data.data;
}
