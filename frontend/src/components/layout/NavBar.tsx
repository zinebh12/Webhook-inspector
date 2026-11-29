"use client";

import LogoutButton from "@/features/auth/components/LogoutButton";
import SearchRequests from "@/features/searchRequests/components/SearchRequests";
import SocketStatus from "@/features/socketStatus/components/SocketStatus";

import Image from "next/image";
import Logo from "./../../../public/logo.svg";

export function Navbar() {
  return (
    <nav className="space-y-4 md:space-y-0 flex items-start md:items-center justify-between flex-col p-2 border-b bg-sidebar-background border-border-default">
      <div className="flex w-full justify-between">
        <div className="flex w-full h-full items-center justfiy-center space-x-2">
          <Image src={Logo} width={40} height={40} alt="logo" />
          <div className="h-fit">
            <h1 className="font-bold text-lg md:text-sm">Hector</h1>
            <p className="text-xs text-gray-400">
              Inspect and replay in real time
            </p>
          </div>
        </div>
        <div className="hidden md:block">
          <SearchRequests />
        </div>
        <div className="flex">
          <SocketStatus />
          <LogoutButton />
        </div>
      </div>
      <div className="block md:hidden px-2 pb-2 w-full">
        <SearchRequests />
      </div>
    </nav>
  );
}
