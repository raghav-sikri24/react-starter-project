import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface USER_STATE {}

export const userStore = create<USER_STATE>()(
  devtools(
    persist(() => ({}), {
      name: "UserStore",
    })
  )
);
