"use client";
import { Button } from "@/components/ui/button";
import ClientSearch from "@/features/clients/components/ClientSearch";
import ClientTableData from "@/features/clients/components/ClientTableData";
import ClientTableTitle from "@/features/clients/components/ClientTableTitle";
import { clientTableDetail } from "@/features/clients/data/clients.data";
import Image from "next/image";
import { useState } from "react";

const Page = () => {
  const [searchValue, setSearchValue] = useState("");
  const filterClient = clientTableDetail.clientDetail.filter((data) =>
    data.company.toLowerCase().includes(searchValue.toLowerCase()),
  );
  console.log(filterClient);

  return (
    <div className="flex flex-col gap-10 px-8 py-6">
      <span className="font-geist font-medium text-[12px] text-active-text">
        PEOPLE WORTH BUILDING WITH
      </span>
      <div className="flex justify-between items-end">
        <h2 className="font-geist font-bold text-5xl text-primary-text">
          Clients
        </h2>
        <Button size={"md"}>
          <Image src={"/icons/plusIcon.svg"} alt="" width={18} height={18} />{" "}
          Add client
        </Button>
      </div>
      <ClientSearch
        value={searchValue}
        onChange={(val) => setSearchValue(val)}
      />
      <div className="font-inter border-2 border-border rounded-2xl bg-card-bg shadow-md shadow-border">
        <ClientTableTitle />
        <ClientTableData filterClient={filterClient} />
      </div>
    </div>
  );
};

export default Page;
