import React, { useMemo } from "react";
import { useForm } from "react-hook-form";
import { clientFormData, clientFormSchema } from "../schemas/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import FormInput from "@/components/ui/FormInput";
import Image from "next/image";
import { useButtonAction } from "@/hooks/useButtonAction";
import { AddClientModalProps } from "../type/data";
import { getInitials } from "@/utils/getInitials";

const AddClientModal = ({
  updateClientTable,
  existingCompanies,
}: AddClientModalProps) => {
  const setButtonAction = useButtonAction((state) => state.setButtonAction);
  const schema = useMemo(
    () => clientFormSchema(existingCompanies),
    [existingCompanies],
  );
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<clientFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      // If we don't provide a default value, zod shows its default type error instead of our custom message.
      name: "",
      companyName: "",
      contactEmail: "",
      clientStatus: "Active",
    },
  });

  function handleCloseModal() {
    setButtonAction("");
  }

  function onSubmit(data: clientFormData) {
    console.log(data);
    updateClientTable({
      id: crypto.randomUUID(),
      name: data.name,
      company: data.companyName,
      email: data.contactEmail,
      status: data.clientStatus,
      projectCount: 0,
      value: 0,
      initials: getInitials(data.name),
    });
    setButtonAction("");
  }
  return (
    <div
      className="flex flex-col items-end gap-5 bg-card-bg p-8 rounded-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={handleCloseModal}
        aria-label="close"
        className="cursor-pointer"
      >
        <Image src={"/icons/crossIcon.svg"} alt="" width={17} height={17} />
      </button>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormInput
          control={control}
          name="name"
          label="Contact Person"
          placeholder="Enter your name..."
        />
        <FormInput
          control={control}
          name="companyName"
          label="Company Name"
          placeholder="Enter the company name..."
        />
        <FormInput
          control={control}
          name="contactEmail"
          label="Contact"
          placeholder="Enter your company email..."
          type="email"
        />
        <div className="flex flex-col gap-1">
          <label
            htmlFor="clientStatus"
            className="font-geist font-semibold text-md"
          >
            Status
          </label>
          <select
            id="clientStatus"
            {...register("clientStatus")}
            className="w-26 border-2 border-border p-1 px-3 focus:border-b-4 rounded-md font-inter font-medium text-sm"
          >
            <option value="Active">Active</option>
            <option value="Lead">Lead</option>
            <option value="Past">Past</option>
          </select>
          {errors.clientStatus && (
            <span className="font-inter text-xs font-semibold text-red-600">
              {errors.clientStatus.message}
            </span>
          )}
        </div>

        <Button type="submit" size={"md"} variant={"default"}>
          {isSubmitting ? "Adding Client..." : "Add Client"}
        </Button>
      </form>
    </div>
  );
};

export default AddClientModal;
