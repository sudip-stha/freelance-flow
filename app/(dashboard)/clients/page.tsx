"use client";
import { Button } from "@/components/ui/button";
import AddClientModal from "@/features/clients/components/AddClientModal";
import ClientSearch from "@/features/clients/components/ClientSearch";
import ClientTableData from "@/features/clients/components/ClientTableData";
import ClientTableTitle from "@/features/clients/components/ClientTableTitle";
import { clientTableDetail } from "@/features/clients/data/clients.data";
import { ClientDetailType } from "@/features/clients/type/data";
import { useButtonAction } from "@/hooks/useButtonAction";
import Image from "next/image";
import { useMemo, useState } from "react";

const Page = () => {
  const [searchValue, setSearchValue] = useState("");
  const [clients, setClients] = useState<ClientDetailType[]>(
    clientTableDetail.clientDetail,
  );
  const buttonAction = useButtonAction((state) => state.buttonAction);
  const setButtonAction = useButtonAction((state) => state.setButtonAction);

  const filterClient = clients.filter((data) =>
    data.company.toLowerCase().includes(searchValue.toLowerCase()),
  );
  const existingCompanies = useMemo(
    () => clients.map((data) => data.company),
    [clients],
  );

  function updateClientTable(data: ClientDetailType) {
    setClients((prev) => [data, ...prev]);
  }

  function handleOpenModal() {
    setButtonAction("add-client");
  }
  function handleCloseModal() {
    setButtonAction("");
  }

  return (
    <div className="flex flex-col gap-10 px-8 py-6">
      {buttonAction === "add-client" && (
        <div
          className="fixed inset-0 z-60 flex justify-center items-center bg-white/30"
          onClick={handleCloseModal}
        >
          <AddClientModal
            updateClientTable={updateClientTable}
            existingCompanies={existingCompanies}
          />
        </div>
      )}
      <span className="font-geist font-medium text-[12px] text-active-text">
        PEOPLE WORTH BUILDING WITH
      </span>
      <div className="flex justify-between items-end">
        <h2 className="font-geist font-bold text-5xl text-primary-text">
          Clients
        </h2>
        <Button size={"md"} onClick={handleOpenModal}>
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
