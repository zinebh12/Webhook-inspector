"use client";

import { useEndpoints } from "../hooks/use-endpoints.hook";
import type { Endpoint } from "@/types/endpoints.types";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useCallback } from "react";

import DeleteBtn from "@/features/deleteEndpoint/components/DeleteBtn";
import NoEndpointsSideBar from "@/components/ui/NoEndpointsSidebar";

const EndpointsList = () => {
  const { data: endpoints } = useEndpoints();

  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedId = searchParams.get("endpoint");

  const handleSelectedEndpoint = useCallback(
    (endpointId: string) => {
      const params = new URLSearchParams(searchParams.toString());

      params.set("endpoint", endpointId);

      router.replace(`/dashboard?${params.toString()}`, {
        scroll: false,
      });
    },
    [router, searchParams],
  );

  useEffect(() => {
    const endpointList = (endpoints ?? []) as Endpoint[];

    if (!endpointList.length) return;

    const currentEndpoint = searchParams.get("endpoint");

    const endpointExists = endpointList.some(
      (endpoint) => endpoint.id === currentEndpoint,
    );

    if (!endpointExists) {
      handleSelectedEndpoint(endpointList[0].id);
    }
  }, [endpoints, searchParams, handleSelectedEndpoint, selectedId]);

  return (
    <div>
      <div className="px-1 pr-3 pb-3 space-y-2 overflow-x-auto overflow-y-scroll h-[80%] scrollbar-thin scrollbar-thumb-pink-700 scrollbar-track-json-background hover:scrollbar-thumb-pink-500 rounded-xl bg-json-background ">
        {((endpoints ?? []) as Endpoint[]).map((endpoint: Endpoint) => (
          <div
            key={endpoint.id}
            onClick={() => {
              handleSelectedEndpoint(endpoint.id);
            }}
            className={`group relative cursor-pointer overflow-hidden rounded-xl border p-3 text-xs capitalize space-y-2 transition-all duration-200 ${
              selectedId === endpoint.id
                ? "border-pink-500/60 bg-pink-500/10 shadow-[0_0_12px_rgba(236,72,153,0.08)]"
                : "border-border-default bg-card-background hover:border-pink-500/30 hover:bg-card-hover"
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <h5
                className={`font-semibold truncate transition-colors ${
                  selectedId === endpoint.id
                    ? "text-pink-400"
                    : "text-text-primary"
                }`}
              >
                {endpoint.name}
              </h5>

              <div className="shrink-0">
                <DeleteBtn
                  id={endpoint.id}
                  firstEndpoint={
                    ((endpoints ?? []) as Endpoint[]).filter(
                      (e) => e.id !== endpoint.id,
                    )[0]
                  }
                />
              </div>
            </div>

            <div className="flex items-center justify-between w-full">
              <span
                className={`font-mono text-[11px] truncate ${
                  selectedId === endpoint.id
                    ? "text-pink-300/70"
                    : "text-text-secondary"
                }`}
              >
                {endpoint.slug}
              </span>

              {selectedId === endpoint.id && (
                <span className="h-1.5 w-1.5 mr-1 rounded-full bg-pink-500 shrink-0 shadow-[0_0_6px_rgba(236,72,153,0.8)]" />
              )}
            </div>
          </div>
        ))}
      </div>
      {((endpoints ?? []) as Endpoint[]).length === 0 && <NoEndpointsSideBar />}
    </div>
  );
};

export default EndpointsList;
