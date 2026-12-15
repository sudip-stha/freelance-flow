import React from "react";
import Image from "next/image";
import { ClientSearchProps } from "../type/data";
import { Input } from "@base-ui/react";

const ClientSearch = ({ value, onChange }: ClientSearchProps) => {
  return (
    <div className="relative">
      <Image
        src={"/icons/searchIcon.svg"}
        alt=""
        width={15}
        height={15}
        className="absolute left-4 top-3.5"
      />
      <Input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by client company..."
        className="bg-card-bg p-2 pl-10 border rounded-xl font-inter text-primary min-w-100 placeholder:text-[14px]"
      />
    </div>
  );
};

export default ClientSearch;
