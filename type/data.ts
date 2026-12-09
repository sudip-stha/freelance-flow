export interface NavItems {
  label: string;
  url: string;
}

export interface UseButtonActionType {
  buttonAction: string;
  isModalOpen: boolean;
  setButtonAction: (action: string) => void;
  setIsModalOpen: (action: boolean) => void;
}
