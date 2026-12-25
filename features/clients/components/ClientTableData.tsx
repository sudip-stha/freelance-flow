import React, { useState } from "react";
import Image from "next/image";
import clientStatus from "@/utils/clientStatus";
import { ClientDetailProps } from "../type/data";
import ClientActionMenu from "./ClientActionMenu";

const ClientTableData = ({ filterClient }: ClientDetailProps) => {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  function handleToggleMenu(id: string | null) {
    setOpenMenuId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="flex flex-col">
      {filterClient.length > 0 ? (
        filterClient.map((data) => {
          return (
            <div
              key={data.id}
              className="flex items-center px-5 py-4.5 border-t-2 border-border"
            >
              <div className="min-w-71.5 flex gap-3 items-center">
                <span className="bg-accent w-10 h-10 p-2 rounded-full text-primary-text text-sm flex items-center justify-center font-semibold">
                  {data.initials}
                </span>
                <div className="flex flex-col">
                  <span className="font-bold text-sm text-primary-text">
                    {data.name}
                  </span>
                  <span className="text-xs text-tertiary-text">
                    {data.company}
                  </span>
                </div>
              </div>
              <span className="min-w-65 text-tertiary-text text-xs">
                {data.email}
              </span>
              <div className="min-w-58">
                <span
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-4xl ${clientStatus(data.status)}`}
                >
                  {data.status}
                </span>
              </div>
              <span className="min-w-40.5 font-medium text-primary-text text-sm">
                {data.projectCount}
              </span>
              <span className="min-w-34 font-semibold text-primary-text text-md">
                ${data.value}
              </span>
              <div className="relative">
                <button
                  onClick={() => handleToggleMenu(data.id)}
                  className="p-5 rounded-xl hover:bg-gray-300/40 cursor-pointer"
                >
                  <Image
                    src={"/icons/horizontalDotIcon.svg"}
                    alt=""
                    width={12}
                    height={12}
                  />
                </button>
                {openMenuId === data.id && (
                  <>
                    <div
                      className="fixed z-60 inset-0"
                      onClick={() => handleToggleMenu(null)}
                    ></div>
                    <div className="absolute -left-16 top-8 z-60">
                      <ClientActionMenu />
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })
      ) : (
        <div className="flex flex-col gap-4 items-center py-9">
          <span className="bg-main-bg p-5 rounded-full">
            <Image
              src={"/icons/searchIcon.svg"}
              alt=""
              width={25}
              height={25}
              className=""
            />
          </span>
          <span className="font-inter text-md font-semibold text-tertiary-text">
            No Client Found
          </span>
        </div>
      )}
    </div>
  );
};

export default ClientTableData;
