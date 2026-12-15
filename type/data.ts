import { Control, FieldValues, Path } from "react-hook-form";

export interface NavItems {
  label: string;
  url: string;
}

export interface UseButtonActionType {
  buttonAction: string;
  setButtonAction: (action: string) => void;
}

export type FormInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
  type?: "text" | "email";
  placeholder: string;
};
