import { userStore } from "../store/userStore";

export default function useResetUserStore() {
  const {} = userStore();
  const resetAuthStore = () => {};

  return resetAuthStore;
}
