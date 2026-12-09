import { UseButtonActionType } from "@/type/data";
import { create } from "zustand";

export const useButtonAction = create<UseButtonActionType>((set) => ({
  buttonAction: "",
  isModalOpen: false,
  setButtonAction: (action: string) => set(() => ({ buttonAction: action })),
  setIsModalOpen: (action: boolean) => set(() => ({ isModalOpen: action })),
}));
