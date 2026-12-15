import { UseButtonActionType } from "@/type/data";
import { create } from "zustand";

export const useButtonAction = create<UseButtonActionType>((set) => ({
  buttonAction: "",
  setButtonAction: (action: string) => set(() => ({ buttonAction: action })),
}));
