import { FormInputProps } from "@/type/data";
import React from "react";
import { FieldValues, useController } from "react-hook-form";

function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  type = "text",
  placeholder,
}: FormInputProps<T>) {
  const { field, fieldState } = useController({ control, name });
  const error = fieldState.error?.message;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="font-geist font-semibold text-md">
        {label}
      </label>
      <input
        id={name}
        type={type}
        {...field}
        placeholder={placeholder}
        className="w-xs border-2 border-border p-1 px-3 focus:border-b-4 rounded-md font-inter font-medium text-sm"
      />
      {error && (
        <span
          className="font-inter text-xs font-semibold text-red-600"
        >
          {error}
        </span>
      )}
    </div>
  );
}

export default FormInput;
