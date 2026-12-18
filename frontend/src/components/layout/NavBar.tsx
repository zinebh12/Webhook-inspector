"use client";

import LogoutButton from "@/features/auth/components/LogoutButton";
import SearchRequests from "@/features/searchRequests/components/SearchRequests";
import SocketStatus from "@/features/socketStatus/components/SocketStatus";

import Image from "next/image";
import Logo from "./../../../public/logo.svg";

export function Navbar() {
  return (
    <nav className="flex flex-col gap-3 p-3 border-b bg-sidebar-background border-border-default">
      <div className="flex items-center justify-between gap-3 w-full">
        {/* Logo - Left */}
        <div className="flex items-center gap-2 shrink-0">
          <Image src={Logo} width={40} height={40} alt="logo" />
          <div>
            <span className="text-sm font-bold">
              Webhook<span className="text-text-pinkest">Inspector</span>
            </span>
            <p className="text-xs text-gray-400 whitespace-nowrap">
              Inspect and replay in real time
            </p>
          </div>
        </div>

        {/* Search - Center (Desktop) */}
        <div className="hidden md:flex flex-1 justify-center px-4">
          <div className="w-full max-w-md">
            <SearchRequests />
          </div>
        </div>

        {/* Actions - Right */}
        <div className="flex items-center gap-2 shrink-0">
          <SocketStatus />
          <LogoutButton />
        </div>
      </div>

      {/* Search - Mobile */}
      <div className="md:hidden w-full">
        <SearchRequests />
      </div>
    </nav>
  );
}
