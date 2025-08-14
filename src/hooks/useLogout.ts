import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { queryErrorHandler } from "../components/Error/queryErrorHandler";
import { queryClient } from "../queryClient";
import { authStore } from "../store/authStore";
import useResetAuthStore from "./useResetAuthStore";
import useResetUserStore from "./useResetUerStore";

export interface ILogout {
  refresh_token: string;
}

export default function useLogout() {
  const { refreshToken } = authStore();
  const resetAuthStore = useResetAuthStore();
  const resetUserStore = useResetUserStore();
  const navigate = useNavigate();

  async function logout(): Promise<any> {
    const endpoint = "/logout";
    const response = await axios.post(endpoint, {
      refresh_token: refreshToken,
    });
    return response?.data;
  }

  const { mutate, isPending } = useMutation<any, Error, any>({
    mutationFn: logout,
    onError: queryErrorHandler,
    onSuccess() {
      resetAuthStore();
      resetUserStore();
      navigate("/login");
      queryClient.clear();
    },
  });

  return { mutate, isLoading: isPending };
}
