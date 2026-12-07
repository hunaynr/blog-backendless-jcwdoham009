import { create } from "zustand";
import { persist } from "zustand/middleware";

interface userAuth {
    name: string;
    email: string;
    objectId: string;
    userToken: string;
}

type Store = {
    user: userAuth | null;
    login: (user: userAuth) => void;
    logout: () => void;
};

export const useAuth = create<Store>()(
    persist(
        (set) => ({
            user: null,
            login: (user) => set({ user }),
            logout: () => set({ user: null }),
        }),
        { name: "auth" },
    ),
);
